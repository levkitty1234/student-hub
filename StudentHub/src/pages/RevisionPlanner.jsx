import PageShell from '../components/PageShell';

export default function RevisionPlanner() {
  return (
    <PageShell title="Revision planner" subtitle="Create a balanced study plan around your next exam date.">
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="font-semibold">Inputs</h3>
          <div className="mt-3 space-y-3 text-sm">
            <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 outline-none dark:border-slate-800 dark:bg-slate-950" placeholder="Exam date" />
            <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 outline-none dark:border-slate-800 dark:bg-slate-950" placeholder="Subject" />
            <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 outline-none dark:border-slate-800 dark:bg-slate-950" placeholder="Difficulty" />
            <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 outline-none dark:border-slate-800 dark:bg-slate-950" placeholder="Hours available" />
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="font-semibold">Suggested plan</h3>
          <div className="mt-3 space-y-2 text-sm">
            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800">Day 1: Review core topics and create summary notes</div>
            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800">Day 2: Practice exam-style questions and flashcards</div>
            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800">Day 3: Focus on weaknesses and timed revision blocks</div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
