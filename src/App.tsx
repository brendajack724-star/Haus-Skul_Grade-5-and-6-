import { useEffect, useState } from 'react';
import {
  GradeLevel,
  LearningLevel,
  StructuredLesson,
  StudentProfile,
  TimetableSlot,
} from './types/curriculum';
import {
  STARTER_LESSONS,
  findDefaultLessonForSubject,
} from './data/pngCurriculum';
import { WelcomeCheckIn } from './components/WelcomeCheckIn';
import { LessonClassroom } from './components/LessonClassroom';
import { SubjectsCatalog } from './components/SubjectsCatalog';
import { WeeklyTimetable } from './components/WeeklyTimetable';
import { ExamPrepLab } from './components/ExamPrepLab';
import { ParentReport } from './components/ParentReport';

type AppView = 'checkin' | 'classroom' | 'subjects' | 'timetable' | 'exam' | 'report';

const STORAGE_KEY = 'haus_skul_png_records_v1';

interface StoredRecords {
  activeGrade: GradeLevel | null;
  profiles: Partial<Record<GradeLevel, StudentProfile>>;
}

function loadRecords(): StoredRecords {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { activeGrade: null, profiles: {} };
    const parsed = JSON.parse(raw) as StoredRecords;
    return {
      activeGrade: parsed.activeGrade ?? null,
      profiles: parsed.profiles ?? {},
    };
  } catch {
    return { activeGrade: null, profiles: {} };
  }
}

