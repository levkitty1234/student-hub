import PageShell from '../components/PageShell';
import { todos } from '../data/mockData';

export default function Todo() {
  return (
    <PageShell title="To-do board" subtitle="Sort tasks by category, priority, and due date.">
      <div className="grid gap-4 lg:grid-cols-3">
        {todos.map((todo) => (
          <div key={todo.id} className="rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-500">{todo.category}</span>
              <span className="text-xs text-slate-500">{todo.due}</span>
            </div>
            <h3 className="mt-3 font-semibold">{todo.title}</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Priority: {todo.priority}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
