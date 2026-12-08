import { useState } from 'react';
import { ExerciseQuestion, GradeLevel, StudentProfile } from '../types/curriculum';
import { getSubjectsForGrade } from '../data/pngCurriculum';
import { Loader2, RefreshCw, Volume2 } from 'lucide-react';

interface ExamPrepLabProps {
  profile: StudentProfile;
  onRecordExamAttempt: (subject: string, examType: string, scorePercent: number) => void;
}

const SPELLING_WORDS: Record<GradeLevel, { word: string; clue: string; sentence: string }[]> = {
  5: [
    { word: 'garden', clue: 'Place where families grow kaukau and greens', sentence: 'We planted taro in the garden.' },
    { word: 'province', clue: 'An area of Papua New Guinea', sentence: 'Morobe is a large province.' },
    { word: 'cleanliness', clue: 'Keeping hands, home, and school neat and germ-free', sentence: 'Cleanliness keeps us healthy.' },
    { word: 'multiplication', clue: 'Fast adding of equal groups', sentence: 'Multiplication helps us count market bags.' },
    { word: 'community', clue: 'People living and helping one another together', sentence: 'Our community cleaned the school yard.' },
  ],
  6: [
    { word: 'independence', clue: 'When a nation governs itself (16 September 1975)', sentence: 'PNG celebrates independence every September.' },
    { word: 'percentage', clue: 'Parts out of one hundred (%)', sentence: 'She scored a high percentage on the quiz.' },
    { word: 'entrepreneur', clue: 'Someone who starts a small business carefully', sentence: 'A young entrepreneur saves part of her profit.' },
    { word: 'condensation', clue: 'Water vapour cooling into cloud droplets', sentence: 'Condensation forms rain clouds over the mountains.' },
    { word: 'responsibility', clue: 'Doing your duty honestly and reliably', sentence: 'Caring for school books is our responsibility.' },
  ],
};

const BUILTIN_COMPREHENSION: Record<
  GradeLevel,
  { title: string; passage: string; questions: ExerciseQuestion[] }
> = {
  5: {
    title: 'Saturday Morning at Kokopo Market',
    passage:
      'Early on Saturday morning, Ana walked with her grandmother to Kokopo Market. They carried two woven bilums filled with sweet ripe bananas and fresh leafy greens. Ana helped count the Kina coins carefully whenever a neighbour bought a bundle for K2. By midday, they sold all 8 bundles and saved K6 to buy new exercise books for Monday.',
    questions: [
      {
        id: 'comp5-1',
        prompt: 'Who did Ana walk to the market with?',
        type: 'mcq',
        options: ['Her grandmother', 'Her class teacher', 'Her cousin', 'Her brother'],
        correctAnswer: 'Her grandmother',
        explanation: 'The story states Ana walked with her grandmother.',
      },
      {
        id: 'comp5-2',
        prompt: 'How much did one bundle of greens cost?',
        type: 'mcq',
        options: ['K1', 'K2', 'K6', 'K8'],
        correctAnswer: 'K2',
        explanation: 'Each neighbour bought a bundle for K2.',
      },
      {
        id: 'comp5-3',
        prompt: 'If they sold 8 bundles at K2 each, how much total Kina did they earn? (Write K...)',
        type: 'fill',
        correctAnswer: 'K16',
        explanation: '8 × K2 = K16 total sales.',
      },
    ],
  },
  6: {
    title: 'Protecting the Village Creek',
    passage:
      'Near a coastal village in Madang, students noticed that muddy water ran into their drinking creek after heavy storms. With their Science teacher, Grade 6 planted rows of vetiver grass along the hillside above the water source. Within two months, the deep grass roots held the topsoil firmly in place, and the creek ran clear again even after afternoon downpours.',
    questions: [
      {
        id: 'comp6-1',
        prompt: 'What problem did the Grade 6 students notice after heavy storms?',
        type: 'mcq',
        options: [
          'Muddy soil washed into the drinking creek',
          'Fish left the deep ocean',
          'The grass grew too tall',
          'It stopped raining completely',
        ],
        correctAnswer: 'Muddy soil washed into the drinking creek',
        explanation: 'Rainwater washed soil (erosion) into the creek.',
      },
      {
        id: 'comp6-2',
        prompt: 'Why did planting vetiver grass solve the problem?',
        type: 'mcq',
        options: [
          'Its deep roots held the topsoil firmly in place',
          'It blocked all sunlight from the sky',
          'It drank all the creek water',
          'It turned sand into rocks',
        ],
        correctAnswer: 'Its deep roots held the topsoil firmly in place',
        explanation: 'Plant roots anchor soil and stop erosion.',
      },
      {
        id: 'comp6-3',
        prompt: 'What science word describes rain washing away topsoil?',
        type: 'fill',
        correctAnswer: 'erosion',
        explanation: 'Erosion is when rain or wind carries away soil.',
      },
    ],
  },
};

