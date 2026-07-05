import { motion } from 'framer-motion';
import { RiLockLine } from 'react-icons/ri';

const ComingSoon = ({ title, section }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-10 max-w-sm"
    >
      <RiLockLine className="text-5xl text-primary/50 mx-auto mb-4" />
      <h2 className="font-heading text-2xl font-bold text-text-primary mb-2">{title}</h2>
      <p className="text-muted text-sm">Coming in Section {section}</p>
    </motion.div>
  </div>
);

export const LoginPage = () => <ComingSoon title="Login UI" section="3" />;
export const Dashboard = () => <ComingSoon title="Dashboard" section="4" />;
export const AssignmentTracker = () => <ComingSoon title="Assignment Tracker" section="5" />;
export const StudyPlanner = () => <ComingSoon title="Study Planner" section="6" />;
export const CalendarPage = () => <ComingSoon title="Calendar" section="7" />;
export const Notes = () => <ComingSoon title="Notes" section="8" />;
export const PomodoroTimer = () => <ComingSoon title="Pomodoro Timer" section="9" />;
export const Analytics = () => <ComingSoon title="Analytics" section="10" />;
export const GoalTracker = () => <ComingSoon title="Goal Tracker" section="11" />;
export const Notifications = () => <ComingSoon title="Notifications" section="12" />;
export const Profile = () => <ComingSoon title="Profile" section="13" />;
export const Settings = () => <ComingSoon title="Settings" section="14" />;
