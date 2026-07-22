import { useState } from 'react';
import PageShell from '../components/PageShell';
import { BookOpenCheck, PlusCircle } from 'lucide-react';

const subjectColors = [
  'from-violet-500 to-indigo-500',
  'from-emerald-500 to-teal-500',
  'from-sky-500 to-cyan-500',
  'from-amber-500 to-orange-500',
  'from-rose-500 to-pink-500',
];

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({ name: '', progress: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return;

    setSubjects((current) => [
      ...current,
      {
        id: Date.now(),
        name: form.name.trim(),
        progress: form.progress === '' ? null : Math.min(100, Math.max(0, Number(form.progress) || 0)),
        color: subjectColors[current.length % subjectColors.length],
      },
    ]);
    setForm({ name: '', progress: '' });
  };

  return (
    <PageShell
      title="Subjects"
      subtitle="Organise your classes, notes, and revision in one place."
      action={<button className="rounded-2xl bg-indigo-500 px-3 py-2 text-sm font-medium text-slate-900">+ Add subject</button>}
    >
      <form className="mb-6 grid gap-3 rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm lg:grid-cols-[1.2fr_0.7fr_auto]" onSubmit={handleSubmit}>
        <input
          className="rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none"
          placeholder="Subject name"
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
        />
        <input
          type="number"
          min="0"
          max="100"
          className="rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none"
          placeholder="Progress %"
          value={form.progress}
          onChange={(event) => setForm((current) => ({ ...current, progress: event.target.value }))}
        />
        <button className="rounded-2xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white">Add subject</button>
      </form>

      <div className="grid gap-4 lg:grid-cols-2">
        {subjects.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-5 text-sm text-slate-700 lg:col-span-2">
            No subjects yet. Add your first subject above.
          </div>
        ) : (
          subjects.map((subject) => (
            <div key={subject.id} className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm">
              <div className={`rounded-2xl bg-gradient-to-r ${subject.color} p-4 text-slate-900`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{subject.name}</h3>
                    {subject.progress !== null ? <p className="text-sm text-slate-800/80">Progress {subject.progress}%</p> : null}
                  </div>
                  <BookOpenCheck size={20} />
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {subject.progress !== null ? (
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                    <div className={`h-full rounded-full bg-gradient-to-r ${subject.color}`} style={{ width: `${subject.progress}%` }} />
                  </div>
                ) : null}
                <div className="flex flex-wrap gap-2 text-sm">
                  <span className="rounded-full bg-white px-3 py-1">Notes</span>
                  <span className="rounded-full bg-white px-3 py-1">Flashcards</span>
                  <span className="rounded-full bg-white px-3 py-1">Past papers</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="mt-6 flex items-center gap-2 rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-700">
        <PlusCircle size={16} />
        Create a custom subject for a club, elective, or revision course.
      </div>
    </PageShell>
  );
}
