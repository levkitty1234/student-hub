import { useState } from 'react';
import PageShell from '../components/PageShell';
import { Upload } from 'lucide-react';

export default function Calendar() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ title: '', date: '', notes: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title.trim() && !form.date.trim() && !form.notes.trim()) return;

    setEvents((current) => [
      ...current,
      {
        id: Date.now(),
        title: form.title.trim(),
        date: form.date.trim(),
        notes: form.notes.trim(),
      },
    ]);
    setForm({ title: '', date: '', notes: '' });
  };

  return (
    <PageShell title="Calendar" subtitle="Add events manually or import them in.">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <form className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm" onSubmit={handleSubmit}>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Add event</h3>
            <button type="button" className="rounded-2xl bg-indigo-500 px-3 py-2 text-sm font-semibold text-white">Import</button>
          </div>
          <div className="mt-4 space-y-3">
            <input className="w-full rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none" placeholder="Event title" value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} />
            <input className="w-full rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none" placeholder="Date" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} />
            <textarea className="min-h-24 w-full rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none" placeholder="Notes" value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} />
            <label className="flex cursor-pointer items-center gap-2 rounded-2xl border border-dashed border-slate-300 p-3 text-sm text-slate-700">
              <Upload size={16} />
              <span>Attach file</span>
              <input type="file" className="hidden" />
            </label>
            <button className="w-full rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white">Save event</button>
          </div>
        </form>

        <div className="space-y-3">
          {events.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-5 text-sm text-slate-700">
              No events yet. Add one manually or import one above.
            </div>
          ) : (
            events.map((event) => (
              <div key={event.id} className="rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                <p className="text-sm font-semibold text-indigo-500">{event.date || 'No date'}</p>
                <h4 className="mt-1 text-lg font-semibold text-slate-900">{event.title || 'Untitled event'}</h4>
                {event.notes ? <p className="mt-2 text-sm text-slate-700">{event.notes}</p> : null}
              </div>
            ))
          )}
        </div>
      </div>
    </PageShell>
  );
}
