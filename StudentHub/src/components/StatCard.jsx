import { motion } from 'framer-motion';

export default function StatCard({ icon: Icon, title, value, hint, accent = 'from-indigo-500 to-fuchsia-500' }) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      className="rounded-3xl border border-slate-200/70 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className={`inline-flex rounded-2xl bg-gradient-to-br ${accent} p-2 text-white`}>
        <Icon size={18} />
      </div>
      <div className="mt-3 min-w-0">
        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{title}</p>
        <p className="text-lg font-semibold leading-tight text-black dark:text-white">{value}</p>
        <p className="mt-1 break-words text-xs leading-5 text-slate-700 dark:text-slate-300">{hint}</p>
      </div>
    </motion.div>
  );
}
