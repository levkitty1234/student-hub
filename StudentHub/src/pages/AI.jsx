import PageShell from '../components/PageShell';
import { aiSuggestions } from '../data/mockData';

export default function AI() {
  return (
    <PageShell title="AI study assistant" subtitle="Ask for explanations, summaries, quizzes, and plan suggestions.">
      <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="font-semibold">Suggested prompts</h3>
          <div className="mt-3 space-y-2">
            {aiSuggestions.map((suggestion) => (
              <div key={suggestion} className="rounded-2xl bg-slate-50 p-3 text-sm dark:bg-slate-800">{suggestion}</div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="font-semibold">Chat</h3>
          <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950">
            <p className="text-slate-500 dark:text-slate-400">AI: I can explain any topic, create quizzes, and build a revision plan for you.</p>
          </div>
          <input className="mt-4 w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 outline-none dark:border-slate-800 dark:bg-slate-950" placeholder="Ask the assistant something..." />
        </div>
      </div>
    </PageShell>
  );
}
