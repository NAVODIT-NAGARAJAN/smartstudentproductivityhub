// Mock data for the Smart Student Productivity Hub
// Used across all pages for demonstration

export const mockUser = {
  id: 1,
  name: 'Navodit',
  email: 'navodit@university.edu',
  avatar: null,
  course: 'Electronics and Communication',
  year: '3rd Year',
  gpa: 3.8,
  joinedDate: '2022-08-01',
  streak: 14,
  totalPoints: 2450,
};

export const mockAssignments = [
  { id: 1, title: 'Data Structures Project', subject: 'CS301', dueDate: '2026-07-10', priority: 'high', status: 'in-progress', progress: 60 },
  { id: 2, title: 'Calculus Problem Set', subject: 'MATH201', dueDate: '2026-07-08', priority: 'urgent', status: 'not-started', progress: 0 },
  { id: 3, title: 'Essay on Modern Literature', subject: 'ENG105', dueDate: '2026-07-15', priority: 'medium', status: 'in-progress', progress: 35 },
  { id: 4, title: 'Physics Lab Report', subject: 'PHY202', dueDate: '2026-07-20', priority: 'low', status: 'completed', progress: 100 },
  { id: 5, title: 'Database Design Schema', subject: 'CS405', dueDate: '2026-07-12', priority: 'high', status: 'not-started', progress: 0 },
  { id: 6, title: 'Economics Case Study', subject: 'ECO201', dueDate: '2026-07-18', priority: 'medium', status: 'in-progress', progress: 75 },
];

export const mockStudySessions = [
  { id: 1, subject: 'Data Structures', date: '2026-07-05', duration: 90, goal: 120, completed: false },
  { id: 2, subject: 'Calculus', date: '2026-07-05', duration: 60, goal: 60, completed: true },
  { id: 3, subject: 'English Literature', date: '2026-07-06', duration: 45, goal: 90, completed: false },
  { id: 4, subject: 'Physics', date: '2026-07-06', duration: 120, goal: 120, completed: true },
  { id: 5, subject: 'Database Systems', date: '2026-07-07', duration: 0, goal: 90, completed: false },
];

export const mockNotes = [
  { id: 1, title: 'Big O Notation', subject: 'CS301', content: 'Time complexity analysis...', tags: ['algorithms', 'cs'], createdAt: '2026-07-01', pinned: true, color: '#6C63FF' },
  { id: 2, title: 'Integration by Parts', subject: 'MATH201', content: 'Formula: ∫u dv = uv - ∫v du...', tags: ['calculus', 'math'], createdAt: '2026-07-02', pinned: false, color: '#43D9AD' },
  { id: 3, title: 'Romanticism Era Overview', subject: 'ENG105', content: 'Key themes: nature, emotion, individualism...', tags: ['literature', 'history'], createdAt: '2026-07-03', pinned: true, color: '#FF6584' },
  { id: 4, title: 'Newton\'s Laws of Motion', subject: 'PHY202', content: '1. Object stays at rest unless acted upon...', tags: ['physics', 'mechanics'], createdAt: '2026-07-03', pinned: false, color: '#F59E0B' },
  { id: 5, title: 'SQL JOIN Types', subject: 'CS405', content: 'INNER, LEFT, RIGHT, FULL OUTER...', tags: ['database', 'sql'], createdAt: '2026-07-04', pinned: false, color: '#6C63FF' },
];

export const mockGoals = [
  { id: 1, title: 'Complete all assignments by Friday', category: 'academic', progress: 60, target: 100, deadline: '2026-07-11', status: 'in-progress' },
  { id: 2, title: 'Study 2 hours every day', category: 'habit', progress: 14, target: 30, deadline: '2026-07-31', status: 'in-progress' },
  { id: 3, title: 'Achieve 90% in midterms', category: 'academic', progress: 0, target: 90, deadline: '2026-07-25', status: 'not-started' },
  { id: 4, title: 'Read 5 research papers', category: 'research', progress: 3, target: 5, deadline: '2026-07-20', status: 'in-progress' },
  { id: 5, title: 'Complete Python certification', category: 'skill', progress: 75, target: 100, deadline: '2026-07-31', status: 'in-progress' },
];

export const mockCalendarEvents = [
  { id: 1, title: 'CS301 Lecture', type: 'class', date: '2026-07-07', time: '09:00', duration: 60, color: '#6C63FF' },
  { id: 2, title: 'Math Assignment Due', type: 'deadline', date: '2026-07-08', time: '23:59', duration: 0, color: '#FF6584' },
  { id: 3, title: 'Group Study Session', type: 'study', date: '2026-07-09', time: '14:00', duration: 120, color: '#43D9AD' },
  { id: 4, title: 'Physics Lab', type: 'class', date: '2026-07-10', time: '11:00', duration: 90, color: '#6C63FF' },
  { id: 5, title: 'CS Project Due', type: 'deadline', date: '2026-07-10', time: '23:59', duration: 0, color: '#FF6584' },
  { id: 6, title: 'Exam Prep - Math', type: 'study', date: '2026-07-11', time: '10:00', duration: 180, color: '#43D9AD' },
  { id: 7, title: 'English Essay Due', type: 'deadline', date: '2026-07-15', time: '23:59', duration: 0, color: '#FF6584' },
];

export const mockNotifications = [
  { id: 1, type: 'deadline', title: 'Assignment Due Soon', message: 'Calculus Problem Set is due in 3 hours!', time: '2 min ago', read: false, urgent: true },
  { id: 2, type: 'achievement', title: '🏆 Streak Milestone!', message: 'You\'ve studied for 14 days in a row. Keep it up!', time: '1 hour ago', read: false, urgent: false },
  { id: 3, type: 'reminder', title: 'Study Session Reminder', message: 'Time for your scheduled Data Structures session.', time: '2 hours ago', read: true, urgent: false },
  { id: 4, type: 'goal', title: 'Goal Progress', message: 'You\'re 60% done with your weekly assignments goal!', time: '5 hours ago', read: true, urgent: false },
  { id: 5, type: 'deadline', title: 'Upcoming Deadline', message: 'CS301 Data Structures Project is due in 5 days.', time: '1 day ago', read: true, urgent: false },
];

export const mockAnalytics = {
  weeklyStudyHours: [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 4.0 },
    { day: 'Wed', hours: 1.5 },
    { day: 'Thu', hours: 5.0 },
    { day: 'Fri', hours: 3.5 },
    { day: 'Sat', hours: 6.0 },
    { day: 'Sun', hours: 2.0 },
  ],
  subjectDistribution: [
    { name: 'CS301', value: 35, color: '#6C63FF' },
    { name: 'MATH201', value: 25, color: '#FF6584' },
    { name: 'PHY202', value: 20, color: '#43D9AD' },
    { name: 'ENG105', value: 12, color: '#F59E0B' },
    { name: 'CS405', value: 8, color: '#EC4899' },
  ],
  monthlyProgress: [
    { month: 'Mar', assignments: 8, completed: 7 },
    { month: 'Apr', assignments: 10, completed: 9 },
    { month: 'May', assignments: 12, completed: 10 },
    { month: 'Jun', assignments: 9, completed: 8 },
    { month: 'Jul', assignments: 6, completed: 3 },
  ],
  pomodoroStats: {
    todayCompleted: 4,
    weekCompleted: 22,
    totalCompleted: 145,
    averagePerDay: 3.2,
  },
};
