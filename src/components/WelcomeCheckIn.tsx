import { useState } from 'react';
import {
  GradeLevel,
  LearningLevel,
  StudentProfile,
} from '../types/curriculum';
import {
  createDefaultTimetable,
  getDiagnosticQuestions,
  getSubjectsForGrade,
} from '../data/pngCurriculum';
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap } from 'lucide-react';

interface WelcomeCheckInProps {
  existingProfiles: Partial<Record<GradeLevel, StudentProfile>>;
  onCompleteOnboarding: (profile: StudentProfile) => void;
  onSelectExistingProfile: (grade: GradeLevel) => void;
}

export function WelcomeCheckIn({
  existingProfiles,
  onCompleteOnboarding,
  onSelectExistingProfile,
}: WelcomeCheckInProps) {
  const [step, setStep] = useState<'intro' | 'diagnostic' | 'result'>('intro');
  const [grade, setGrade] = useState<GradeLevel>(5);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState<string>('Mathematics');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [computedScore, setComputedScore] = useState<number>(0);
  const [computedLevel, setComputedLevel] = useState<LearningLevel>('Developing');

  const subjects = getSubjectsForGrade(grade);
  const questions = getDiagnosticQuestions(grade, subject);

  const handleGradeChange = (nextGrade: GradeLevel) => {
    setGrade(nextGrade);
    const validSubjects = getSubjectsForGrade(nextGrade);
    if (!validSubjects.includes(subject)) {
      setSubject(validSubjects[0]);
    }
    setAnswers({});
  };

  const handleStartDiagnostic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setAnswers({});
    setStep('diagnostic');
  };

  const handleSubmitDiagnostic = () => {
    let correct = 0;
    for (const q of questions) {
      if (answers[q.id] === q.correctAnswer) {
        correct += 1;
      }
    }
    const pct = Math.round((correct / questions.length) * 100);
    let level: LearningLevel = 'Beginner';
    if (pct >= 85) level = 'Advanced';
    else if (pct >= 70) level = 'Competent';
    else if (pct >= 50) level = 'Developing';
    else level = 'Beginner';

    setComputedScore(pct);
    setComputedLevel(level);
    setStep('result');
  };

  const handleFinish = () => {
    const existing = existingProfiles[grade];
    const profile: StudentProfile = {
      grade,
      name: name.trim(),
      preferredSubject: subject,
      learningLevel: computedLevel,
      diagnosticCompleted: true,
      diagnosticScore: computedScore,
      completedLessons: existing?.completedLessons || [],
      examAttempts: existing?.examAttempts || [],
      timetable: existing?.timetable || createDefaultTimetable(grade),
      selfExplanations: existing?.selfExplanations || [],
    };
    onCompleteOnboarding(profile);
  };

  const allAnswered = questions.every((q) => Boolean(answers[q.id]));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Hero Editorial Column */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="relative h-64 lg:h-72 overflow-hidden bg-slate-900">
            <img
              src="/src/assets/images/hero_png_classroom_1796696215378.jpg"
              alt="Papua New Guinea primary school students learning together on a sunlit wooden veranda classroom"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <p className="text-xs font-medium text-amber-300">
                Papua New Guinea Standards-Based Curriculum
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1 leading-tight">
                Understanding first, step by step.
              </h1>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-700 leading-relaxed">
              Welcome to Haus Skul PNG. Your patient primary school teacher explains every idea in simple English with everyday Papua New Guinea examples and Kina (K) activities.
            </p>
            <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <p>Separate Grade 5 Junior Primary &amp; Grade 6 Senior Primary tracks</p>
              <p>8 official compulsory PNG subjects for each grade</p>
              <p>Weekly printable progress report for parents &amp; guardians</p>
            </div>

            {(existingProfiles[5] || existingProfiles[6]) && (
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <p className="text-xs font-semibold text-slate-800">Continue Saved Student Record</p>
                <div className="flex flex-wrap gap-2">
                  {([5, 6] as GradeLevel[]).map((g) => {
                    const prof = existingProfiles[g];
                    if (!prof) return null;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => onSelectExistingProfile(g)}
                        className="px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-900 transition-colors"
                      >
                        Resume {prof.name} (Grade {g})
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Interactive First-Meeting Teacher Check-In */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-center">
          {step === 'intro' && (
            <form onSubmit={handleStartDiagnostic} className="space-y-6">
              <div>
                <p className="text-xs font-medium text-emerald-800">
                  Good morning · Friendly Teacher Check-In
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                  Before we open our books, let’s get to know you
                </h2>
                <p className="text-sm text-slate-600 mt-1.5">
                  Everyone learns at their own pace. Tell your teacher your grade, your name, and which subject you want to start with today.
                </p>
              </div>

              {/* Question 1: Grade 5 or Grade 6 */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-900">
                  1. Are you in Grade 5 or Grade 6?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleGradeChange(5)}
                    className={`p-4 rounded-xl border text-left transition-colors ${
                      grade === 5
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-semibold text-base">Grade 5</span>
                      <GraduationCap className="w-4 h-4 opacity-80" />
                    </div>
                    <p className={`text-xs mt-1 ${grade === 5 ? 'text-slate-300' : 'text-slate-500'}`}>
                      Junior Primary · Strong foundations &amp; practical skills
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleGradeChange(6)}
                    className={`p-4 rounded-xl border text-left transition-colors ${
                      grade === 6
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-semibold text-base">Grade 6</span>
                      <GraduationCap className="w-4 h-4 opacity-80" />
                    </div>
                    <p className={`text-xs mt-1 ${grade === 6 ? 'text-slate-300' : 'text-slate-500'}`}>
                      Senior Primary · Problem-solving &amp; Grade 7 readiness
                    </p>
                  </button>
                </div>
              </div>

              {/* Question 2: Name */}
              <div className="space-y-2">
                <label htmlFor="student-name" className="block text-sm font-semibold text-slate-900">
                  2. What is your name or preferred nickname?
                </label>
                <input
                  id="student-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="For example: Kila, Peter, or Grace"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              {/* Question 3: Subject */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-900">
                  3. Which Grade {grade} subject would you like to start with?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {subjects.map((subj) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => setSubject(subj)}
                      className={`px-3.5 py-2.5 rounded-lg border text-left text-xs font-medium transition-colors flex items-center gap-2 ${
                        subject === subj
                          ? 'border-emerald-700 bg-emerald-50 text-emerald-950'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{subj}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Next: 5 quick, friendly questions so we teach at the right pace for you.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B91C1C] text-white text-sm font-semibold hover:bg-red-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Start Friendly Check
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {step === 'diagnostic' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-emerald-800">
                  Warm Check-In · Grade {grade} · {subject}
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                  Hello {name}! Try these 5 gentle questions
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Do not worry if you are unsure about any question—this simply helps your teacher know where to begin.
                </p>
              </div>

              <div className="space-y-5 max-h-[460px] overflow-y-auto pr-1">
                {questions.map((q, idx) => (
                  <div key={q.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                    <p className="text-sm font-medium text-slate-900">
                      {idx + 1}. {q.prompt}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                          className={`px-3 py-2 rounded-lg border text-left text-xs font-medium transition-colors ${
                            answers[q.id] === opt
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep('intro')}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  Back to Questions
                </button>
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleSubmitDiagnostic}
                  className="px-5 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  See My Starting Plan
                </button>
              </div>
            </div>
          )}

          {step === 'result' && (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="flex items-center gap-2 text-emerald-900 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Well done for trying, {name}!</span>
                </div>
                <p className="text-sm text-slate-800">
                  Check-in score: <span className="font-mono tabular-nums font-semibold">{computedScore}%</span> · Starting Learning Level: <span className="font-semibold text-emerald-900">{computedLevel}</span>
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {computedLevel === 'Beginner' &&
                    'We will start gently with simple demonstrations, everyday PNG stories, and plenty of step-by-step practice together.'}
                  {computedLevel === 'Developing' &&
                    'You already know helpful ideas! Together we will build strong confidence through guided examples and practice.'}
                  {computedLevel === 'Competent' &&
                    'Great foundation! You can answer many questions on your own, and we will practise explaining your reasoning clearly.'}
                  {computedLevel === 'Advanced' &&
                    'Wonderful work! We will include extra PNG problem-solving challenges to stretch your thinking.'}
                </p>
              </div>

              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                <p className="text-xs font-semibold text-slate-700">Quick Teacher Review of Your Check-In</p>
                {questions.map((q, idx) => {
                  const isCorrect = answers[q.id] === q.correctAnswer;
                  return (
                    <div key={q.id} className="p-3 rounded-lg border border-slate-200 text-xs space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-slate-900">Q{idx + 1}. {q.prompt}</span>
                        <span className={`font-semibold shrink-0 ${isCorrect ? 'text-emerald-700' : 'text-amber-700'}`}>
                          {isCorrect ? 'Correct' : 'Let’s practise'}
                        </span>
                      </div>
                      <p className="text-slate-600">{q.explanation}</p>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleFinish}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Enter Grade {grade} Classroom
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
