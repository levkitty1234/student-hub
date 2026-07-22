import { useMemo } from 'react';
import PageShell from '../components/PageShell';
import { useLocation } from 'react-router-dom';

export default function Analytics() {
  const location = useLocation();
  const hasProgress = useMemo(() => {
    const search = new URLSearchParams(location.search);
    return Boolean(search.get('subjectProgress'));
  }, [location.search]);

  return (
    <PageShell title="Analytics" subtitle="Your progress charts appear here once subject progress is available.">
      {!hasProgress ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-8 text-center text-sm text-slate-700">
          No analytics yet. Add progress on the Subjects page to unlock charts.
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">Hours studied</h3>
            <div className="mt-4 h-64 rounded-2xl bg-slate-50 p-3" />
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">Completed tasks</h3>
            <div className="mt-4 h-64 rounded-2xl bg-slate-50 p-3" />
          </div>
        </div>
      )}
    </PageShell>
  );
}