export default function App() {
  const [records, setRecords] = useState<StoredRecords>(() => loadRecords());
  const [view, setView] = useState<AppView>(() =>
    records.activeGrade && records.profiles[records.activeGrade] ? 'classroom' : 'checkin'
  );

  const activeProfile: StudentProfile | null =
    records.activeGrade ? records.profiles[records.activeGrade] ?? null : null;

  const [activeLesson, setActiveLesson] = useState<StructuredLesson>(() => {
    if (activeProfile) {
      return findDefaultLessonForSubject(activeProfile.grade, activeProfile.preferredSubject);
    }
    return STARTER_LESSONS['lesson-g5-math-multiplication'];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Ignore storage quota errors
    }
  }, [records]);

  const updateActiveProfile = (updater: (prev: StudentProfile) => StudentProfile) => {
    setRecords((prev) => {
      if (!prev.activeGrade || !prev.profiles[prev.activeGrade]) return prev;
      const current = prev.profiles[prev.activeGrade]!;
      return {
        ...prev,
        profiles: {
          ...prev.profiles,
          [prev.activeGrade]: updater(current),
        },
      };
    });
  };

  const handleCompleteOnboarding = (profile: StudentProfile) => {
    setRecords((prev) => ({
      activeGrade: profile.grade,
      profiles: {
        ...prev.profiles,
        [profile.grade]: profile,
      },
    }));
    setActiveLesson(findDefaultLessonForSubject(profile.grade, profile.preferredSubject));
    setView('classroom');
  };

  const handleSelectExistingProfile = (grade: GradeLevel) => {
    const prof = records.profiles[grade];
    if (!prof) return;
    setRecords((prev) => ({ ...prev, activeGrade: grade }));
    setActiveLesson(findDefaultLessonForSubject(grade, prof.preferredSubject));
    setView('classroom');
  };

  const handleRecordLessonResult = (params: {
    lessonId: string;
    subject: string;
    topic: string;
    scorePercent: number;
    homeworkCompleted: boolean;
    nextLevel: LearningLevel;
  }) => {
    updateActiveProfile((prev) => {
      const existingIdx = prev.completedLessons.findIndex((c) => c.lessonId === params.lessonId);
      const nextEntry = {
        lessonId: params.lessonId,
        subject: params.subject,
        topic: params.topic,
        grade: prev.grade,
        scorePercent: params.scorePercent,
        dateISO: new Date().toISOString().slice(0, 10),
        homeworkCompleted: params.homeworkCompleted,
        needsMorePractice: params.scorePercent < 80,
      };
      const updatedLessons =
        existingIdx >= 0
          ? prev.completedLessons.map((item, i) => (i === existingIdx ? nextEntry : item))
          : [nextEntry, ...prev.completedLessons];

      return {
        ...prev,
        learningLevel: params.nextLevel,
        completedLessons: updatedLessons,
      };
    });
  };

  const handleSaveSelfExplanation = (
    lessonId: string,
    topic: string,
    text: string,
    teacherNote: string
  ) => {
    updateActiveProfile((prev) => ({
      ...prev,
      selfExplanations: [
        { lessonId, topic, text, teacherNote },
        ...prev.selfExplanations.slice(0, 14),
      ],
    }));
  };

  const handleUpdateTimetable = (slots: TimetableSlot[]) => {
    updateActiveProfile((prev) => ({ ...prev, timetable: slots }));
  };

  const handleRecordExamAttempt = (subject: string, examType: string, scorePercent: number) => {
    updateActiveProfile((prev) => ({
      ...prev,
      examAttempts: [
        {
          id: `exam-${Date.now()}`,
          grade: prev.grade,
          subject,
          examType,
          scorePercent,
          dateISO: new Date().toISOString().slice(0, 10),
        },
        ...prev.examAttempts.slice(0, 19),
      ],
    }));
  };

  const handleOpenLesson = (lesson: StructuredLesson) => {
    setActiveLesson(lesson);
    setView('classroom');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartSubjectLesson = (subject: string) => {
    if (!activeProfile) return;
    setActiveLesson(findDefaultLessonForSubject(activeProfile.grade, subject));
    setView('classroom');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setView(activeProfile ? 'classroom' : 'checkin')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Haus Skul PNG
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              disabled={!activeProfile}
              onClick={() => setView('classroom')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 ${
                view === 'classroom' ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              Classroom
            </button>
            <button
              type="button"
              disabled={!activeProfile}
              onClick={() => setView('subjects')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 ${
                view === 'subjects' ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              Subjects
            </button>
            <button
              type="button"
              disabled={!activeProfile}
              onClick={() => setView('timetable')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 ${
                view === 'timetable' ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              Timetable
            </button>
            <button
              type="button"
              disabled={!activeProfile}
              onClick={() => setView('exam')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 ${
                view === 'exam' ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              Exam Prep
            </button>
            <button
              type="button"
              disabled={!activeProfile}
              onClick={() => setView('report')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 ${
                view === 'report' ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              Parent Report
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setView('checkin')}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeProfile ? 'Switch Student' : 'Start Check-In'}
            </button>
          </div>
        </div>

        {/* Mobile compact nav row */}
        {activeProfile && (
          <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium text-slate-600">
            {(
              [
                ['classroom', 'Classroom'],
                ['subjects', 'Subjects'],
                ['timetable', 'Timetable'],
                ['exam', 'Exam Prep'],
                ['report', 'Parent Report'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setView(key)}
                className={`whitespace-nowrap shrink-0 ${
                  view === key ? 'text-slate-900 font-semibold underline underline-offset-4' : ''
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'checkin' || !activeProfile ? (
          <WelcomeCheckIn
            existingProfiles={records.profiles}
            onCompleteOnboarding={handleCompleteOnboarding}
            onSelectExistingProfile={handleSelectExistingProfile}
          />
        ) : (
          <>
            {/* Quiet Student Context Bar below header (separated by Grade 5 vs Grade 6) */}
            <div className="bg-white border-b border-slate-200/80 no-print">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-slate-900">{activeProfile.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Grade {activeProfile.grade}{' '}
                    {activeProfile.grade === 5 ? '(Junior Primary)' : '(Senior Primary)'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Level: {activeProfile.learningLevel}</span>
                </div>

                <div className="flex items-center gap-3">
                  {records.profiles[activeProfile.grade === 5 ? 6 : 5] && (
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectExistingProfile(activeProfile.grade === 5 ? 6 : 5)
                      }
                      className="text-xs font-medium text-emerald-800 hover:underline cursor-pointer"
                    >
                      Switch to Grade {activeProfile.grade === 5 ? 6 : 5} Record
                    </button>
                  )}
                </div>
              </div>
            </div>

            {view === 'classroom' && (
              <LessonClassroom
                key={activeLesson.id}
                profile={activeProfile}
                lesson={activeLesson}
                onRecordLessonResult={handleRecordLessonResult}
                onSaveSelfExplanation={handleSaveSelfExplanation}
              />
            )}
            {view === 'subjects' && (
              <SubjectsCatalog profile={activeProfile} onOpenLesson={handleOpenLesson} />
            )}
            {view === 'timetable' && (
              <WeeklyTimetable
                profile={activeProfile}
                onUpdateTimetable={handleUpdateTimetable}
                onStartSubjectLesson={handleStartSubjectLesson}
              />
            )}
            {view === 'exam' && (
              <ExamPrepLab
                profile={activeProfile}
                onRecordExamAttempt={handleRecordExamAttempt}
              />
            )}
            {view === 'report' && <ParentReport profile={activeProfile} />}
          </>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Haus Skul PNG · Papua New Guinea Grade 5 &amp; Grade 6 Standards-Based Curriculum Companion
          </p>
          <p>Understanding before memorisation · Separate Grade 5 &amp; Grade 6 progress records</p>
        </div>
      </footer>
    </div>
  );
}
