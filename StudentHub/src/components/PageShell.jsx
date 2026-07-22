import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function PageShell({ title, subtitle, children, action }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-black">{title}</h1>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{subtitle}</p>
        </div>
        {action ? <div>{action}</div> : null}
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/70 p-4 shadow-sm backdrop-blur xl:p-6 dark:bg-slate-900/70">
        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-indigo-500">
          <Sparkles size={16} />
          StudentHub productivity workspace
        </div>
        {children}
      </div>
    </motion.div>
  );
}
