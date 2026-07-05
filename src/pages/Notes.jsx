import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiAddLine, RiSearchLine, RiStickyNoteLine, RiDeleteBinLine,
  RiEditLine, RiCloseLine, RiCheckLine, RiPushpinLine, RiPushpin2Line,
  RiHashtag, RiCalendarLine,
} from 'react-icons/ri';
import { mockNotes } from '../data/mockData';

const noteColors = ['#6C63FF', '#43D9AD', '#FF6584', '#F59E0B', '#EC4899', '#14B8A6'];

const Modal = ({ open, onClose, onSave, editData }) => {
  const [form, setForm] = useState(editData || { title: '', subject: '', content: '', tags: '', color: '#6C63FF' });
  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const handleSave = () => {
    if (!form.title || !form.content) return;
    onSave({ ...form, tags: form.tags ? form.tags.split(',').map(t => t.trim()) : [] });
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
            <div className="glass-card w-full max-w-lg p-6 relative" onClick={e => e.stopPropagation()}>
              <button onClick={onClose} className="absolute top-4 right-4 text-muted hover:text-text-primary">
                <RiCloseLine className="text-xl" />
              </button>
              <h3 className="font-heading text-xl font-bold text-text-primary mb-5">
                {editData ? 'Edit Note' : 'New Note'}
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Title *</label>
                    <input value={form.title} onChange={f('title')} placeholder="Note title..." className="input-field" />
                  </div>
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Subject</label>
                    <input value={form.subject} onChange={f('subject')} placeholder="CS301" className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Content *</label>
                  <textarea value={form.content} onChange={f('content')} placeholder="Write your notes..."
                    rows={5} className="input-field resize-none" />
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Tags (comma separated)</label>
                  <input value={typeof form.tags === 'string' ? form.tags : form.tags?.join(', ')}
                    onChange={f('tags')} placeholder="algorithms, cs, important" className="input-field" />
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider block mb-2">Color</label>
                  <div className="flex gap-2">
                    {noteColors.map(c => (
                      <button key={c} onClick={() => setForm(p => ({ ...p, color: c }))}
                        className="w-7 h-7 rounded-full transition-transform hover:scale-110 flex items-center justify-center"
                        style={{ background: c }}>
                        {form.color === c && <RiCheckLine className="text-white text-xs" />}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={onClose} className="btn-outline flex-1">Cancel</button>
                  <button onClick={handleSave} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    <RiCheckLine /> {editData ? 'Save Changes' : 'Add Note'}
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

const NoteCard = ({ note, onEdit, onDelete, onPin, index }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
    transition={{ delay: index * 0.05 }} layout whileHover={{ y: -4, scale: 1.01 }}
    className="relative rounded-2xl p-5 cursor-pointer group overflow-hidden"
    style={{ background: `${note.color}12`, border: `1px solid ${note.color}30` }}>
    {/* Top color accent */}
    <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: note.color }} />

    {/* Pin indicator */}
    {note.pinned && (
      <div className="absolute top-3 right-12 text-xs" style={{ color: note.color }}>
        <RiPushpin2Line className="text-sm" />
      </div>
    )}

    {/* Actions */}
    <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      <motion.button whileHover={{ scale: 1.1 }} onClick={() => onPin(note.id)}
        className="w-6 h-6 rounded-lg bg-surface-dark/80 text-muted hover:text-text-primary flex items-center justify-center">
        <RiPushpinLine className="text-xs" />
      </motion.button>
      <motion.button whileHover={{ scale: 1.1 }} onClick={() => onEdit(note)}
        className="w-6 h-6 rounded-lg bg-surface-dark/80 text-muted hover:text-primary flex items-center justify-center">
        <RiEditLine className="text-xs" />
      </motion.button>
      <motion.button whileHover={{ scale: 1.1 }} onClick={() => onDelete(note.id)}
        className="w-6 h-6 rounded-lg bg-surface-dark/80 text-muted hover:text-secondary flex items-center justify-center">
        <RiDeleteBinLine className="text-xs" />
      </motion.button>
    </div>

    <h3 className="font-heading font-bold text-text-primary mb-1 pr-16" style={{ fontSize: '0.95rem' }}>{note.title}</h3>
    <p className="text-xs font-medium mb-2" style={{ color: note.color }}>{note.subject}</p>
    <p className="text-muted text-xs leading-relaxed line-clamp-3">{note.content}</p>

    {/* Tags */}
    {note.tags?.length > 0 && (
      <div className="flex flex-wrap gap-1.5 mt-3">
        {note.tags.map(tag => (
          <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full font-medium"
            style={{ background: `${note.color}20`, color: note.color }}>
            #{tag}
          </span>
        ))}
      </div>
    )}

    <p className="text-xs text-muted mt-3 flex items-center gap-1">
      <RiCalendarLine className="text-xs" />{note.createdAt}
    </p>
  </motion.div>
);

export default function Notes() {
  const [notes, setNotes] = useState(mockNotes);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editNote, setEditNote] = useState(null);

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase()) ||
    n.subject.toLowerCase().includes(search.toLowerCase())
  );

  const pinned = filtered.filter(n => n.pinned);
  const others = filtered.filter(n => !n.pinned);

  const handleSave = (form) => {
    if (editNote) {
      setNotes(prev => prev.map(n => n.id === editNote.id ? { ...n, ...form } : n));
    } else {
      setNotes(prev => [{ ...form, id: Date.now(), createdAt: new Date().toISOString().split('T')[0], pinned: false }, ...prev]);
    }
    setEditNote(null);
  };

  const handleEdit = (n) => { setEditNote(n); setModalOpen(true); };
  const handleDelete = (id) => setNotes(prev => prev.filter(n => n.id !== id));
  const handlePin = (id) => setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n));

  return (
    <div className="py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-black text-text-primary">Notes</h2>
          <p className="text-muted text-sm mt-0.5">{notes.length} notes across your subjects</p>
        </div>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={() => { setEditNote(null); setModalOpen(true); }} className="btn-primary flex items-center gap-2">
          <RiAddLine className="text-lg" /> New Note
        </motion.button>
      </div>

      {/* Search */}
      <div className="relative">
        <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-lg" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search notes, subjects, tags..." className="input-field pl-10" />
      </div>

      {/* Pinned */}
      {pinned.length > 0 && (
        <div>
          <h3 className="font-heading font-bold text-text-primary mb-3 flex items-center gap-2 text-sm">
            <RiPushpin2Line className="text-primary" /> Pinned
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            <AnimatePresence>
              {pinned.map((n, i) => (
                <NoteCard key={n.id} note={n} onEdit={handleEdit} onDelete={handleDelete} onPin={handlePin} index={i} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Others */}
      {others.length > 0 && (
        <div>
          {pinned.length > 0 && <h3 className="font-heading font-bold text-text-primary mb-3 text-sm">Other Notes</h3>}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            <AnimatePresence>
              {others.map((n, i) => (
                <NoteCard key={n.id} note={n} onEdit={handleEdit} onDelete={handleDelete} onPin={handlePin} index={i} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="glass-card p-16 text-center">
          <RiStickyNoteLine className="text-5xl text-muted/30 mx-auto mb-3" />
          <p className="text-text-secondary font-medium">No notes found</p>
        </div>
      )}

      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setEditNote(null); }}
        onSave={handleSave} editData={editNote} />
    </div>
  );
}
