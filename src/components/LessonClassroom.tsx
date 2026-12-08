import { useState } from 'react';
import {
  ChatMessage,
  LearningLevel,
  StructuredLesson,
  StudentProfile,
} from '../types/curriculum';
import { VisualSimulation } from './VisualSimulations';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Loader2,
  RefreshCw,
  Send,
  Volume2,
} from 'lucide-react';

interface LessonClassroomProps {
  profile: StudentProfile;
  lesson: StructuredLesson;
  onRecordLessonResult: (params: {
    lessonId: string;
    subject: string;
    topic: string;
    scorePercent: number;
    homeworkCompleted: boolean;
    nextLevel: LearningLevel;
  }) => void;
  onSaveSelfExplanation: (lessonId: string, topic: string, text: string, teacherNote: string) => void;
}

export function LessonClassroom({
  profile,
  lesson,
  onRecordLessonResult,
  onSaveSelfExplanation,
}: LessonClassroomProps) {
  const [revealedGuided, setRevealedGuided] = useState<Record<number, boolean>>({});
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, string>>({});
  const [exercisesSubmitted, setExercisesSubmitted] = useState(false);

  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, string>>({});
  const [assessmentSubmitted, setAssessmentSubmitted] = useState(false);
  const [assessmentScore, setAssessmentScore] = useState<number | null>(null);
  const [homeworkDone, setHomeworkDone] = useState(false);

  const [reteachText, setReteachText] = useState<string | null>(null);
  const [reteachLoading, setReteachLoading] = useState(false);
  const [reteachError, setReteachError] = useState<string | null>(null);

  const [ownWords, setOwnWords] = useState('');
  const [ownWordsFeedback, setOwnWordsFeedback] = useState<string | null>(null);
  const [ownWordsLoading, setOwnWordsLoading] = useState(false);

  // Patient AI Teacher Chat
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-teacher',
      role: 'teacher',
      text: `Hello ${profile.name}! Today in Grade ${profile.grade} ${lesson.subject}, we are learning "${lesson.topic}". Take your time reading each step, and ask me anytime if a word or question feels tricky.`,
      timestamp: 'Now',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const speakText = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    }
  };

  const handleCheckExercises = () => {
    setExercisesSubmitted(true);
  };

  const handleResetExercises = () => {
    setExerciseAnswers({});
    setExercisesSubmitted(false);
  };

  const handleSubmitAssessment = () => {
    let correct = 0;
    for (const q of lesson.assessment) {
      const given = (assessmentAnswers[q.id] || '').trim().toLowerCase();
      const target = q.correctAnswer.trim().toLowerCase();
      if (given === target || (given.length > 0 && target.includes(given) && given.length >= 2)) {
        correct += 1;
      }
    }
    const pct = Math.round((correct / lesson.assessment.length) * 100);
    setAssessmentScore(pct);
    setAssessmentSubmitted(true);

    let nextLevel: LearningLevel = profile.learningLevel;
    if (pct < 50) nextLevel = 'Beginner';
    else if (pct < 80) nextLevel = 'Developing';
    else if (profile.learningLevel === 'Competent' || pct === 100) nextLevel = 'Advanced';
    else nextLevel = 'Competent';

    onRecordLessonResult({
      lessonId: lesson.id,
      subject: lesson.subject,
      topic: lesson.topic,
      scorePercent: pct,
      homeworkCompleted: homeworkDone,
      nextLevel,
    });
  };

  const handleReteachWithSimplerExamples = async () => {
    setReteachLoading(true);
    setReteachError(null);
    try {
      const missed = lesson.assessment
        .filter((q) => (assessmentAnswers[q.id] || '').trim().toLowerCase() !== q.correctAnswer.trim().toLowerCase())
        .map((q) => q.prompt);

      const res = await fetch('/api/lesson/reteach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: profile.name,
          grade: profile.grade,
          subject: lesson.subject,
          topic: lesson.topic,
          scorePercent: assessmentScore ?? 0,
          missedPrompts: missed,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not load simpler explanation.');
      setReteachText(data.reteachText);
    } catch (err) {
      setReteachError(err instanceof Error ? err.message : 'Unable to reach AI Teacher.');
    } finally {
      setReteachLoading(false);
    }
  };

  const sendChatMessage = async (textToSend: string, mode: 'chat' | 'check_explanation' = 'chat') => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const studentMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'student',
      text: trimmed,
      timestamp: 'Just now',
    };

    const nextHistory = [...messages, studentMsg];
    setMessages(nextHistory);
    setChatInput('');
    setChatLoading(true);
    setChatError(null);

    try {
      const res = await fetch('/api/tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: profile.name,
          grade: profile.grade,
          learningLevel: profile.learningLevel,
          subject: lesson.subject,
          lessonTopic: lesson.topic,
          messages: nextHistory,
          mode,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Teacher could not respond right now.');

      const replyMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'teacher',
        text: data.reply,
        timestamp: 'Just now',
      };
      setMessages((prev) => [...prev, replyMsg]);

      if (mode === 'check_explanation') {
        setOwnWordsFeedback(data.reply);
        onSaveSelfExplanation(lesson.id, lesson.topic, trimmed, data.reply);
      }
    } catch (err) {
      setChatError(err instanceof Error ? err.message : 'Failed to reach AI Teacher.');
    } finally {
      setChatLoading(false);
    }
  };

  const handleCheckOwnWords = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownWords.trim()) return;
    setOwnWordsLoading(true);
    await sendChatMessage(`In my own words, what I learned today is: ${ownWords}`, 'check_explanation');
    setOwnWordsLoading(false);
  };

  const exercisesCorrectCount = lesson.independentExercises.filter((q) => {
    const given = (exerciseAnswers[q.id] || '').trim().toLowerCase();
    const target = q.correctAnswer.trim().toLowerCase();
    return given === target || (given.length > 0 && target.includes(given) && given.length >= 2);
  }).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT ZONE (~65%): 11-Section Structured Lesson */}
        <div className="lg:col-span-8 space-y-6">
          {/* Header & Section 1: Objective + Section 2: Introduction */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900">Grade {lesson.grade}</span>
                <span aria-hidden="true">·</span>
                <span>{lesson.subject}</span>
                <span aria-hidden="true">·</span>
                <span>{lesson.classification}</span>
              </div>
              <button
                type="button"
                onClick={() => speakText(`${lesson.title}. ${lesson.learningObjective}. ${lesson.introduction}`)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Read Aloud
              </button>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
              {lesson.title}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                <p className="text-xs font-semibold text-emerald-900">1. Learning Objective</p>
                <p className="text-sm text-slate-800 mt-1.5 leading-relaxed">{lesson.learningObjective}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-semibold text-slate-900">2. Introduction</p>
                <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{lesson.introduction}</p>
              </div>
            </div>

            {lesson.classification === 'Supplementary Practice' && (
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2">
                Note: This is a supplementary practice lesson to build extra confidence and is not listed as an official national exam requirement.
              </p>
            )}
          </section>

          {/* Words to Know Before We Start + Section 3: Let's Learn */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">3. Let’s Learn Step by Step</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                First, let’s understand any important new words before we use them.
              </p>
            </div>

            {lesson.hardWords.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {lesson.hardWords.map((hw) => (
                  <div key={hw.word} className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/40">
                    <p className="text-xs font-semibold text-amber-950">{hw.word}</p>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed">{hw.meaning}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="divide-y divide-slate-100">
              {lesson.letsLearn.map((step, i) => (
                <div key={i} className="py-4 first:pt-1 last:pb-1">
                  <h3 className="text-sm font-semibold text-slate-900">{step.heading}</h3>
                  <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{step.explanation}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Practical PNG Examples */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900">4. Everyday PNG Examples</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {lesson.examples.map((ex, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70">
                  <p className="text-xs font-semibold text-slate-900">{ex.title}</p>
                  <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{ex.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Visual Learning */}
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-900 px-1">5. Visual Learning</h2>
            <VisualSimulation
              type={lesson.visualLearning.type}
              title={lesson.visualLearning.title}
              caption={lesson.visualLearning.caption}
              imagePath={lesson.visualLearning.imagePath}
            />
          </section>

          {/* Section 6: Guided Practice */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">6. Guided Practice Together</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Read each question and think about the steps before opening the teacher’s solution.
              </p>
            </div>
            <div className="space-y-3">
              {lesson.guidedPractice.map((gp, idx) => {
                const open = Boolean(revealedGuided[idx]);
                return (
                  <div key={idx} className="rounded-xl border border-slate-200 p-4 space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm font-medium text-slate-900">
                        Practice {idx + 1}: {gp.question}
                      </p>
                      <button
                        type="button"
                        onClick={() => setRevealedGuided((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {open ? 'Hide Steps' : 'Walk Through Together'}
                        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    {open && (
                      <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-700">
                        {gp.steps.map((s, sIdx) => (
                          <p key={sIdx}>Step {sIdx + 1}: {s}</p>
                        ))}
                        <p className="font-semibold text-emerald-800 pt-1">Answer: {gp.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 7: Independent Exercises (Answers hidden until student tries!) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">7. Your Turn — Independent Exercises</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Try all 5 questions on your own first. Answers and explanations appear after you check your work.
                </p>
              </div>
              {exercisesSubmitted && (
                <button
                  type="button"
                  onClick={handleResetExercises}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Try Again
                </button>
              )}
            </div>

            <div className="space-y-4">
              {lesson.independentExercises.map((ex, idx) => {
                const given = (exerciseAnswers[ex.id] || '').trim().toLowerCase();
                const target = ex.correctAnswer.trim().toLowerCase();
                const isCorrect =
                  exercisesSubmitted &&
                  (given === target || (given.length > 0 && target.includes(given) && given.length >= 2));

                return (
                  <div key={ex.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
                    <p className="text-sm font-medium text-slate-900">
                      {idx + 1}. {ex.prompt}
                    </p>
                    {ex.type === 'mcq' && ex.options ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {ex.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            disabled={exercisesSubmitted}
                            onClick={() => setExerciseAnswers((prev) => ({ ...prev, [ex.id]: opt }))}
                            className={`px-3.5 py-2 rounded-lg border text-left text-xs font-medium transition-colors ${
                              exerciseAnswers[ex.id] === opt
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <input
                        type="text"
                        disabled={exercisesSubmitted}
                        value={exerciseAnswers[ex.id] || ''}
                        onChange={(e) => setExerciseAnswers((prev) => ({ ...prev, [ex.id]: e.target.value }))}
                        placeholder="Type your answer here..."
                        className="w-full sm:w-72 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    )}

                    {exercisesSubmitted && (
                      <div
                        className={`mt-2 p-3 rounded-lg text-xs border ${
                          isCorrect
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                            : 'bg-amber-50 border-amber-200 text-amber-950'
                        }`}
                      >
                        <p className="font-semibold">
                          {isCorrect ? 'Well done!' : `Good try! Correct answer: ${ex.correctAnswer}`}
                        </p>
                        <p className="mt-0.5 text-slate-700">{ex.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!exercisesSubmitted ? (
              <button
                type="button"
                onClick={handleCheckExercises}
                className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Check My 5 Answers
              </button>
            ) : (
              <p className="text-sm font-medium text-slate-800">
                Practice score: <span className="font-mono tabular-nums font-bold">{exercisesCorrectCount}/{lesson.independentExercises.length}</span>
              </p>
            )}
          </section>

          {/* Section 8: Real-Life Activity & Section 9: Quick Revision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">8. Real-Life Activity</h2>
              <p className="text-sm font-semibold text-slate-800">{lesson.realLifeActivity.title}</p>
              <p className="text-xs text-slate-600">
                Materials: {lesson.realLifeActivity.materials.join(', ')}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">{lesson.realLifeActivity.instructions}</p>
              <label className="flex items-center gap-2.5 pt-2 text-xs font-medium text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={homeworkDone}
                  onChange={(e) => setHomeworkDone(e.target.checked)}
                  className="w-4 h-4 rounded accent-emerald-700"
                />
                I completed this hands-on activity (counts toward homework)
              </label>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">9. Quick Revision</h2>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-4">
                {lesson.quickRevision.map((point, idx) => (
                  <li key={idx} className="leading-relaxed">{point}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Step 6 Check Understanding: Explain in your own words */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Explain It in Your Own Words
            </h2>
            <p className="text-xs text-slate-600">
              Before taking the short lesson test, tell your teacher in 1–2 simple sentences what you understood from today’s lesson.
            </p>
            <form onSubmit={handleCheckOwnWords} className="space-y-3">
              <textarea
                rows={2}
                value={ownWords}
                onChange={(e) => setOwnWords(e.target.value)}
                placeholder="Today I learned that..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
              <button
                type="submit"
                disabled={ownWordsLoading || !ownWords.trim()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-40 transition-colors cursor-pointer"
              >
                {ownWordsLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Ask Teacher to Check My Understanding
              </button>
            </form>
            {ownWordsFeedback && (
              <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-slate-800 leading-relaxed">
                {ownWordsFeedback}
              </div>
            )}
          </section>

          {/* Section 10: Assessment & Section 11: Teacher Feedback */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">10. Short Lesson Check</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Answer these quick questions so we know if you are ready to move ahead or want another simple explanation.
              </p>
            </div>

            <div className="space-y-4">
              {lesson.assessment.map((q, idx) => (
                <div key={q.id} className="p-4 rounded-xl border border-slate-200 space-y-2.5">
                  <p className="text-sm font-medium text-slate-900">
                    {idx + 1}. {q.prompt}
                  </p>
                  {q.type === 'mcq' && q.options ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          disabled={assessmentSubmitted}
                          onClick={() => setAssessmentAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                          className={`px-3.5 py-2 rounded-lg border text-left text-xs font-medium transition-colors ${
                            assessmentAnswers[q.id] === opt
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <input
                      type="text"
                      disabled={assessmentSubmitted}
                      value={assessmentAnswers[q.id] || ''}
                      onChange={(e) => setAssessmentAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      placeholder="Type your answer..."
                      className="w-full sm:w-72 px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  )}
                </div>
              ))}
            </div>

            {!assessmentSubmitted ? (
              <button
                type="button"
                onClick={handleSubmitAssessment}
                className="px-5 py-2.5 rounded-lg bg-[#B91C1C] text-white text-sm font-semibold hover:bg-red-800 transition-colors cursor-pointer"
              >
                Submit Lesson Check
              </button>
            ) : (
              <div className="space-y-4 pt-2 border-t border-slate-200">
                <h3 className="font-display text-lg font-bold text-slate-900">11. Teacher Feedback</h3>

                {assessmentScore !== null && assessmentScore < 50 && (
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3">
                    <p className="text-sm font-semibold text-amber-950">
                      Score: <span className="font-mono tabular-nums">{assessmentScore}%</span> — Let’s take another gentle look together
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Good effort, {profile.name}! We never rush ahead if a topic still feels fuzzy. Let’s explain this using a fresh, simpler PNG example.
                    </p>
                    <button
                      type="button"
                      onClick={handleReteachWithSimplerExamples}
                      disabled={reteachLoading}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
                    >
                      {reteachLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      Reteach with Simpler PNG Examples
                    </button>
                    {reteachError && <p className="text-xs text-red-700">{reteachError}</p>}
                    {reteachText && (
                      <div className="p-3.5 rounded-lg bg-white border border-amber-200 text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                        {reteachText}
                      </div>
                    )}
                  </div>
                )}

                {assessmentScore !== null && assessmentScore >= 50 && assessmentScore < 80 && (
                  <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-1.5">
                    <p className="text-sm font-semibold text-sky-950">
                      Score: <span className="font-mono tabular-nums">{assessmentScore}%</span> — Developing nicely!
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      You understand the main idea, {profile.name}. Let’s review the answers below and try one more practice set in Exam Prep so you reach 80%+.
                    </p>
                  </div>
                )}

                {assessmentScore !== null && assessmentScore >= 80 && (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                    <div className="flex items-center gap-2 text-emerald-900 font-semibold text-sm">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        Score: <span className="font-mono tabular-nums">{assessmentScore}%</span> — Fantastic mastery, {profile.name}!
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      You explained and applied this Grade {lesson.grade} topic with confidence. Your progress has been saved to your Weekly Parent Report!
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  {lesson.assessment.map((q, idx) => (
                    <div key={q.id} className="p-3 rounded-lg border border-slate-200 text-xs space-y-0.5">
                      <p className="font-medium text-slate-900">
                        Q{idx + 1}: Correct answer is <span className="text-emerald-800 font-semibold">{q.correctAnswer}</span>
                      </p>
                      <p className="text-slate-600">{q.explanation}</p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAssessmentAnswers({});
                    setAssessmentSubmitted(false);
                    setAssessmentScore(null);
                  }}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer"
                >
                  Retake Lesson Check
                </button>
              </div>
            )}
          </section>
        </div>

        {/* RIGHT ZONE (~35%): Sticky Personal AI Primary School Teacher */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20 rounded-2xl border border-slate-200 bg-white flex flex-col h-[620px]">
          <div className="p-4 border-b border-slate-200 bg-slate-50/70 rounded-t-2xl">
            <p className="text-sm font-display font-bold text-slate-900">
              Ask Your PNG Teacher
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              {profile.name} · Grade {profile.grade} · Level: {profile.learningLevel}
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`p-3 rounded-xl text-xs leading-relaxed whitespace-pre-line ${
                  m.role === 'teacher'
                    ? 'bg-slate-100 text-slate-800 mr-4'
                    : 'bg-slate-900 text-white ml-6'
                }`}
              >
                {m.text}
              </div>
            ))}
            {chatLoading && (
              <div className="inline-flex items-center gap-2 text-xs text-slate-500 px-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Teacher is writing...
              </div>
            )}
            {chatError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {chatError}
              </div>
            )}
          </div>

          <div className="p-3 border-t border-slate-200 space-y-2.5 bg-white rounded-b-2xl">
            <div className="flex flex-wrap gap-1.5">
              {[
                'Explain this in simpler words',
                'Give me a Kina example',
                'Give me a hint, not the answer',
              ].map((quick) => (
                <button
                  key={quick}
                  type="button"
                  disabled={chatLoading}
                  onClick={() => sendChatMessage(quick)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 text-xs text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <HelpCircle className="w-3 h-3 shrink-0" />
                  {quick}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChatMessage(chatInput);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
              <button
                type="submit"
                disabled={chatLoading || !chatInput.trim()}
                aria-label="Send message to teacher"
                className="p-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
}
