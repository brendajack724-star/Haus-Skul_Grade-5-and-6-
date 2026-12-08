import { useState } from 'react';
import { StudentProfile, TimetableSlot } from '../types/curriculum';
import { createDefaultTimetable, getSubjectsForGrade } from '../data/pngCurriculum';
import { Check, Plus, RotateCcw } from 'lucide-react';

interface WeeklyTimetableProps {
  profile: StudentProfile;
  onUpdateTimetable: (slots: TimetableSlot[]) => void;
  onStartSubjectLesson: (subject: string) => void;
}

const DAYS: TimetableSlot['day'][] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export function WeeklyTimetable({
  profile,
  onUpdateTimetable,
  onStartSubjectLesson,
}: WeeklyTimetableProps) {
  const [newDay, setNewDay] = useState<TimetableSlot['day']>('Monday');
  const [newSubject, setNewSubject] = useState<string>(getSubjectsForGrade(profile.grade)[0]);
  const [newFocus, setNewFocus] = useState('');
  const [newMinutes, setNewMinutes] = useState(30);

  const toggleSlot = (id: string) => {
    onUpdateTimetable(
      profile.timetable.map((slot) =>
        slot.id === id ? { ...slot, completed: !slot.completed } : slot
      )
    );
  };

  const addSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFocus.trim()) return;
    const slot: TimetableSlot = {
      id: `custom-${Date.now()}`,
      day: newDay,
      subject: newSubject,
      focus: newFocus.trim(),
      durationMinutes: newMinutes,
      completed: false,
    };
    onUpdateTimetable([...profile.timetable, slot]);
    setNewFocus('');
  };

  const resetDefaults = () => {
    onUpdateTimetable(createDefaultTimetable(profile.grade));
  };

  const completedCount = profile.timetable.filter((t) => t.completed).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-emerald-800">
            Balanced 5-Day Study Plan · Grade {profile.grade}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Weekly Learning Timetable
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Short, engaging 30–40 minute lessons with a 10-minute water &amp; stretch break between sessions.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-medium text-slate-700">
            Completed:{' '}
            <span className="font-mono tabular-nums font-bold text-slate-900">
              {completedCount}/{profile.timetable.length}
            </span>
          </span>
          <button
            type="button"
            onClick={resetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Suggested Plan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {DAYS.map((day) => {
          const daySlots = profile.timetable.filter((s) => s.day === day);
          return (
            <div key={day} className="rounded-xl border border-slate-200 bg-white flex flex-col">
              <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/70 rounded-t-xl">
                <h2 className="font-display font-bold text-sm text-slate-900">{day}</h2>
                <p className="text-xs text-slate-500 font-mono tabular-nums">
                  {daySlots.reduce((sum, s) => sum + s.durationMinutes, 0)} mins total
                </p>
              </div>

              <div className="p-3 space-y-2.5 flex-1">
                {daySlots.map((slot) => (
                  <div
                    key={slot.id}
                    className={`p-3 rounded-lg border transition-colors space-y-2 ${
                      slot.completed
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSlot(slot.id)}
                        className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 cursor-pointer ${
                          slot.completed
                            ? 'bg-emerald-700 border-emerald-700 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                        aria-label={`Mark ${slot.subject} on ${day} completed`}
                      >
                        {slot.completed && <Check className="w-3 h-3" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-900 leading-snug">
                          {slot.subject}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5 leading-snug">{slot.focus}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 text-xs">
                      <span className="font-mono tabular-nums text-slate-500">
                        {slot.durationMinutes} min
                      </span>
                      <button
                        type="button"
                        onClick={() => onStartSubjectLesson(slot.subject)}
                        className="text-xs font-medium text-emerald-800 hover:underline cursor-pointer"
                      >
                        Study
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Custom School Timetable Slot */}
      <form
        onSubmit={addSlot}
        className="rounded-2xl border border-slate-200 bg-white p-6 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
      >
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-700 mb-1">Day</label>
          <select
            value={newDay}
            onChange={(e) => setNewDay(e.target.value as TimetableSlot['day'])}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
          >
            {DAYS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-3">
          <label className="block text-xs font-medium text-slate-700 mb-1">Subject</label>
          <select
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
          >
            {getSubjectsForGrade(profile.grade).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-4">
          <label className="block text-xs font-medium text-slate-700 mb-1">Study Focus</label>
          <input
            type="text"
            required
            value={newFocus}
            onChange={(e) => setNewFocus(e.target.value)}
            placeholder="e.g. Weekly spelling words"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
          />
        </div>

        <div className="sm:col-span-1">
          <label className="block text-xs font-medium text-slate-700 mb-1">Mins</label>
          <input
            type="number"
            min={15}
            max={60}
            value={newMinutes}
            onChange={(e) => setNewMinutes(Number(e.target.value))}
            className="w-full px-2 py-2 rounded-lg border border-slate-300 text-xs font-mono tabular-nums"
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Slot
          </button>
        </div>
      </form>
    </div>
  );
}
