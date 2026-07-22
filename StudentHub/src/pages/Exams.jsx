import PageShell from '../components/PageShell';
import { exams } from '../data/mockData';

export default function Exams() {
  return (
    <PageShell title="Exam tracker" subtitle="Stay calm with countdowns and room details for each exam.">
      <div className="grid gap-4 lg:grid-cols-2">
        {exams.map((exam) => (
          <div key={exam.subject} className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{exam.subject}</h3>
              <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-medium text-rose-700">Upcoming</span>
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <p>Date: {exam.date}</p>
              <p>Time: {exam.time}</p>
              <p>Room: {exam.room}</p>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
