import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RiBellLine,
  RiSearchLine,
  RiSunLine,
  RiMoonLine,
  RiMenuLine,
  RiCloseLine,
  RiFireLine,
} from 'react-icons/ri';
import { mockUser, mockNotifications } from '../../data/mockData';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/assignments': 'Assignment Tracker',
  '/study-planner': 'Study Planner',
  '/calendar': 'Calendar',
  '/notes': 'Notes',
  '/pomodoro': 'Pomodoro Timer',
  '/analytics': 'Analytics',
  '/goals': 'Goal Tracker',
  '/notifications': 'Notifications',
  '/profile': 'Profile',
  '/settings': 'Settings',
  '/': 'Home',
};

export default function Navbar({ sidebarCollapsed, mobileMenuOpen, setMobileMenuOpen }) {
  const location = useLocation();
  const [searchFocused, setSearchFocused] = useState(false);
  const unreadCount = mockNotifications.filter(n => !n.read).length;

  const pageTitle = pageTitles[location.pathname] || 'Smart Student Hub';

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 right-0 z-30 glass border-b border-white/5 transition-all duration-300"
      style={{ left: sidebarCollapsed ? 72 : 240 }}
    >
      <div className="flex items-center justify-between px-6 py-4 gap-4">
        {/* Left: Page Title / Greeting */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile hamburger */}
          <button
            id="navbar-mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-muted hover:text-text-primary transition-colors"
          >
            {mobileMenuOpen ? <RiCloseLine className="text-2xl" /> : <RiMenuLine className="text-2xl" />}
          </button>

          <div className="min-w-0">
            <h1 className="font-heading font-bold text-lg text-text-primary truncate">{pageTitle}</h1>
            <p className="text-xs text-muted hidden sm:block">
              {greeting()}, <span className="text-primary font-medium">{mockUser.name.split(' ')[0]}</span>!
            </p>
          </div>
        </div>

        {/* Center: Search */}
        <motion.div
          animate={{ width: searchFocused ? 320 : 220 }}
          transition={{ duration: 0.3 }}
          className="hidden md:flex items-center gap-2 bg-surface-dark border border-surface-lighter rounded-xl 
            px-3 py-2 group transition-all duration-300 focus-within:border-primary/50"
        >
          <RiSearchLine className="text-muted group-focus-within:text-primary transition-colors flex-shrink-0" />
          <input
            id="navbar-search"
            type="text"
            placeholder="Search anything..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="bg-transparent text-sm text-text-primary placeholder-muted outline-none w-full"
          />
        </motion.div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Streak */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-surface-dark rounded-xl border border-surface-lighter">
            <RiFireLine className="text-orange-400 text-base" />
            <span className="text-sm font-semibold text-text-primary">{mockUser.streak}</span>
            <span className="text-xs text-muted">day streak</span>
          </div>

          {/* Notifications */}
          <Link to="/notifications" id="navbar-notifications-btn">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-9 h-9 rounded-xl bg-surface-dark border border-surface-lighter 
                text-muted hover:text-text-primary hover:border-primary/40 transition-all flex items-center justify-center"
            >
              <RiBellLine className="text-lg" />
              {unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full text-white text-[10px] 
                    font-bold flex items-center justify-center"
                >
                  {unreadCount}
                </motion.span>
              )}
            </motion.button>
          </Link>

          {/* Avatar */}
          <Link to="/profile" id="navbar-profile-btn">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center 
                text-white font-semibold text-sm cursor-pointer shadow-glow-primary"
            >
              {mockUser.name.charAt(0)}
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
