import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiAddLine, RiPlayLine, RiCheckLine, RiTimeLine, RiBookOpenLine,
  RiDeleteBinLine, RiEditLine, RiCloseLine, RiAlarmLine, RiCalendarLine,
} from 'react-icons/ri';
import { mockStudySessions } from '../data/mockData';

const subjects = ['Data Structures', 'Calculus', 'English Literature', 'Physics', 'Database Systems', 'Economics'];

const Modal = ({ open, onClose, onSave }) => {
  const [form, setForm] = useState({ subject: subjects[0], date: new Date().toISOString().split('T')[0], goal: 60 });
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="glass-card w-full max-w-md p-6 relative" onClick={e => e.stopPropagation()}>
              <button onClick={onClose} className="absolute top-4 right-4 text-muted hover:text-text-primary transition-colors">
                <RiCloseLine className="text-xl" />
              </button>
              <h3 className="font-heading text-xl font-bold text-text-primary mb-5">Schedule Study Session</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Subject</label>
                  <select value={form.subject} onChange={f('subject')} className="input-field">
                    {subjects.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Date</label>
                    <input type="date" value={form.date} onChange={f('date')} className="input-field" />
                  </div>
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Goal (mins)</label>
                    <input type="number" value={form.goal} onChange={f('goal')} min="15" max="480" className="input-field" />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={onClose} className="btn-outline flex-1">Cancel</button>
                  <button onClick={() => { onSave(form); onClose(); }} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    <RiCheckLine /> Add Session
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default function StudyPlanner() {
  const [sessions, setSessions] = useState(mockStudySessions);
  const [modalOpen, setModalOpen] = useState(false);

  const totalGoalMins = sessions.reduce((s, x) => s + Number(x.goal), 0);
  const totalStudiedMins = sessions.reduce((s, x) => s + Number(x.duration), 0);
  const completed = sessions.filter(s => s.completed).length;

  const toggleComplete = (id) => setSessions(prev => prev.map(s => s.id === id ? { ...s, completed: !s.completed } : s));
  const deleteSession = (id) => setSessions(prev => prev.filter(s => s.id !== id));
  const addSession = (form) => setSessions(prev => [...prev, { ...form, id: Date.now(), duration: 0, completed: false }]);

  const subjectColors = { 'Data Structures': '#6C63FF', Calculus: '#FF6584', 'English Literature': '#43D9AD', Physics: '#F59E0B', 'Database Systems': '#EC4899', Economics: '#14B8A6' };

  return (
    <div className="py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-black text-text-primary">Study Planner</h2>
          <p className="text-muted text-sm mt-0.5">Schedule and track your study sessions</p>
        </div>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={() => setModalOpen(true)} id="study-add-btn" className="btn-primary flex items-center gap-2">
          <RiAddLine className="text-lg" /> Schedule Session
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Sessions', value: sessions.length, color: '#6C63FF', icon: RiBookOpenLine },
          { label: 'Completed', value: completed, color: '#43D9AD', icon: RiCheckLine },
          { label: 'Hours Studied', value: `${(totalStudiedMins / 60).toFixed(1)}h`, color: '#FF6584', icon: RiTimeLine },
        ].map(({ label, value, color, icon: Icon }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}15` }}>
              <Icon className="text-xl" style={{ color }} />
            </div>
            <div>
              <div className="font-heading text-2xl font-black" style={{ color }}>{value}</div>
              <div className="text-xs text-muted">{label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Overall goal progress */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <RiAlarmLine className="text-primary text-lg" />
            <span className="font-medium text-text-primary text-sm">Weekly Study Goal</span>
          </div>
          <span className="text-sm font-bold text-primary">
            {(totalStudiedMins / 60).toFixed(1)}h / {(totalGoalMins / 60).toFixed(1)}h
          </span>
        </div>
        <div className="h-3 rounded-full bg-surface-lighter overflow-hidden">
          <motion.div initial={{ width: 0 }}
            animate={{ width: `${Math.min((totalStudiedMins / totalGoalMins) * 100, 100)}%` }}
            transition={{ duration: 1.2 }} className="h-full rounded-full bg-gradient-primary" />
        </div>
        <p className="text-xs text-muted mt-2">{Math.round((totalStudiedMins / totalGoalMins) * 100)}% of goal achieved</p>
      </motion.div>

      {/* Sessions list */}
      <div className="space-y-3">
        <h3 className="font-heading font-bold text-text-primary">Your Sessions</h3>
        <AnimatePresence>
          {sessions.map((session, i) => {
            const color = subjectColors[session.subject] || '#6C63FF';
            const pct = Math.min((session.duration / session.goal) * 100, 100);
            return (
              <motion.div key={session.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }} transition={{ delay: i * 0.05 }}
                className={`glass-card p-5 group ${session.completed ? 'opacity-60' : ''}`}>
                <div className="flex items-center gap-4">
                  {/* Color dot */}
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: color, boxShadow: `0 0 8px ${color}60` }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-text-primary text-sm">{session.subject}</span>
                      <span className="text-xs text-muted flex items-center gap-1">
                        <RiCalendarLine className="text-xs" />{session.date}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-surface-lighter overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: i * 0.05 + 0.2 }}
                        className="h-full rounded-full" style={{ background: color }} />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-muted">{session.duration}m studied</span>
                      <span className="text-xs font-medium" style={{ color }}>Goal: {session.goal}m</span>
                    </div>
                  </div>
                  {/* Actions */}
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <motion.button whileHover={{ scale: 1.1 }} onClick={() => toggleComplete(session.id)}
                      className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors
                        ${session.completed ? 'bg-accent/20 text-accent' : 'bg-surface-lighter text-muted hover:text-accent'}`}>
                      <RiCheckLine className="text-sm" />
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.1 }} onClick={() => deleteSession(session.id)}
                      className="w-8 h-8 rounded-xl bg-surface-lighter text-muted hover:text-secondary flex items-center justify-center transition-colors">
                      <RiDeleteBinLine className="text-sm" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} onSave={addSession} />
    </div>
  );
}
