import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiAddLine, RiSearchLine, RiFilterLine, RiCheckLine, RiDeleteBinLine,
  RiEditLine, RiCalendarLine, RiFlag2Line, RiTimeLine, RiCloseLine,
  RiCheckDoubleLine, RiFileList3Line,
} from 'react-icons/ri';
import { mockAssignments } from '../data/mockData';

// ─── Priority config ──────────────────────────────────────────────────────────
const priorityConfig = {
  urgent: { color: '#FF6584', bg: 'rgba(255,101,132,0.1)', border: 'rgba(255,101,132,0.25)', label: 'Urgent' },
  high:   { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.25)',  label: 'High' },
  medium: { color: '#6C63FF', bg: 'rgba(108,99,255,0.1)', border: 'rgba(108,99,255,0.25)', label: 'Medium' },
  low:    { color: '#43D9AD', bg: 'rgba(67,217,173,0.1)', border: 'rgba(67,217,173,0.25)', label: 'Low' },
};

const statusConfig = {
  completed:    { color: '#43D9AD', label: 'Completed', icon: RiCheckDoubleLine },
  'in-progress':{ color: '#6C63FF', label: 'In Progress', icon: RiTimeLine },
  'not-started':{ color: '#94A3B8', label: 'Not Started', icon: RiFileList3Line },
};

