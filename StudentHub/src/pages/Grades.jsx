import PageShell from '../components/PageShell';
import { grades } from '../data/mockData';

export default function Grades() {
  return (
    <PageShell title="Grade tracker" subtitle="Monitor assignment performance and review improvements over time.">
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="font-semibold">Average grade</h3>
          <div className="mt-3 text-4xl font-semibold text-indigo-500">86%</div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Your strongest area is Mathematics.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="font-semibold">Recent assignments</h3>
          <div className="mt-3 space-y-2">
            {grades.map((grade) => (
              <div key={grade.assignment} className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{grade.assignment}</span>
                  <span className="text-indigo-500">{grade.marks}/{grade.total}</span>
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{grade.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
