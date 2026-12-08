import { useState } from 'react';
import {
  CurriculumClassification,
  GradeLevel,
  StructuredLesson,
  StudentProfile,
  SubjectUnit,
} from '../types/curriculum';
import {
  CURRICULUM_UNITS,
  STARTER_LESSONS,
  getSubjectsForGrade,
} from '../data/pngCurriculum';
import { ArrowRight, BookOpen, Loader2 } from 'lucide-react';

interface SubjectsCatalogProps {
  profile: StudentProfile;
  onOpenLesson: (lesson: StructuredLesson) => void;
}

export function SubjectsCatalog({ profile, onOpenLesson }: SubjectsCatalogProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [customTopic, setCustomTopic] = useState('');
  const [customSubject, setCustomSubject] = useState<string>(profile.preferredSubject);
  const [customClassification, setCustomClassification] =
    useState<CurriculumClassification>('PNG SBC Core');
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const grade: GradeLevel = profile.grade;
  const subjects = getSubjectsForGrade(grade);
  const units = CURRICULUM_UNITS.filter(
    (u) => u.grade === grade && (selectedSubject === 'All' || u.subject === selectedSubject)
  );

  const generateLesson = async (
    subject: string,
    topic: string,
    classification: CurriculumClassification,
    unitKey: string
  ) => {
    setGeneratingId(unitKey);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/lesson/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade,
          subject,
          topic,
          learningLevel: profile.learningLevel,
          classification,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate lesson.');
      onOpenLesson(data.lesson);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to generate lesson.');
    } finally {
      setGeneratingId(null);
    }
  };

  const handleOpenUnit = (unit: SubjectUnit) => {
    if (unit.starterLessonId && STARTER_LESSONS[unit.starterLessonId]) {
      onOpenLesson(STARTER_LESSONS[unit.starterLessonId]);
      return;
    }
    generateLesson(unit.subject, unit.title, unit.classification, unit.id);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTopic.trim()) return;
    generateLesson(customSubject, customTopic.trim(), customClassification, 'custom-lesson');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-emerald-800">
            Papua New Guinea Standards-Based Curriculum · Grade {grade} Only
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Compulsory Grade {grade} Subjects
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {grade === 5
              ? 'Junior Primary subjects focus on reading, writing, Kina maths, and foundational science.'
              : 'Senior Primary subjects include Health & PE and Making a Living to prepare for Grade 7.'}
          </p>
        </div>
      </div>

      {/* Subject Filter Tabs */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedSubject('All')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedSubject === 'All'
              ? 'bg-slate-900 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          All 8 Subjects
        </button>
        {subjects.map((subj) => (
          <button
            key={subj}
            type="button"
            onClick={() => setSelectedSubject(subj)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedSubject === subj
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {subj}
          </button>
        ))}
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
          {errorMsg}
        </div>
      )}

      {/* Curriculum Units Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {units.map((unit) => {
          const isLoading = generatingId === unit.id;
          const completed = profile.completedLessons.find(
            (c) => c.lessonId === unit.starterLessonId || c.topic === unit.title
          );

          return (
            <div
              key={unit.id}
              className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs text-slate-500 flex items-center gap-1.5">
                  <span className="font-medium text-slate-800">{unit.subject}</span>
                  <span aria-hidden="true">·</span>
                  <span>{unit.classification}</span>
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                  {unit.title}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">{unit.summary}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                {completed ? (
                  <span className="text-xs font-mono tabular-nums font-semibold text-emerald-700">
                    Best: {completed.scorePercent}%
                  </span>
                ) : (
                  <span className="text-xs text-slate-500">11-Step Lesson</span>
                )}
                <button
                  type="button"
                  disabled={generatingId !== null}
                  onClick={() => handleOpenUnit(unit)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Preparing...
                    </>
                  ) : (
                    <>
                      Open Lesson
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Topic AI Lesson Builder */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0" />
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Ask Your Teacher to Prepare Any Grade {grade} Topic
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Need help with homework or a textbook chapter? Type the topic below and your teacher will build a complete 11-step PNG lesson.
            </p>
          </div>
        </div>

        <form onSubmit={handleCustomSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-3">
            <label className="block text-xs font-medium text-slate-700 mb-1">Subject</label>
            <select
              value={customSubject}
              onChange={(e) => setCustomSubject(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
            >
              {subjects.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <label className="block text-xs font-medium text-slate-700 mb-1">Lesson Topic</label>
            <input
              type="text"
              required
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="e.g. Adding fractions, Parts of a flower"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
            />
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-medium text-slate-700 mb-1">Lesson Type</label>
            <select
              value={customClassification}
              onChange={(e) => setCustomClassification(e.target.value as CurriculumClassification)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
            >
              <option value="PNG SBC Core">PNG SBC Core</option>
              <option value="Supplementary Practice">Supplementary Practice</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={generatingId !== null || !customTopic.trim()}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#B91C1C] text-white text-xs font-semibold hover:bg-red-800 disabled:opacity-50 transition-colors cursor-pointer"
            >
              {generatingId === 'custom-lesson' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Building...
                </>
              ) : (
                'Create Lesson'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
