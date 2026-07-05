import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiAddLine, RiTrophyLine, RiCheckLine, RiDeleteBinLine, RiEditLine,
  RiCloseLine, RiTargetLine, RiFireLine, RiCalendarLine, RiArrowUpLine,
} from 'react-icons/ri';
import { mockGoals } from '../data/mockData';

const categories = ['academic', 'habit', 'research', 'skill', 'personal'];
const categoryColors = {
  academic: '#6C63FF', habit: '#43D9AD', research: '#FF6584', skill: '#F59E0B', personal: '#EC4899',
};

const Modal = ({ open, onClose, onSave, editData }) => {
  const [form, setForm] = useState(editData || { title: '', category: 'academic', progress: 0, target: 100, deadline: '', status: 'not-started' });
  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const handleSave = () => {
    if (!form.title || !form.deadline) return;
    onSave(form);
    onClose();
  };
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="glass-card w-full max-w-md p-6 relative" onClick={e => e.stopPropagation()}>
              <button onClick={onClose} className="absolute top-4 right-4 text-muted hover:text-text-primary">
                <RiCloseLine className="text-xl" />
              </button>
              <h3 className="font-heading text-xl font-bold text-text-primary mb-5">{editData ? 'Edit Goal' : 'New Goal'}</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Goal Title *</label>
                  <input value={form.title} onChange={f('title')} placeholder="What do you want to achieve?" className="input-field" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Category</label>
                    <select value={form.category} onChange={f('category')} className="input-field">
                      {categories.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Deadline *</label>
                    <input type="date" value={form.deadline} onChange={f('deadline')} className="input-field" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Current Progress</label>
                    <input type="number" value={form.progress} onChange={f('progress')} min="0" className="input-field" />
                  </div>
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Target</label>
                    <input type="number" value={form.target} onChange={f('target')} min="1" className="input-field" />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={onClose} className="btn-outline flex-1">Cancel</button>
                  <button onClick={handleSave} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    <RiCheckLine /> {editData ? 'Save' : 'Add Goal'}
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

const GoalCard = ({ goal, onEdit, onDelete, onProgress, index }) => {
  const color = categoryColors[goal.category] || '#6C63FF';
  const pct = Math.min(Math.round((goal.progress / goal.target) * 100), 100);
  const daysLeft = Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24));
  const isCompleted = pct >= 100;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.06 }} layout whileHover={{ y: -3 }}
      className={`glass-card p-5 group relative overflow-hidden ${isCompleted ? 'ring-1 ring-accent/30' : ''}`}>
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />

      {isCompleted && (
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
          <RiCheckLine className="text-accent text-xs" />
        </div>
      )}

      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full capitalize mb-2 inline-block"
            style={{ color, background: `${color}15`, border: `1px solid ${color}25` }}>
            {goal.category}
          </span>
          <h3 className="font-heading font-semibold text-text-primary text-sm leading-snug">{goal.title}</h3>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <motion.button whileHover={{ scale: 1.1 }} onClick={() => onEdit(goal)}
            className="w-6 h-6 rounded-lg bg-surface-lighter text-muted hover:text-primary flex items-center justify-center">
            <RiEditLine className="text-xs" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.1 }} onClick={() => onDelete(goal.id)}
            className="w-6 h-6 rounded-lg bg-surface-lighter text-muted hover:text-secondary flex items-center justify-center">
            <RiDeleteBinLine className="text-xs" />
          </motion.button>
        </div>
      </div>

      {/* Circular progress */}
      <div className="flex items-center gap-4 mb-4">
        <div className="relative w-16 h-16 flex-shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="26" fill="none" stroke="#1E293B" strokeWidth="6" />
            <motion.circle cx="32" cy="32" r="26" fill="none" stroke={color} strokeWidth="6"
              strokeLinecap="round" strokeDasharray={2 * Math.PI * 26}
              initial={{ strokeDashoffset: 2 * Math.PI * 26 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 26 * (1 - pct / 100) }}
              transition={{ duration: 1, delay: index * 0.1 }} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-black" style={{ color }}>{pct}%</span>
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-text-primary">{goal.progress} / {goal.target}</p>
          <p className="text-xs text-muted flex items-center gap-1 mt-0.5">
            <RiCalendarLine className="text-xs" />
            {daysLeft > 0 ? `${daysLeft}d left` : daysLeft === 0 ? 'Due today!' : `${Math.abs(daysLeft)}d overdue`}
          </p>
        </div>
      </div>

      {/* +Progress button */}
      {!isCompleted && (
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          onClick={() => onProgress(goal.id)}
          className="w-full py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
          style={{ color, background: `${color}10`, border: `1px solid ${color}20` }}>
          <RiArrowUpLine /> Update Progress
        </motion.button>
      )}
    </motion.div>
  );
};

export default function GoalTracker() {
  const [goals, setGoals] = useState(mockGoals);
  const [modalOpen, setModalOpen] = useState(false);
  const [editGoal, setEditGoal] = useState(null);
  const [filterCat, setFilterCat] = useState('all');

  const total = goals.length;
  const completed = goals.filter(g => Math.round((g.progress / g.target) * 100) >= 100).length;
  const inProgress = goals.filter(g => g.status === 'in-progress').length;

  const filtered = goals.filter(g => filterCat === 'all' || g.category === filterCat);

  const handleSave = (form) => {
    if (editGoal) setGoals(prev => prev.map(g => g.id === editGoal.id ? { ...g, ...form } : g));
    else setGoals(prev => [...prev, { ...form, id: Date.now(), status: 'in-progress' }]);
    setEditGoal(null);
  };
  const handleEdit = (g) => { setEditGoal(g); setModalOpen(true); };
  const handleDelete = (id) => setGoals(prev => prev.filter(g => g.id !== id));
  const handleProgress = (id) => {
    setGoals(prev => prev.map(g => {
      if (g.id !== id) return g;
      const newProgress = Math.min(Number(g.progress) + Math.ceil(Number(g.target) / 10), Number(g.target));
      return { ...g, progress: newProgress, status: newProgress >= g.target ? 'completed' : 'in-progress' };
    }));
  };

  return (
    <div className="py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-black text-text-primary">Goal Tracker</h2>
          <p className="text-muted text-sm mt-0.5">Set, track, and achieve your academic goals</p>
        </div>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={() => { setEditGoal(null); setModalOpen(true); }} className="btn-primary flex items-center gap-2">
          <RiAddLine className="text-lg" /> New Goal
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Goals', value: total, color: '#6C63FF', icon: RiTargetLine },
          { label: 'In Progress', value: inProgress, color: '#F59E0B', icon: RiFireLine },
          { label: 'Completed', value: completed, color: '#43D9AD', icon: RiTrophyLine },
        ].map(({ label, value, color, icon: Icon }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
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

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap">
        {['all', ...categories].map(cat => (
          <motion.button key={cat} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={() => setFilterCat(cat)}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all
              ${filterCat === cat ? 'bg-primary text-white' : 'bg-surface-dark border border-surface-lighter text-muted hover:text-text-primary'}`}>
            {cat === 'all' ? 'All' : cat}
          </motion.button>
        ))}
      </div>

      {/* Goals grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence>
          {filtered.map((g, i) => (
            <GoalCard key={g.id} goal={g} onEdit={handleEdit} onDelete={handleDelete} onProgress={handleProgress} index={i} />
          ))}
        </AnimatePresence>
      </div>

      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setEditGoal(null); }}
        onSave={handleSave} editData={editGoal} />
    </div>
  );
}