// ─── Add/Edit Modal ───────────────────────────────────────────────────────────
const Modal = ({ open, onClose, onSave, editData }) => {
  const [form, setForm] = useState(editData || {
    title: '', subject: '', dueDate: '', priority: 'medium', status: 'not-started', progress: 0,
  });

  const handleSave = () => {
    if (!form.title.trim() || !form.subject.trim() || !form.dueDate) return;
    onSave(form);
    onClose();
  };

  const field = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="glass-card w-full max-w-md p-6 relative" onClick={e => e.stopPropagation()}>
              <button onClick={onClose} className="absolute top-4 right-4 text-muted hover:text-text-primary transition-colors">
                <RiCloseLine className="text-xl" />
              </button>
              <h3 className="font-heading text-xl font-bold text-text-primary mb-5">
                {editData ? 'Edit Assignment' : 'New Assignment'}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Title *</label>
                  <input value={form.title} onChange={field('title')} placeholder="Assignment title..."
                    className="input-field" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Subject *</label>
                    <input value={form.subject} onChange={field('subject')} placeholder="CS301"
                      className="input-field" />
                  </div>
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Due Date *</label>
                    <input type="date" value={form.dueDate} onChange={field('dueDate')}
                      className="input-field" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Priority</label>
                    <select value={form.priority} onChange={field('priority')} className="input-field">
                      {Object.entries(priorityConfig).map(([k, v]) => (
                        <option key={k} value={k}>{v.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Status</label>
                    <select value={form.status} onChange={field('status')} className="input-field">
                      {Object.entries(statusConfig).map(([k, v]) => (
                        <option key={k} value={k}>{v.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">
                    Progress: {form.progress}%
                  </label>
                  <input type="range" min="0" max="100" value={form.progress}
                    onChange={field('progress')}
                    className="w-full accent-primary" />
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={onClose} className="btn-outline flex-1">Cancel</button>
                  <button onClick={handleSave} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    <RiCheckLine /> {editData ? 'Save Changes' : 'Add Assignment'}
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

// ─── Assignment Card ──────────────────────────────────────────────────────────
const AssignmentCard = ({ assignment, onEdit, onDelete, onToggle, index }) => {
  const pc = priorityConfig[assignment.priority];
  const sc = statusConfig[assignment.status];
  const StatusIcon = sc.icon;

  const daysLeft = Math.ceil((new Date(assignment.dueDate) - new Date()) / (1000 * 60 * 60 * 24));
  const isOverdue = daysLeft < 0;
  const isDueSoon = daysLeft >= 0 && daysLeft <= 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05 }}
      layout
      whileHover={{ y: -2 }}
      className="glass-card p-5 group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ color: pc.color, background: pc.bg, border: `1px solid ${pc.border}` }}>
              {pc.label}
            </span>
            <span className="text-xs text-muted">{assignment.subject}</span>
          </div>
          <h3 className="font-heading font-semibold text-text-primary text-base leading-tight">
            {assignment.title}
          </h3>
        </div>
        {/* Actions (visible on hover) */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(assignment)}
            className="w-7 h-7 rounded-lg bg-surface-lighter text-muted hover:text-primary transition-colors flex items-center justify-center">
            <RiEditLine className="text-sm" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(assignment.id)}
            className="w-7 h-7 rounded-lg bg-surface-lighter text-muted hover:text-secondary transition-colors flex items-center justify-center">
            <RiDeleteBinLine className="text-sm" />
          </motion.button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-muted">Progress</span>
          <span className="font-medium" style={{ color: sc.color }}>{assignment.progress}%</span>
        </div>
        <div className="h-2 rounded-full bg-surface-lighter overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${assignment.progress}%` }}
            transition={{ duration: 1, delay: index * 0.05 + 0.3 }}
            className="h-full rounded-full transition-all"
            style={{ background: sc.color }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <RiCalendarLine className={`text-sm ${isOverdue ? 'text-secondary' : isDueSoon ? 'text-yellow-400' : 'text-muted'}`} />
          <span className={`text-xs font-medium ${isOverdue ? 'text-secondary' : isDueSoon ? 'text-yellow-400' : 'text-muted'}`}>
            {isOverdue ? `${Math.abs(daysLeft)}d overdue` : daysLeft === 0 ? 'Due today!' : `${daysLeft}d left`}
          </span>
        </div>

        {/* Status badge */}
        <button onClick={() => onToggle(assignment.id)}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all hover:scale-105"
          style={{ color: sc.color, background: `${sc.color}15`, border: `1px solid ${sc.color}25` }}>
          <StatusIcon className="text-xs" />
          {sc.label}
        </button>
      </div>
    </motion.div>
  );
};

// ─── Main component ───────────────────────────────────────────────────────────
export default function AssignmentTracker() {
  const [assignments, setAssignments] = useState(mockAssignments);
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [modalOpen, setModalOpen] = useState(false);
  const [editAssignment, setEditAssignment] = useState(null);

  // Stats
  const total = assignments.length;
  const completed = assignments.filter(a => a.status === 'completed').length;
  const inProgress = assignments.filter(a => a.status === 'in-progress').length;
  const notStarted = assignments.filter(a => a.status === 'not-started').length;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;

  // Filter + search
  const filtered = assignments.filter(a => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.subject.toLowerCase().includes(search.toLowerCase());
    const matchPriority = filterPriority === 'all' || a.priority === filterPriority;
    const matchStatus = filterStatus === 'all' || a.status === filterStatus;
    return matchSearch && matchPriority && matchStatus;
  });

  const handleSave = (form) => {
    if (editAssignment) {
      setAssignments(prev => prev.map(a => a.id === editAssignment.id ? { ...a, ...form } : a));
    } else {
      setAssignments(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setEditAssignment(null);
  };

  const handleEdit = (a) => { setEditAssignment(a); setModalOpen(true); };
  const handleDelete = (id) => setAssignments(prev => prev.filter(a => a.id !== id));
  const handleToggle = (id) => {
    const order = ['not-started', 'in-progress', 'completed'];
    setAssignments(prev => prev.map(a => {
      if (a.id !== id) return a;
      const nextStatus = order[(order.indexOf(a.status) + 1) % order.length];
      return { ...a, status: nextStatus, progress: nextStatus === 'completed' ? 100 : a.progress };
    }));
  };

  return (
    <div className="py-6 space-y-6">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-black text-text-primary">Assignment Tracker</h2>
          <p className="text-muted text-sm mt-0.5">Manage and track all your assignments</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={() => { setEditAssignment(null); setModalOpen(true); }}
          id="assignment-add-btn"
          className="btn-primary flex items-center gap-2"
        >
          <RiAddLine className="text-lg" /> New Assignment
        </motion.button>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: total, color: '#6C63FF' },
          { label: 'Completed', value: completed, color: '#43D9AD' },
          { label: 'In Progress', value: inProgress, color: '#F59E0B' },
          { label: 'Not Started', value: notStarted, color: '#94A3B8' },
        ].map(({ label, value, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-4 text-center"
          >
            <div className="font-heading text-3xl font-black mb-1" style={{ color }}>{value}</div>
            <div className="text-xs text-muted">{label}</div>
          </motion.div>
        ))}
      </div>

      {/* Overall progress bar */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        className="glass-card p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-primary">Overall Completion</span>
          <span className="text-sm font-bold text-accent">{completionRate}%</span>
        </div>
        <div className="h-3 rounded-full bg-surface-lighter overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completionRate}%` }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-primary"
          />
        </div>
      </motion.div>

      {/* ── Filters ── */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-lg" />
          <input
            id="assignment-search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search assignments or subjects..."
            className="input-field pl-10"
          />
        </div>

        {/* Priority filter */}
        <select id="assignment-filter-priority" value={filterPriority} onChange={e => setFilterPriority(e.target.value)}
          className="input-field w-auto min-w-[140px]">
          <option value="all">All Priorities</option>
          {Object.entries(priorityConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>

        {/* Status filter */}
        <select id="assignment-filter-status" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="input-field w-auto min-w-[140px]">
          <option value="all">All Statuses</option>
          {Object.entries(statusConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>

      {/* ── Assignment Grid ── */}
      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="glass-card p-16 text-center">
            <RiFileList3Line className="text-5xl text-muted/30 mx-auto mb-3" />
            <p className="text-text-secondary font-medium mb-1">No assignments found</p>
            <p className="text-muted text-sm">Try adjusting your filters or add a new assignment</p>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
            layout
          >
            {filtered.map((a, i) => (
              <AssignmentCard
                key={a.id}
                assignment={a}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggle={handleToggle}
                index={i}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditAssignment(null); }}
        onSave={handleSave}
        editData={editAssignment}
      />
    </div>
  );
}
