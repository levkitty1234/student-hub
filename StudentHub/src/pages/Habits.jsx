import PageShell from '../components/PageShell';
import { habits } from '../data/mockData';

export default function Habits() {
  return (
    <PageShell title="Habit tracker" subtitle="Build consistency with visible streaks and small wins.">
      <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="font-semibold">Current streak</h3>
          <div className="mt-3 text-4xl font-semibold text-indigo-500">7 days</div>
          <div className="mt-4 grid grid-cols-7 gap-2">
            {Array.from({ length: 7 }).map((_, index) => (
              <div key={index} className={`h-10 rounded-2xl ${index < 5 ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'}`} />
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="font-semibold">Today’s habits</h3>
          <div className="mt-3 space-y-2">
            {habits.map((habit) => (
              <div key={habit.name} className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-800">
                <span className="text-sm">{habit.name}</span>
                <input type="checkbox" defaultChecked={habit.done} className="h-4 w-4 rounded border-slate-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
