import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiBellLine, RiCheckDoubleLine, RiDeleteBinLine, RiAlarmLine,
  RiTrophyLine, RiRefreshLine, RiInformationLine, RiErrorWarningLine,
} from 'react-icons/ri';
import { mockNotifications } from '../data/mockData';

const typeConfig = {
  deadline: { icon: RiAlarmLine, color: '#FF6584', bg: 'rgba(255,101,132,0.1)' },
  achievement: { icon: RiTrophyLine, color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
  reminder: { icon: RiBellLine, color: '#6C63FF', bg: 'rgba(108,99,255,0.1)' },
  goal: { icon: RiInformationLine, color: '#43D9AD', bg: 'rgba(67,217,173,0.1)' },
};

export default function Notifications() {
  const [notifs, setNotifs] = useState(mockNotifications);
  const [filter, setFilter] = useState('all');

  const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  const deleteNotif = (id) => setNotifs(prev => prev.filter(n => n.id !== id));
  const toggleRead = (id) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));

  const filtered = notifs.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'urgent') return n.urgent;
    return true;
  });

  const unreadCount = notifs.filter(n => !n.read).length;

  return (
    <div className="py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-black text-text-primary flex items-center gap-3">
            Notifications
            {unreadCount > 0 && (
              <span className="text-sm font-bold px-2.5 py-0.5 rounded-full bg-secondary/20 text-secondary">{unreadCount} new</span>
            )}
          </h2>
          <p className="text-muted text-sm mt-0.5">Stay on top of your academic schedule</p>
        </div>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={markAllRead} className="btn-outline flex items-center gap-2">
          <RiCheckDoubleLine /> Mark all read
        </motion.button>
      </div>

      {/* Filter tabs */}
      <div className="flex rounded-xl bg-surface-dark border border-surface-lighter p-1 max-w-xs">
        {['all', 'unread', 'urgent'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold capitalize transition-all duration-200
              ${filter === f ? 'bg-primary text-white' : 'text-muted hover:text-text-primary'}`}>
            {f}
          </button>
        ))}
      </div>

      {/* Notifications list */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="glass-card p-16 text-center">
              <RiBellLine className="text-5xl text-muted/30 mx-auto mb-3" />
              <p className="text-text-secondary font-medium">No notifications</p>
            </motion.div>
          ) : filtered.map((n, i) => {
            const tc = typeConfig[n.type] || typeConfig.reminder;
            const TypeIcon = tc.icon;
            return (
              <motion.div key={n.id}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`glass-card p-4 group flex items-start gap-4 cursor-pointer
                  ${!n.read ? 'border-primary/20' : ''} ${n.urgent ? 'ring-1 ring-secondary/20' : ''}`}
                onClick={() => toggleRead(n.id)}
              >
                {/* Icon */}
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: tc.bg }}>
                  <TypeIcon className="text-lg" style={{ color: tc.color }} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className={`text-sm font-semibold ${!n.read ? 'text-text-primary' : 'text-text-secondary'}`}>
                        {n.title}
                      </p>
                      <p className="text-xs text-muted mt-0.5 leading-relaxed">{n.message}</p>
                    </div>
                    {!n.read && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5" />}
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-muted">{n.time}</span>
                    {n.urgent && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary/10 text-secondary font-medium flex items-center gap-1">
                        <RiErrorWarningLine className="text-xs" /> Urgent
                      </span>
                    )}
                  </div>
                </div>

                {/* Delete */}
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                  onClick={e => { e.stopPropagation(); deleteNotif(n.id); }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-xl 
                    bg-surface-dark text-muted hover:text-secondary flex items-center justify-center flex-shrink-0">
                  <RiDeleteBinLine className="text-sm" />
                </motion.button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
