import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import AssignmentTracker from './pages/AssignmentTracker';
import StudyPlanner from './pages/StudyPlanner';
import CalendarPage from './pages/CalendarPage';
import Notes from './pages/Notes';
import PomodoroTimer from './pages/PomodoroTimer';
import Analytics from './pages/Analytics';
import GoalTracker from './pages/GoalTracker';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* Public routes — no sidebar */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* App routes — sidebar + navbar */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/assignments" element={<AssignmentTracker />} />
          <Route path="/study-planner" element={<StudyPlanner />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/pomodoro" element={<PomodoroTimer />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/goals" element={<GoalTracker />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
