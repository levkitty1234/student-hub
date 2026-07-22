import PageShell from '../components/PageShell';

export default function Notes() {
  return (
    <PageShell title="Notes workspace" subtitle="Create structured notes with headings, lists, tables, and code blocks.">
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="font-semibold">Recent notes</h3>
          <div className="mt-3 space-y-2 text-sm">
            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800">The French Revolution • 10 min ago</div>
            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800">Calculus formulas • 1 hour ago</div>
            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800">Science practical summary • Yesterday</div>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold">Editor</h3>
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs text-emerald-700">Auto-saved</span>
          </div>
          <textarea className="min-h-[260px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none dark:border-slate-800 dark:bg-slate-950" defaultValue="# Biology recap

- Mitosis vs meiosis
- Key definitions
- Practice questions

```js
const revision = 'focus';
```" />
        </div>
      </div>
    </PageShell>
  );
}
