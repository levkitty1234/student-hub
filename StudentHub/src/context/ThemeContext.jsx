import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext();

const themes = {
  light: {
    shell: 'bg-slate-100 text-slate-900',
    card: 'bg-white/90 text-slate-800 border border-slate-200',
    muted: 'text-slate-500',
    accent: 'from-indigo-500 via-violet-500 to-fuchsia-500',
  },
  dark: {
    shell: 'bg-slate-950 text-slate-100',
    card: 'bg-slate-900/80 text-slate-100 border border-slate-800',
    muted: 'text-slate-400',
    accent: 'from-indigo-500 via-sky-500 to-cyan-500',
  },
  midnight: {
    shell: 'bg-[#07111f] text-slate-100',
    card: 'bg-[#0f172a]/90 text-slate-100 border border-slate-800',
    muted: 'text-slate-400',
    accent: 'from-fuchsia-500 via-violet-500 to-indigo-500',
  },
  forest: {
    shell: 'bg-[#09140d] text-slate-100',
    card: 'bg-[#11261a]/90 text-slate-100 border border-emerald-900',
    muted: 'text-emerald-300',
    accent: 'from-emerald-500 via-lime-500 to-green-500',
  },
  ocean: {
    shell: 'bg-[#071b2b] text-slate-100',
    card: 'bg-[#102b42]/90 text-slate-100 border border-sky-900',
    muted: 'text-sky-300',
    accent: 'from-sky-500 via-cyan-500 to-teal-500',
  },
  pastel: {
    shell: 'bg-[#fdf2f8] text-slate-800',
    card: 'bg-white/90 text-slate-800 border border-pink-100',
    muted: 'text-slate-500',
    accent: 'from-rose-400 via-orange-400 to-amber-400',
  },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('midnight');

  useEffect(() => {
    const savedTheme = localStorage.getItem('studenthub-theme');
    if (savedTheme && themes[savedTheme]) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove(...Object.keys(themes));
    document.documentElement.classList.add(theme);
    localStorage.setItem('studenthub-theme', theme);
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme, themes }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
