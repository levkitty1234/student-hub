import { useState } from 'react';
import PageShell from '../components/PageShell';

export default function Profile() {
  const [achievements, setAchievements] = useState([]);

  return (
    <PageShell title="Profile" subtitle="Keep your study preferences and achievements front and centre.">
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
            <div>
              <h3 className="font-semibold text-slate-900">Welcome back</h3>
              <p className="text-sm text-slate-600">Sign in to unlock your custom profile</p>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            <button className="w-full rounded-2xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white">Sign in</button>
            <p className="text-sm text-slate-600">Your year level, school, and preferences will appear here after sign-in.</p>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900">Achievements</h3>
          {achievements.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-600">
              No achievements yet. They will appear here once you earn them.
            </div>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2">
              {achievements.map((achievement) => (
                <span key={achievement} className="rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-700">
                  {achievement}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
