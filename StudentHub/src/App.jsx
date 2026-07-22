import { useMemo, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Subjects from './pages/Subjects';
import Homework from './pages/Homework';
import Flashcards from './pages/Flashcards';
import Calendar from './pages/Calendar';
import Notes from './pages/Notes';
import Todo from './pages/Todo';
import Habits from './pages/Habits';
import Exams from './pages/Exams';
import Grades from './pages/Grades';
import Files from './pages/Files';
import AI from './pages/AI';
import Quiz from './pages/Quiz';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import RevisionPlanner from './pages/RevisionPlanner';
import { ThemeProvider, useTheme } from './context/ThemeContext';

function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { theme, themes } = useTheme();
  const location = useLocation();

  const mobileLinks = [
    { to: '/', label: 'Dashboard' },
    { to: '/subjects', label: 'Subjects' },
    { to: '/homework', label: 'Homework' },
    { to: '/flashcards', label: 'Flashcards' },
    { to: '/calendar', label: 'Calendar' },
    { to: '/analytics', label: 'Analytics' },
    { to: '/profile', label: 'Profile' },
  ];

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];

    return mobileLinks.filter((link) => link.label.toLowerCase().includes(query));
  }, [searchQuery]);

  return (
    <div className={`min-h-screen ${themes[theme].shell}`}>
      <div className="mx-auto flex max-w-7xl gap-6 p-4 lg:p-6">
        <Sidebar />
        <div className="flex-1">
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <div className="rounded-2xl bg-white/70 px-3 py-2 text-sm font-semibold shadow-sm backdrop-blur dark:bg-slate-900/70">
              StudentHub
            </div>
            <button
              className="rounded-2xl border border-slate-200 bg-white/70 p-2 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
          {mobileOpen ? (
            <div className="mb-4 grid grid-cols-2 gap-2 rounded-3xl border border-slate-200 bg-white/70 p-3 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70 lg:hidden">
              {mobileLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => `rounded-2xl px-3 py-2 text-sm font-medium ${isActive ? 'bg-indigo-200 text-slate-900' : 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100'}`}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          ) : null}
          <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <main className="pb-8">
            {searchQuery && searchResults.length > 0 ? (
              <div className="mb-4 rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                <p className="mb-2 text-sm font-semibold text-slate-900">Search results</p>
                <div className="flex flex-wrap gap-2">
                  {searchResults.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className="rounded-2xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-900"
                      onClick={() => setSearchQuery('')}
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : null}
            {searchQuery && searchResults.length === 0 ? (
              <div className="mb-4 rounded-3xl border border-dashed border-slate-300 bg-white/70 p-4 text-sm text-slate-700">
                No matching pages found for “{searchQuery}”.
              </div>
            ) : null}
            {!searchQuery ? (
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/subjects" element={<Subjects />} />
                <Route path="/homework" element={<Homework />} />
                <Route path="/flashcards" element={<Flashcards />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/notes" element={<Notes />} />
                <Route path="/todo" element={<Todo />} />
                <Route path="/habits" element={<Habits />} />
                <Route path="/exams" element={<Exams />} />
                <Route path="/grades" element={<Grades />} />
                <Route path="/files" element={<Files />} />
                <Route path="/ai" element={<AI />} />
                <Route path="/quiz" element={<Quiz />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/revision" element={<RevisionPlanner />} />
              </Routes>
            ) : null}
            {searchQuery ? <div className="rounded-3xl border border-slate-200 bg-white/70 p-4 text-sm text-slate-700">You can open a result from the list above.</div> : null}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ThemeProvider>
  );
}
