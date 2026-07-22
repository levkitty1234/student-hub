import PageShell from '../components/PageShell';

export default function Quiz() {
  return (
    <PageShell title="Quiz generator" subtitle="Turn your notes into quick, interactive study quizzes.">
      <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
        <h3 className="font-semibold">Generated quiz</h3>
        <div className="mt-4 space-y-3">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <p className="font-medium">1. What is the main purpose of photosynthesis?</p>
            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              <span className="rounded-full bg-white px-3 py-1 dark:bg-slate-700">To make food</span>
              <span className="rounded-full bg-white px-3 py-1 dark:bg-slate-700">To absorb water</span>
              <span className="rounded-full bg-white px-3 py-1 dark:bg-slate-700">To create energy</span>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <p className="font-medium">2. True or false: Mitosis creates two identical cells.</p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
