import { BarChart3, BookOpen, CalendarDays, CheckSquare, Compass, GraduationCap, Sparkles, Trophy } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const items = [
    { label: 'Dashboard', icon: Compass, to: '/' },
    { label: 'Subjects', icon: BookOpen, to: '/subjects' },
    { label: 'Homework', icon: CheckSquare, to: '/homework' },
    { label: 'Flashcards', icon: Sparkles, to: '/flashcards' },
    { label: 'Calendar', icon: CalendarDays, to: '/calendar' },
    { label: 'Analytics', icon: BarChart3, to: '/analytics' },
    { label: 'Profile', icon: Trophy, to: '/profile' },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white p-6 shadow-lg">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 p-2 text-white">
          <GraduationCap size={20} />
        </div>
        <h1 className="text-2xl font-bold text-black">StudentHub</h1>
      </div>
      <div className="space-y-2">
        {items.map(({ label, icon: Icon, to }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-3 py-2 text-black transition hover:bg-slate-100 hover:text-indigo-600 ${isActive ? 'bg-slate-100 text-indigo-600' : ''}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
