import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiArrowLeftSLine, RiArrowRightSLine, RiAddLine, RiCalendarLine,
  RiTimeLine, RiCloseLine, RiCheckLine, RiBookOpenLine, RiAlarmLine,
} from 'react-icons/ri';
import { mockCalendarEvents } from '../data/mockData';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const typeConfig = {
  class:    { color: '#6C63FF', bg: 'rgba(108,99,255,0.15)', label: 'Class' },
  deadline: { color: '#FF6584', bg: 'rgba(255,101,132,0.15)', label: 'Deadline' },
  study:    { color: '#43D9AD', bg: 'rgba(67,217,173,0.15)', label: 'Study' },
};

export default function CalendarPage() {
  const today = new Date();
  const [current, setCurrent] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [events, setEvents] = useState(mockCalendarEvents);
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', type: 'study', date: '', time: '09:00', duration: 60 });

  const year = current.getFullYear();
  const month = current.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonth = () => setCurrent(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrent(new Date(year, month + 1, 1));

  const getEventsForDay = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date === dateStr);
  };

  const addEvent = () => {
    if (!form.title || !form.date) return;
    setEvents(prev => [...prev, { ...form, id: Date.now(), color: typeConfig[form.type].color }]);
    setShowModal(false);
    setForm({ title: '', type: 'study', date: '', time: '09:00', duration: 60 });
  };

  const selectedEvents = selected ? getEventsForDay(selected) : [];

  return (
    <div className="py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-black text-text-primary">Calendar</h2>
          <p className="text-muted text-sm mt-0.5">Visualize your academic schedule</p>
        </div>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <RiAddLine className="text-lg" /> Add Event
        </motion.button>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 flex-wrap">
        {Object.entries(typeConfig).map(([k, v]) => (
          <div key={k} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: v.color }} />
            <span className="text-xs text-muted capitalize">{v.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5 lg:col-span-2">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading text-xl font-bold text-text-primary">
              {MONTHS[month]} {year}
            </h3>
            <div className="flex gap-2">
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                onClick={prevMonth} className="w-8 h-8 rounded-lg bg-surface-dark border border-surface-lighter 
                  text-muted hover:text-text-primary flex items-center justify-center transition-colors">
                <RiArrowLeftSLine className="text-lg" />
              </motion.button>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                onClick={nextMonth} className="w-8 h-8 rounded-lg bg-surface-dark border border-surface-lighter
                  text-muted hover:text-text-primary flex items-center justify-center transition-colors">
                <RiArrowRightSLine className="text-lg" />
              </motion.button>
            </div>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-2">
            {DAYS.map(d => (
              <div key={d} className="text-center text-xs font-semibold text-muted py-2">{d}</div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells */}
            {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
            {/* Day cells */}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const dayEvents = getEventsForDay(day);
              const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
              const isSelected = selected === day;
              return (
                <motion.div key={day} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  onClick={() => setSelected(isSelected ? null : day)}
                  className={`relative min-h-[52px] p-1.5 rounded-xl cursor-pointer transition-all duration-200 
                    ${isSelected ? 'bg-primary/20 border border-primary/40' : 
                      isToday ? 'bg-primary/10 border border-primary/25' : 
                      'hover:bg-surface-light border border-transparent'}`}
                >
                  <span className={`text-xs font-semibold block mb-1 ${isToday ? 'text-primary' : 'text-text-secondary'}`}>
                    {day}
                  </span>
                  {/* Event dots */}
                  <div className="space-y-0.5">
                    {dayEvents.slice(0, 2).map(ev => (
                      <div key={ev.id} className="h-1.5 rounded-full" style={{ background: ev.color }} />
                    ))}
                    {dayEvents.length > 2 && (
                      <span className="text-[9px] text-muted">+{dayEvents.length - 2}</span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Side panel */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-5">
          <h3 className="font-heading font-bold text-text-primary mb-4 flex items-center gap-2">
            <RiCalendarLine className="text-primary" />
            {selected ? `${MONTHS[month]} ${selected}` : 'Select a Day'}
          </h3>
          <AnimatePresence mode="wait">
            {!selected ? (
              <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-muted text-sm text-center py-8">
                Click on a day to see events
              </motion.p>
            ) : selectedEvents.length === 0 ? (
              <motion.div key="no-events" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8">
                <RiCalendarLine className="text-4xl text-muted/30 mx-auto mb-2" />
                <p className="text-muted text-sm">No events this day</p>
              </motion.div>
            ) : (
              <motion.div key="events" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                {selectedEvents.map(ev => {
                  const tc = typeConfig[ev.type];
                  return (
                    <div key={ev.id} className="p-3 rounded-xl" style={{ background: tc.bg, border: `1px solid ${tc.color}25` }}>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-text-primary">{ev.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs" style={{ color: tc.color }}>{tc.label}</span>
                            <span className="text-xs text-muted flex items-center gap-1">
                              <RiTimeLine className="text-xs" />{ev.time}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Upcoming events */}
          <div className="mt-6">
            <h4 className="font-heading text-sm font-bold text-text-primary mb-3">Upcoming Events</h4>
            <div className="space-y-2">
              {events.slice(0, 4).map(ev => {
                const tc = typeConfig[ev.type];
                return (
                  <div key={ev.id} className="flex items-center gap-2.5 py-2 border-b border-white/5 last:border-0">
                    <div className="w-1.5 h-8 rounded-full flex-shrink-0" style={{ background: tc.color }} />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-text-primary truncate">{ev.title}</p>
                      <p className="text-xs text-muted">{ev.date} · {ev.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Add Event Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="glass-card w-full max-w-md p-6 relative">
                <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-muted hover:text-text-primary">
                  <RiCloseLine className="text-xl" />
                </button>
                <h3 className="font-heading text-xl font-bold text-text-primary mb-5">Add Event</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Title</label>
                    <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                      placeholder="Event name" className="input-field" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Type</label>
                      <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="input-field">
                        {Object.entries(typeConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Date</label>
                      <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className="input-field" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Time</label>
                      <input type="time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Duration (mins)</label>
                      <input type="number" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))}
                        min="0" className="input-field" />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button onClick={() => setShowModal(false)} className="btn-outline flex-1">Cancel</button>
                    <button onClick={addEvent} className="btn-primary flex-1 flex items-center justify-center gap-2">
                      <RiCheckLine /> Add Event
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