export function ExamPrepLab({ profile, onRecordExamAttempt }: ExamPrepLabProps) {
  const [mode, setMode] = useState<'spelling' | 'comprehension' | 'custom-drill'>('spelling');

  // Spelling state
  const spellingList = SPELLING_WORDS[profile.grade];
  const [spellingInputs, setSpellingInputs] = useState<Record<number, string>>({});
  const [spellingChecked, setSpellingChecked] = useState(false);

  // Comprehension state
  const compData = BUILTIN_COMPREHENSION[profile.grade];
  const [compAnswers, setCompAnswers] = useState<Record<string, string>>({});
  const [compChecked, setCompChecked] = useState(false);

  // AI Custom Drill state
  const subjects = getSubjectsForGrade(profile.grade);
  const [drillSubject, setDrillSubject] = useState<string>(profile.preferredSubject);
  const [drillType, setDrillType] = useState('End-of-Topic Revision');
  const [drillData, setDrillData] = useState<{
    title: string;
    instructions: string;
    questions: ExerciseQuestion[];
  } | null>(null);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [drillChecked, setDrillChecked] = useState(false);
  const [drillLoading, setDrillLoading] = useState(false);
  const [drillError, setDrillError] = useState<string | null>(null);

  const speakWord = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.85;
      window.speechSynthesis.speak(utter);
    }
  };

  const handleCheckSpelling = () => {
    setSpellingChecked(true);
    const correct = spellingList.filter(
      (item, idx) => (spellingInputs[idx] || '').trim().toLowerCase() === item.word.toLowerCase()
    ).length;
    onRecordExamAttempt('English', 'Weekly Spelling Test', Math.round((correct / spellingList.length) * 100));
  };

  const handleCheckComp = () => {
    setCompChecked(true);
    const correct = compData.questions.filter((q) => {
      const given = (compAnswers[q.id] || '').trim().toLowerCase();
      return given === q.correctAnswer.trim().toLowerCase();
    }).length;
    onRecordExamAttempt(
      'English',
      'Reading Comprehension',
      Math.round((correct / compData.questions.length) * 100)
    );
  };

  const generateDrill = async () => {
    setDrillLoading(true);
    setDrillError(null);
    setDrillAnswers({});
    setDrillChecked(false);
    try {
      const res = await fetch('/api/exam/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade: profile.grade,
          subject: drillSubject,
          examType: drillType,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate exam drill.');
      setDrillData(data);
    } catch (err) {
      setDrillError(err instanceof Error ? err.message : 'Unable to generate practice test.');
    } finally {
      setDrillLoading(false);
    }
  };

  const handleCheckDrill = () => {
    if (!drillData) return;
    setDrillChecked(true);
    const correct = drillData.questions.filter((q) => {
      const given = (drillAnswers[q.id] || '').trim().toLowerCase();
      const target = q.correctAnswer.trim().toLowerCase();
      return given === target || (given.length > 0 && target.includes(given) && given.length >= 2);
    }).length;
    onRecordExamAttempt(
      drillSubject,
      drillType,
      Math.round((correct / drillData.questions.length) * 100)
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-medium text-emerald-800">
          Grade {profile.grade} Assessment Practice · Try Before Checking Answers
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
          Examination Preparation Lab
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Build steady confidence with weekly spelling, reading comprehension, and PNG revision quizzes. Answers stay hidden until you attempt every question.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="inline-flex p-1 rounded-xl bg-slate-200/70 gap-1">
        {[
          { id: 'spelling', label: 'Weekly Spelling Test' },
          { id: 'comprehension', label: 'Reading Comprehension' },
          { id: 'custom-drill', label: 'Topic Revision Quiz' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id as typeof mode)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mode === 'spelling' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Grade {profile.grade} Weekly Spelling Test
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Tap &ldquo;Hear Word&rdquo; or read the clue, then type the spelling carefully.
              </p>
            </div>
            {spellingChecked && (
              <button
                type="button"
                onClick={() => {
                  setSpellingInputs({});
                  setSpellingChecked(false);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>

          <div className="space-y-3">
            {spellingList.map((item, idx) => {
              const isCorrect =
                spellingChecked &&
                (spellingInputs[idx] || '').trim().toLowerCase() === item.word.toLowerCase();

              return (
                <div key={item.word} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-800">
                      Word {idx + 1}: {item.clue}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakWord(`${item.word}. ${item.sentence}`)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:bg-slate-100 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Hear Word
                    </button>
                  </div>

                  <input
                    type="text"
                    disabled={spellingChecked}
                    value={spellingInputs[idx] || ''}
                    onChange={(e) => setSpellingInputs((prev) => ({ ...prev, [idx]: e.target.value }))}
                    placeholder="Type the spelling here..."
                    className="w-full sm:w-80 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
                  />

                  {spellingChecked && (
                    <p className={`text-xs font-medium ${isCorrect ? 'text-emerald-700' : 'text-amber-800'}`}>
                      {isCorrect
                        ? `Correct! "${item.word}"`
                        : `Good try — the correct spelling is "${item.word}".`}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {!spellingChecked && (
            <button
              type="button"
              onClick={handleCheckSpelling}
              className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
            >
              Check My Spelling
            </button>
          )}
        </div>
      )}

      {mode === 'comprehension' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">{compData.title}</h2>
            <p className="text-sm text-slate-700 mt-3 leading-relaxed p-4 rounded-xl bg-slate-50 border border-slate-200">
              {compData.passage}
            </p>
          </div>

          <div className="space-y-4">
            {compData.questions.map((q, idx) => {
              const isCorrect =
                compChecked &&
                (compAnswers[q.id] || '').trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();

              return (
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
                          disabled={compChecked}
                          onClick={() => setCompAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                          className={`px-3.5 py-2 rounded-lg border text-left text-xs font-medium ${
                            compAnswers[q.id] === opt
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <input
                      type="text"
                      disabled={compChecked}
                      value={compAnswers[q.id] || ''}
                      onChange={(e) => setCompAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      placeholder="Type your answer..."
                      className="w-full sm:w-72 px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  )}

                  {compChecked && (
                    <div className={`p-3 rounded-lg text-xs border ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-amber-50 border-amber-200 text-amber-950'}`}>
                      <p className="font-semibold">
                        {isCorrect ? 'Correct!' : `Answer: ${q.correctAnswer}`}
                      </p>
                      <p className="mt-0.5 text-slate-700">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!compChecked ? (
            <button
              type="button"
              onClick={handleCheckComp}
              className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
            >
              Submit Reading Answers
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setCompAnswers({});
                setCompChecked(false);
              }}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer"
            >
              Try Reading Passage Again
            </button>
          )}
        </div>
      )}

      {mode === 'custom-drill' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-5">
              <label className="block text-xs font-medium text-slate-700 mb-1">Subject</label>
              <select
                value={drillSubject}
                onChange={(e) => setDrillSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-4">
              <label className="block text-xs font-medium text-slate-700 mb-1">Practice Format</label>
              <select
                value={drillType}
                onChange={(e) => setDrillType(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              >
                <option value="End-of-Topic Revision">End-of-Topic Revision</option>
                <option value="End-of-Term Revision Examination">End-of-Term Revision Examination</option>
                <option value="Practical Problem-Solving Quiz">Practical Problem-Solving Quiz</option>
              </select>
            </div>
            <div className="sm:col-span-3">
              <button
                type="button"
                disabled={drillLoading}
                onClick={generateDrill}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#B91C1C] text-white text-xs font-semibold hover:bg-red-800 disabled:opacity-50 cursor-pointer"
              >
                {drillLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Prepare 5-Question Quiz
              </button>
            </div>
          </div>

          {drillError && (
            <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
              {drillError}
            </div>
          )}

          {drillData && (
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">{drillData.title}</h2>
                <p className="text-xs text-slate-600 mt-0.5">{drillData.instructions}</p>
              </div>

              {drillData.questions.map((q, idx) => {
                const given = (drillAnswers[q.id] || '').trim().toLowerCase();
                const target = q.correctAnswer.trim().toLowerCase();
                const isCorrect =
                  drillChecked &&
                  (given === target || (given.length > 0 && target.includes(given) && given.length >= 2));

                return (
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
                            disabled={drillChecked}
                            onClick={() => setDrillAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                            className={`px-3.5 py-2 rounded-lg border text-left text-xs font-medium ${
                              drillAnswers[q.id] === opt
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <input
                        type="text"
                        disabled={drillChecked}
                        value={drillAnswers[q.id] || ''}
                        onChange={(e) => setDrillAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        placeholder="Type your answer..."
                        className="w-full sm:w-72 px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                      />
                    )}

                    {drillChecked && (
                      <div className={`p-3 rounded-lg text-xs border ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-amber-50 border-amber-200 text-amber-950'}`}>
                        <p className="font-semibold">
                          {isCorrect ? 'Well done!' : `Correct answer: ${q.correctAnswer}`}
                        </p>
                        <p className="mt-0.5 text-slate-700">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}

              {!drillChecked && (
                <button
                  type="button"
                  onClick={handleCheckDrill}
                  className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
                >
                  Mark Quiz &amp; Show Explanations
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
