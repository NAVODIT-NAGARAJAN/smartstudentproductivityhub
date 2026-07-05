import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiDashboardLine,
  RiFileList3Line,
  RiCalendarLine,
  RiStickyNoteLine,
  RiTimerLine,
  RiBarChartLine,
  RiTrophyLine,
  RiBellLine,
  RiUserLine,
  RiSettings4Line,
  RiBookOpenLine,
  RiMenuFoldLine,
  RiMenuUnfoldLine,
  RiGraduationCapFill,
} from 'react-icons/ri';
import { mockUser, mockNotifications } from '../../data/mockData';

const navItems = [
  { path: '/dashboard', icon: RiDashboardLine, label: 'Dashboard' },
  { path: '/assignments', icon: RiFileList3Line, label: 'Assignments' },
  { path: '/study-planner', icon: RiBookOpenLine, label: 'Study Planner' },
  { path: '/calendar', icon: RiCalendarLine, label: 'Calendar' },
  { path: '/notes', icon: RiStickyNoteLine, label: 'Notes' },
  { path: '/pomodoro', icon: RiTimerLine, label: 'Pomodoro' },
  { path: '/analytics', icon: RiBarChartLine, label: 'Analytics' },
  { path: '/goals', icon: RiTrophyLine, label: 'Goals' },
];

const bottomNavItems = [
  { path: '/notifications', icon: RiBellLine, label: 'Notifications' },
  { path: '/profile', icon: RiUserLine, label: 'Profile' },
  { path: '/settings', icon: RiSettings4Line, label: 'Settings' },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const location = useLocation();
  const unreadCount = mockNotifications.filter(n => !n.read).length;

  const isActive = (path) => location.pathname === path;

  const NavItem = ({ item, showBadge = false }) => (
    <Link to={item.path} id={`sidebar-nav-${item.label.toLowerCase().replace(/\s/g, '-')}`}>
      <motion.div
        whileHover={{ x: collapsed ? 0 : 4 }}
        whileTap={{ scale: 0.96 }}
        className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 group
          ${isActive(item.path)
            ? 'bg-primary/20 text-primary shadow-glow-primary border border-primary/20'
            : 'text-muted hover:text-text-primary hover:bg-surface-light'
          }`}
      >
        {/* Active indicator */}
        {isActive(item.path) && (
          <motion.div
            layoutId="activeIndicator"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-r-full -ml-3"
          />
        )}

        <item.icon className={`text-xl flex-shrink-0 ${isActive(item.path) ? 'text-primary' : ''}`} />

        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="text-sm font-medium whitespace-nowrap overflow-hidden"
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Badge */}
        {showBadge && unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`${collapsed ? 'absolute -top-1 -right-1' : 'ml-auto'} 
              bg-secondary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold`}
          >
            {unreadCount}
          </motion.span>
        )}

        {/* Tooltip when collapsed */}
        {collapsed && (
          <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-surface-light text-text-primary text-xs font-medium 
            rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap
            border border-surface-lighter shadow-card z-50">
            {item.label}
          </div>
        )}
      </motion.div>
    </Link>
  );

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="fixed left-0 top-0 h-full z-40 flex flex-col glass border-r border-white/5 overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/5 flex-shrink-0">
        <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0 shadow-glow-primary">
          <RiGraduationCapFill className="text-white text-xl" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="overflow-hidden"
            >
              <p className="font-heading font-bold text-sm text-text-primary leading-tight">Smart Student</p>
              <p className="text-xs text-muted leading-tight">Productivity Hub</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {navItems.map(item => (
          <NavItem key={item.path} item={item} />
        ))}
      </nav>

      {/* Divider */}
      <div className="mx-4 border-t border-white/5" />

      {/* Bottom Navigation */}
      <div className="py-4 px-2 space-y-1">
        {bottomNavItems.map(item => (
          <NavItem
            key={item.path}
            item={item}
            showBadge={item.path === '/notifications'}
          />
        ))}
      </div>

      {/* User Avatar */}
      <div className="p-3 border-t border-white/5 flex-shrink-0">
        <div className={`flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-surface-light transition-colors cursor-pointer`}>
          <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 text-white font-semibold text-sm">
            {mockUser.name.charAt(0)}
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="overflow-hidden min-w-0"
              >
                <p className="text-sm font-medium text-text-primary truncate">{mockUser.name}</p>
                <p className="text-xs text-muted truncate">{mockUser.course}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        id="sidebar-collapse-toggle"
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-surface-lighter border border-surface-lighter 
          text-muted hover:text-text-primary flex items-center justify-center transition-colors z-50 shadow-card"
      >
        {collapsed ? <RiMenuUnfoldLine className="text-xs" /> : <RiMenuFoldLine className="text-xs" />}
      </button>
    </motion.aside>
  );
}
