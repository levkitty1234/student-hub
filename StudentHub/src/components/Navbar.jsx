import { useState } from 'react';
import { Search, Bell, SunMedium, MoonStar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ searchQuery, setSearchQuery }) {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const [signedIn, setSignedIn] = useState(false);

  const handleSignIn = () => {
    setSignedIn(true);
    navigate('/profile');
  };

  return (
    <header className="mb-6 flex flex-col gap-3 rounded-3xl border border-slate-200/80 bg-white/70 p-4 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
        <Search size={16} />
        <input
          className="w-48 bg-transparent outline-none"
          placeholder="Search study space"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>
      <div className="flex items-center gap-2">
        <button className="rounded-2xl border border-slate-200 p-2 text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <Bell size={16} />
        </button>
        <button
          className="rounded-2xl border border-slate-200 p-2 text-slate-600 dark:border-slate-800 dark:text-slate-300"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? <SunMedium size={16} /> : <MoonStar size={16} />}
        </button>
        <button
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-100 px-3 py-2 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
          onClick={handleSignIn}
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.8),transparent_35%)]" />
            <div className="absolute bottom-1 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-white/80" />
            <div className="absolute bottom-[-2px] left-1/2 h-5 w-6 -translate-x-1/2 rounded-t-full bg-white/80" />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{signedIn ? 'Signed in' : 'Sign in'}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{signedIn ? 'Welcome back' : 'Access your study profile'}</p>
          </div>
        </button>
      </div>
    </header>
  );
}
