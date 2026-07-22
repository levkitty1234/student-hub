export const subjects = [
  { name: 'Mathematics', color: 'from-violet-500 to-indigo-500', progress: 84 },
  { name: 'English', color: 'from-emerald-500 to-teal-500', progress: 78 },
  { name: 'Science', color: 'from-sky-500 to-cyan-500', progress: 71 },
  { name: 'History', color: 'from-amber-500 to-orange-500', progress: 66 },
  { name: 'Geography', color: 'from-rose-500 to-pink-500', progress: 88 },
];

export const homework = [
  { id: 1, title: 'Calculus revision set', subject: 'Mathematics', due: 'Today', priority: 'High', status: 'In Progress', eta: '45 min' },
  { id: 2, title: 'Poetry analysis', subject: 'English', due: 'Tomorrow', priority: 'Medium', status: 'Not Started', eta: '30 min' },
  { id: 3, title: 'Lab report draft', subject: 'Science', due: 'Friday', priority: 'High', status: 'Completed', eta: '60 min' },
];

export const flashcards = [
  { id: 1, front: 'What is the derivative of sin(x)?', back: 'cos(x)', difficulty: 'Easy' },
  { id: 2, front: 'What is the capital of France?', back: 'Paris', difficulty: 'Medium' },
  { id: 3, front: 'Name the process plants use to make food', back: 'Photosynthesis', difficulty: 'Hard' },
];

export const calendarEvents = [
  { date: '2026-07-22', title: 'Maths exam', type: 'Exam' },
  { date: '2026-07-24', title: 'History revision', type: 'Revision' },
  { date: '2026-07-26', title: 'English essay due', type: 'Homework' },
];

export const todos = [
  { id: 1, title: 'Finish project outline', category: 'Homework', priority: 'High', due: 'Today' },
  { id: 2, title: 'Go for a walk', category: 'Personal', priority: 'Low', due: 'Tonight' },
  { id: 3, title: 'Practice past paper', category: 'Exams', priority: 'Medium', due: 'Tomorrow' },
];

export const habits = [
  { name: 'Read 20 minutes', done: true },
  { name: 'Study Maths', done: false },
  { name: 'Exercise', done: true },
  { name: 'Sleep 8 hours', done: true },
  { name: 'Drink water', done: false },
];

export const exams = [
  { subject: 'Mathematics', date: '22 Jul', time: '09:00', room: 'B12' },
  { subject: 'English', date: '28 Jul', time: '13:30', room: 'A04' },
];

export const grades = [
  { assignment: 'Algebra quiz', subject: 'Mathematics', marks: 18, total: 20, comment: 'Excellent accuracy' },
  { assignment: 'Essay draft', subject: 'English', marks: 15, total: 20, comment: 'Needs stronger evidence' },
  { assignment: 'Science practical', subject: 'Science', marks: 17, total: 20, comment: 'Strong reasoning' },
];

export const files = [
  { name: 'Revision notes.pdf', category: 'Notes', size: '1.2 MB' },
  { name: 'Formula sheet.pptx', category: 'Worksheets', size: '3.4 MB' },
  { name: 'Biology diagram.png', category: 'Images', size: '850 KB' },
];

export const aiSuggestions = [
  'Explain the difference between mitosis and meiosis',
  'Create a 10-question quiz on algebra',
  'Summarise my notes on the French Revolution',
];

export const analyticsData = [
  { name: 'Mon', study: 3.2, tasks: 6 },
  { name: 'Tue', study: 2.8, tasks: 4 },
  { name: 'Wed', study: 4.1, tasks: 7 },
  { name: 'Thu', study: 3.7, tasks: 5 },
  { name: 'Fri', study: 4.5, tasks: 8 },
  { name: 'Sat', study: 2.6, tasks: 3 },
  { name: 'Sun', study: 5.2, tasks: 9 },
];
