import PageShell from '../components/PageShell';
import { files } from '../data/mockData';

export default function Files() {
  return (
    <PageShell title="File storage" subtitle="Organise your study resources, notes, and media in one place.">
      <div className="grid gap-4 lg:grid-cols-3">
        {files.map((file) => (
          <div key={file.name} className="rounded-3xl border border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="rounded-2xl bg-indigo-500/10 p-3 text-sm font-medium text-indigo-500">{file.category}</div>
            <h3 className="mt-3 font-semibold">{file.name}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{file.size}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
