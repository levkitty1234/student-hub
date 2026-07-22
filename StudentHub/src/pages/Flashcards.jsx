import { useState } from 'react';
import PageShell from '../components/PageShell';
import { Upload, PlusCircle } from 'lucide-react';

export default function Flashcards() {
  const [cards, setCards] = useState([]);
  const [form, setForm] = useState({ front: '', back: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.front.trim() && !form.back.trim()) return;

    setCards((current) => [
      ...current,
      {
        id: Date.now(),
        front: form.front.trim(),
        back: form.back.trim(),
      },
    ]);
    setForm({ front: '', back: '' });
  };

  const handleImport = () => {
    setCards((current) => [
      ...current,
      {
        id: Date.now(),
        front: 'Imported from Quizlet',
        back: 'Paste your deck content here',
      },
    ]);
  };

  return (
    <PageShell title="Quizlet import" subtitle="Import a deck or add cards manually.">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Import deck</h3>
            <button type="button" className="rounded-2xl bg-indigo-500 px-3 py-2 text-sm font-semibold text-white" onClick={handleImport}>Import</button>
          </div>
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl border border-dashed border-slate-300 p-3 text-sm text-slate-700">
              <label className="flex cursor-pointer items-center gap-2">
                <Upload size={16} />
                <span>Upload a Quizlet-style file</span>
                <input type="file" className="hidden" />
              </label>
            </div>
            <textarea className="min-h-28 w-full rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none" placeholder="Paste quiz content here" />
            <button className="w-full rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white">Import cards</button>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Add card</h3>
            <span className="text-sm text-slate-600">Manual entry</span>
          </div>
          <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
            <input className="w-full rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none" placeholder="Front of card" value={form.front} onChange={(event) => setForm((current) => ({ ...current, front: event.target.value }))} />
            <textarea className="min-h-24 w-full rounded-2xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none" placeholder="Back of card" value={form.back} onChange={(event) => setForm((current) => ({ ...current, back: event.target.value }))} />
            <button className="flex items-center gap-2 rounded-2xl bg-indigo-500 px-3 py-2 text-sm font-semibold text-white">
              <PlusCircle size={16} />
              Add card
            </button>
          </form>

          <div className="mt-5 space-y-2">
            {cards.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-3 text-sm text-slate-700">No cards yet. Import or add one above.</div>
            ) : (
              cards.map((card) => (
                <div key={card.id} className="rounded-2xl border border-slate-200 p-3 text-sm text-slate-900">
                  <p className="font-semibold">{card.front}</p>
                  <p className="mt-1 text-slate-700">{card.back}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
