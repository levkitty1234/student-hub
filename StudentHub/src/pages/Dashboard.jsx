import { useState } from 'react';
import { BookOpen, CheckCircle2, Clock3, Flame, Sparkles, Target } from 'lucide-react';
import PageShell from '../components/PageShell';
import StatCard from '../components/StatCard';
import { LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const analyticsData = [];

const subjectColors = [
  'from-violet-500 to-indigo-500',
  'from-emerald-500 to-teal-500',
  'from-sky-500 to-cyan-500',
  'from-amber-500 to-orange-500',
  'from-rose-500 to-pink-500',
];

export default function Dashboard() {
  const [assignments, setAssignments] = useState([]);
  const [habits, setHabits] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [assignmentForm, setAssignmentForm] = useState({ title: '', subject: '', due: '' });
  const [habitForm, setHabitForm] = useState({ name: '', done: false });
  const [subjectForm, setSubjectForm] = useState({ name: '', progress: 0 });
  const [focusBlockForm, setFocusBlockForm] = useState({ title: '', duration: '25 min' });
  const [focusBlocks, setFocusBlocks] = useState([]);

  const handleAssignmentSubmit = (event) => {
    event.preventDefault();
    if (!assignmentForm.title.trim() || !assignmentForm.subject.trim() || !assignmentForm.due.trim()) return;

    setAssignments((current) => [
      ...current,
      {
        id: Date.now(),
        title: assignmentForm.title.trim(),
        subject: assignmentForm.subject.trim(),
        due: assignmentForm.due.trim(),
      },
    ]);
    setAssignmentForm({ title: '', subject: '', due: '' });
  };

  const handleHabitSubmit = (event) => {
    event.preventDefault();
    if (!habitForm.name.trim()) return;

    setHabits((current) => [
      ...current,
      {
        id: Date.now(),
        name: habitForm.name.trim(),
        done: habitForm.done,
      },
    ]);
    setHabitForm({ name: '', done: false });
  };

  const handleSubjectSubmit = (event) => {
    event.preventDefault();
    if (!subjectForm.name.trim()) return;

    setSubjects((current) => [
      ...current,
      {
        id: Date.now(),
        name: subjectForm.name.trim(),
        progress: Math.min(100, Math.max(0, Number(subjectForm.progress) || 0)),
        color: subjectColors[current.length % subjectColors.length],
      },
    ]);
    setSubjectForm({ name: '', progress: 0 });
  };

  const handleFocusBlockSubmit = (event) => {
    event.preventDefault();
    if (!focusBlockForm.title.trim()) return;

    setFocusBlocks((current) => [
      ...current,
      {
        id: Date.now(),
        title: focusBlockForm.title.trim(),
        duration: focusBlockForm.duration,
      },
    ]);
    setFocusBlockForm({ title: '', duration: '25 min' });
  };

  return (
    <PageShell title="Welcome back" subtitle="Everything a student needs in one place.">
      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 p-6 text-slate-900 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-800">Today’s focus</p>
                <h2 className="text-2xl font-semibold text-slate-950">Study session • plan your next focus block</h2>
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-white/20 px-3 py-2 text-sm font-medium text-slate-800 backdrop-blur">
                <Flame size={16} />
                <span>Daily streak</span>
              </div>
            </div>
            <form className="mt-6 flex flex-wrap gap-3" onSubmit={handleFocusBlockSubmit}>
              <input
                className="rounded-2xl border border-slate-900/20 bg-white/90 px-3 py-2 text-sm text-slate-900 outline-none"
                placeholder="Focus block title"
                value={focusBlockForm.title}
                onChange={(event) => setFocusBlockForm((current) => ({ ...current, title: event.target.value }))}
              />
              <select
                className="rounded-2xl border border-slate-900/20 bg-white/90 px-3 py-2 text-sm text-slate-900 outline-none"
                value={focusBlockForm.duration}
                onChange={(event) => setFocusBlockForm((current) => ({ ...current, duration: event.target.value }))}
              >
                <option value="25 min">25 min</option>
                <option value="45 min">45 min</option>
                <option value="60 min">60 min</option>
              </select>
              <button className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-indigo-600">Start focus block</button>
            </form>
            <div className="mt-4 space-y-2">
              {focusBlocks.length === 0 ? (
                <p className="rounded-2xl bg-white/50 px-3 py-2 text-sm text-slate-800">No focus blocks yet. Add one above.</p>
              ) : (
                focusBlocks.map((block) => (
                  <div key={block.id} className="rounded-2xl bg-white/70 px-3 py-2 text-sm text-slate-900">
                    <span className="font-semibold">{block.title}</span> • {block.duration}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard icon={Clock3} title="Today" value="Plan your day" hint="Add classes and sessions" />
            <StatCard icon={BookOpen} title="Assignments" value="Track tasks" hint="Organise homework" accent="from-emerald-500 to-teal-500" />
            <StatCard icon={Flame} title="Streak" value="Build momentum" hint="Keep a healthy routine" accent="from-amber-500 to-orange-500" />
            <StatCard icon={Target} title="Focus" value="Stay on track" hint="Measure your progress" accent="from-sky-500 to-cyan-500" />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Study progress</h3>
                <p className="text-sm text-slate-700 dark:text-slate-300">Weekly trend across your study habits</p>
              </div>
              <div className="rounded-2xl px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-300"> </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analyticsData}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#334155' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#334155' }} />
                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                  <Tooltip />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-slate-100 p-5 text-slate-900 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Upcoming assignments</h3>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Manual planner</span>
            </div>
            <form className="mt-4 space-y-2" onSubmit={handleAssignmentSubmit}>
              <input
                className="w-full rounded-2xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none"
                placeholder="Assignment title"
                value={assignmentForm.title}
                onChange={(event) => setAssignmentForm((current) => ({ ...current, title: event.target.value }))}
              />
              <input
                className="w-full rounded-2xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none"
                placeholder="Subject"
                value={assignmentForm.subject}
                onChange={(event) => setAssignmentForm((current) => ({ ...current, subject: event.target.value }))}
              />
              <input
                className="w-full rounded-2xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none"
                placeholder="Due date"
                value={assignmentForm.due}
                onChange={(event) => setAssignmentForm((current) => ({ ...current, due: event.target.value }))}
              />
              <button className="w-full rounded-2xl bg-indigo-500 px-3 py-2 text-sm font-semibold text-white">Add assignment</button>
            </form>
            <div className="mt-4 space-y-3">
              {assignments.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-300 p-3 text-sm text-slate-600">No assignments yet. Add one above.</p>
              ) : (
                assignments.map((task) => (
                  <div key={task.id} className="rounded-2xl border border-slate-300 bg-slate-200/70 p-3 dark:border-slate-700 dark:bg-slate-800/80">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium text-slate-900 dark:text-slate-100">{task.title}</p>
                      <span className="text-xs text-slate-600 dark:text-slate-400">{task.due}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{task.subject}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Habit tracker</h3>
            <form className="mt-4 space-y-2" onSubmit={handleHabitSubmit}>
              <input
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none dark:bg-slate-800 dark:text-slate-100"
                placeholder="Habit name"
                value={habitForm.name}
                onChange={(event) => setHabitForm((current) => ({ ...current, name: event.target.value }))}
              />
              <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={habitForm.done}
                  onChange={(event) => setHabitForm((current) => ({ ...current, done: event.target.checked }))}
                />
                Mark as completed
              </label>
              <button className="w-full rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white dark:bg-slate-700">Add habit</button>
            </form>
            <div className="mt-4 space-y-2">
              {habits.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-300 p-3 text-sm text-slate-600">No habits yet. Add one above.</p>
              ) : (
                habits.map((habit) => (
                  <div key={habit.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-800">
                    <span className="text-sm text-slate-900 dark:text-slate-100">{habit.name}</span>
                    {habit.done ? <CheckCircle2 size={16} className="text-emerald-500" /> : <Sparkles size={16} className="text-slate-400" />}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Popular subjects</h3>
            <form className="mt-4 space-y-2" onSubmit={handleSubjectSubmit}>
              <input
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none dark:bg-slate-800 dark:text-slate-100"
                placeholder="Subject name"
                value={subjectForm.name}
                onChange={(event) => setSubjectForm((current) => ({ ...current, name: event.target.value }))}
              />
              <input
                type="number"
                min="0"
                max="100"
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none dark:bg-slate-800 dark:text-slate-100"
                placeholder="Progress %"
                value={subjectForm.progress}
                onChange={(event) => setSubjectForm((current) => ({ ...current, progress: event.target.value }))}
              />
              <button className="w-full rounded-2xl bg-indigo-500 px-3 py-2 text-sm font-semibold text-white">Add subject</button>
            </form>
            <div className="mt-4 space-y-3">
              {subjects.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-300 p-3 text-sm text-slate-600">No subjects yet. Add one above.</p>
              ) : (
                subjects.map((subject) => (
                  <div key={subject.id}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="text-slate-700 dark:text-slate-200">{subject.name}</span>
                      <span className="text-slate-700 dark:text-slate-200">{subject.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                      <div className={`h-2 rounded-full bg-gradient-to-r ${subject.color}`} style={{ width: `${subject.progress}%` }} />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
