import { useState } from 'react';
import PageShell from '../components/PageShell';
import { Upload, FilePlus2 } from 'lucide-react';

export default function Homework() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', subject: '', due: '', notes: '', fileName: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title.trim() && !form.subject.trim() && !form.due.trim() && !form.notes.trim()) return;

    setTasks((current) => [
      ...current,
      {
        id: Date.now(),
        title: form.title.trim(),
        subject: form.subject.trim(),
        due: form.due.trim(),
        notes: form.notes.trim(),
        fileName: form.fileName.trim(),
      },
    ]);
    setForm({ title: '', subject: '', due: '', notes: '', fileName: '' });
  };

  const handleImport = () => {
    setTasks((current) => [
      ...current,
      {
        id: Date.now(),
        title: 'Imported task',
        subject: 'Imported',
        due: 'TBC',
        notes: 'Imported from external source',
        fileName: 'attachment.pdf',
      },
    ]);
  };

  return (
    <PageShell title="Homework planner" subtitle="Plan tasks, add notes, and attach files.">
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm" onSubmit={handleSubmit}>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Add task</h3>
            <button type="button" className="rounded-2xl bg-indigo-500 px-3 py-2 text-sm font-semibold text-white" onClick={handleImport}>Import task</button>
          </div>
          <div className="mt-4 space-y-3">
            <input className="w-full rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none" placeholder="Task title" value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} />
            <input className="w-full rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none" placeholder="Subject" value={form.subject} onChange={(event) => setForm((current) => ({ ...current, subject: event.target.value }))} />
            <input className="w-full rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none" placeholder="Due date" value={form.due} onChange={(event) => setForm((current) => ({ ...current, due: event.target.value }))} />
            <textarea className="min-h-28 w-full rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none" placeholder="Notes" value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} />
            <div className="rounded-2xl border border-dashed border-slate-300 p-3 text-sm text-slate-700">
              <label className="flex cursor-pointer items-center gap-2">
                <Upload size={16} />
                <span>Attach a file</span>
                <input type="file" className="hidden" onChange={(event) => setForm((current) => ({ ...current, fileName: event.target.files?.[0]?.name || '' }))} />
              </label>
              {form.fileName ? <p className="mt-2 text-xs text-slate-600">Selected: {form.fileName}</p> : null}
            </div>
            <button className="w-full rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white">Save task</button>
          </div>
        </form>

        <div className="space-y-3">
          {tasks.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-5 text-sm text-slate-700">
              No tasks yet. Add one manually or import one above.
            </div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-indigo-500">{task.subject || 'Unassigned'}</p>
                    <h4 className="mt-1 text-lg font-semibold text-slate-900">{task.title || 'Untitled task'}</h4>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{task.due || 'No date'}</span>
                </div>
                {task.notes ? <p className="mt-3 text-sm text-slate-700">{task.notes}</p> : null}
                {task.fileName ? (
                  <div className="mt-3 flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                    <FilePlus2 size={16} />
                    {task.fileName}
                  </div>
                ) : null}
              </div>
            ))
          )}
        </div>
      </div>
    </PageShell>
  );
}
