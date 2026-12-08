import { useState } from 'react';
import { StudentProfile } from '../types/curriculum';
import { Loader2, Printer } from 'lucide-react';

interface ParentReportProps {
  profile: StudentProfile;
}

export function ParentReport({ profile }: ParentReportProps) {
  const [aiLetter, setAiLetter] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const subjectsCovered = Array.from(
    new Set([
      ...profile.completedLessons.map((l) => l.subject),
      ...profile.examAttempts.map((e) => e.subject),
    ])
  );

  const homeworkCompletedCount = profile.completedLessons.filter((l) => l.homeworkCompleted).length;
  const needsPractice = profile.completedLessons.filter((l) => l.scorePercent < 80);
  const allScores = [
    ...profile.completedLessons.map((l) => l.scorePercent),
    ...profile.examAttempts.map((e) => e.scorePercent),
  ];
  const averageScore =
    allScores.length > 0 ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length) : null;

  const generateTeacherLetter = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/report/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate report note.');
      setAiLetter(data.reportLetter);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to generate teacher note.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-emerald-800">
            Weekly Family Progress Summary · Grade {profile.grade} Record
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Parental Progress Report for {profile.name}
          </h1>
        </div>

        <div className="flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={generateTeacherLetter}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
          >
            {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Write Weekly Teacher’s Note
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Report
          </button>
        </div>
      </div>

      {/* Summary Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Student &amp; Grade</p>
          <p className="font-display text-lg font-bold text-slate-900 mt-1">
            {profile.name} · Grade {profile.grade}
          </p>
        </div>
        <div className="p-4 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Learning Level</p>
          <p className="font-display text-lg font-bold text-emerald-800 mt-1">
            {profile.learningLevel}
          </p>
        </div>
        <div className="p-4 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Average Check Score</p>
          <p className="font-mono tabular-nums text-lg font-bold text-slate-900 mt-1">
            {averageScore !== null ? `${averageScore}%` : 'Not tested yet'}
          </p>
        </div>
        <div className="p-4 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Homework Activities</p>
          <p className="font-mono tabular-nums text-lg font-bold text-slate-900 mt-1">
            {homeworkCompletedCount} completed
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
          {errorMsg}
        </div>
      )}

      {aiLetter && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 space-y-2">
          <h2 className="font-display text-lg font-bold text-emerald-950">
            Teacher’s Note for Parents &amp; Guardians
          </h2>
          <p className="text-sm text-slate-800 whitespace-pre-line leading-relaxed">{aiLetter}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Completed Topics & Scores */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Topics Completed &amp; Test Scores
          </h2>
          {profile.completedLessons.length === 0 && profile.examAttempts.length === 0 ? (
            <p className="text-xs text-slate-600 leading-relaxed">
              No lesson checks or exam drills have been submitted yet for Grade {profile.grade}. Complete a lesson check in Classroom to see scores recorded here.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 text-xs">
              {profile.completedLessons.map((item) => (
                <div key={`${item.lessonId}-${item.dateISO}`} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{item.topic}</p>
                    <p className="text-slate-500">
                      {item.subject} · {item.homeworkCompleted ? 'Activity Done' : 'Activity Pending'}
                    </p>
                  </div>
                  <span
                    className={`font-mono tabular-nums font-bold ${
                      item.scorePercent >= 80
                        ? 'text-emerald-700'
                        : item.scorePercent >= 50
                        ? 'text-sky-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {item.scorePercent}%
                  </span>
                </div>
              ))}
              {profile.examAttempts.map((ex) => (
                <div key={ex.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{ex.examType}</p>
                    <p className="text-slate-500">{ex.subject}</p>
                  </div>
                  <span className="font-mono tabular-nums font-bold text-slate-900">
                    {ex.scorePercent}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Areas for Improvement & Next Week Plan */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Areas of Strength &amp; Next Week Focus
          </h2>

          <div className="space-y-3 text-xs text-slate-700">
            <div>
              <p className="font-semibold text-slate-900 mb-1">Subjects Covered So Far</p>
              <p>
                {subjectsCovered.length > 0
                  ? subjectsCovered.join(', ')
                  : `${profile.preferredSubject} (Check-in score: ${profile.diagnosticScore ?? 0}%)`}
              </p>
            </div>

            <div>
              <p className="font-semibold text-slate-900 mb-1">Topics Requiring Gentle Practice</p>
              {needsPractice.length > 0 ? (
                <ul className="list-disc pl-4 space-y-1">
                  {needsPractice.map((n) => (
                    <li key={n.lessonId}>
                      {n.subject}: {n.topic} ({n.scorePercent}% — revisit visual examples together)
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No flagged struggles yet—keep encouraging daily reading and Kina counting at home.</p>
              )}
            </div>

            <div>
              <p className="font-semibold text-slate-900 mb-1">Recommended Activities for Next Week</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Read one short English passage aloud together for 10 minutes each evening.</li>
                <li>
                  {profile.grade === 5
                    ? 'Practise multiplying market items in Kina (e.g., 4 heaps at K2 each).'
                    : 'Calculate 10% and 25% savings in Kina during family market or trade store trips.'}
                </li>
                <li>Ask {profile.name} to explain one school topic in their own words before bedtime.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
