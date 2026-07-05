import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiPlayLine, RiPauseLine, RiStopLine, RiRefreshLine,
  RiSettingsLine, RiCheckLine, RiFireLine, RiTimerLine,
  RiCupLine, RiBrainLine,
} from 'react-icons/ri';
import { mockAnalytics } from '../data/mockData';

const MODES = {
  work:       { label: 'Focus', duration: 25 * 60, color: '#6C63FF', bg: 'rgba(108,99,255,0.1)', icon: RiBrainLine, tip: 'Stay focused. Avoid distractions.' },
  shortBreak: { label: 'Short Break', duration: 5 * 60, color: '#43D9AD', bg: 'rgba(67,217,173,0.1)', icon: RiCupLine, tip: 'Take a breather, stretch a bit.' },
  longBreak:  { label: 'Long Break', duration: 15 * 60, color: '#FF6584', bg: 'rgba(255,101,132,0.1)', icon: RiCupLine, tip: 'Great work! Take a proper break.' },
};

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export default function PomodoroTimer() {
  const [mode, setMode] = useState('work');
  const [timeLeft, setTimeLeft] = useState(MODES.work.duration);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(mockAnalytics.pomodoroStats.todayCompleted);
  const [totalSessions, setTotalSessions] = useState(mockAnalytics.pomodoroStats.weekCompleted);
  const [customWork, setCustomWork] = useState(25);
  const [showSettings, setShowSettings] = useState(false);
  const intervalRef = useRef(null);

  const currentMode = MODES[mode];
  const totalDuration = mode === 'work' ? customWork * 60 : currentMode.duration;
  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;
  const circumference = 2 * Math.PI * 88; // radius=88

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            if (mode === 'work') { setSessions(s => s + 1); setTotalSessions(s => s + 1); }
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, mode]);

  const switchMode = (m) => {
    setMode(m);
    setRunning(false);
    setTimeLeft(m === 'work' ? customWork * 60 : MODES[m].duration);
  };

  const handleReset = () => {
    setRunning(false);
    setTimeLeft(mode === 'work' ? customWork * 60 : currentMode.duration);
  };

  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const ModeIcon = currentMode.icon;

  return (
    <div className="py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading text-2xl font-black text-text-primary">Pomodoro Timer</h2>
          <p className="text-muted text-sm mt-0.5">Focus with the Pomodoro technique</p>
        </div>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => setShowSettings(v => !v)}
          className="w-10 h-10 rounded-xl bg-surface-dark border border-surface-lighter text-muted hover:text-text-primary flex items-center justify-center transition-colors">
          <RiSettingsLine className="text-lg" />
        </motion.button>
      </div>

      {/* Settings panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="glass-card p-5 flex items-center gap-6 flex-wrap">
              <div>
                <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">Focus (mins)</label>
                <input type="number" value={customWork} min="1" max="60"
                  onChange={e => { setCustomWork(Number(e.target.value)); if (mode === 'work' && !running) setTimeLeft(Number(e.target.value) * 60); }}
                  className="input-field w-24" />
              </div>
              <p className="text-xs text-muted">Short break: 5 min · Long break: 15 min</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mode tabs */}
      <div className="flex rounded-xl bg-surface-dark border border-surface-lighter p-1 max-w-sm mx-auto">
        {Object.entries(MODES).map(([k, v]) => (
          <motion.button key={k} onClick={() => switchMode(k)}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-200
              ${mode === k ? 'text-white shadow-lg' : 'text-muted hover:text-text-primary'}`}
            style={mode === k ? { background: v.color } : {}}>
            {v.label}
          </motion.button>
        ))}
      </div>

      {/* Timer ring */}
      <div className="flex flex-col items-center">
        <motion.div
          animate={{ scale: running ? [1, 1.02, 1] : 1 }}
          transition={{ duration: 2, repeat: running ? Infinity : 0 }}
          className="relative w-64 h-64"
        >
          {/* SVG ring */}
          <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="88" fill="none" stroke="#1E293B" strokeWidth="12" />
            <motion.circle
              cx="100" cy="100" r="88" fill="none"
              stroke={currentMode.color} strokeWidth="12" strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.5 }}
            />
          </svg>
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <ModeIcon className="text-2xl mb-2" style={{ color: currentMode.color }} />
            <span className="font-heading text-5xl font-black text-text-primary tabular-nums">{fmt(timeLeft)}</span>
            <span className="text-xs text-muted mt-1">{currentMode.label}</span>
          </div>

          {/* Glowing ring effect when running */}
          <AnimatePresence>
            {running && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full"
                style={{ boxShadow: `0 0 40px ${currentMode.color}40` }}
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Tip */}
        <motion.p key={mode} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-sm text-muted mt-4 text-center">{currentMode.tip}</motion.p>

        {/* Controls */}
        <div className="flex items-center gap-4 mt-8">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={handleReset}
            className="w-12 h-12 rounded-xl bg-surface-dark border border-surface-lighter text-muted hover:text-text-primary flex items-center justify-center transition-colors">
            <RiRefreshLine className="text-xl" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
            onClick={() => setRunning(r => !r)}
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg transition-all"
            style={{ background: running ? '#334155' : `linear-gradient(135deg, ${currentMode.color}, ${currentMode.color}cc)`,
              boxShadow: running ? 'none' : `0 0 30px ${currentMode.color}50` }}
          >
            {running ? <RiPauseLine /> : <RiPlayLine />}
          </motion.button>

          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => { setRunning(false); setTimeLeft(0); }}
            className="w-12 h-12 rounded-xl bg-surface-dark border border-surface-lighter text-muted hover:text-secondary flex items-center justify-center transition-colors">
            <RiStopLine className="text-xl" />
          </motion.button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
        {[
          { label: 'Today', value: sessions, icon: RiTimerLine, color: '#6C63FF' },
          { label: 'This Week', value: totalSessions, icon: RiFireLine, color: '#F59E0B' },
          { label: 'Total', value: mockAnalytics.pomodoroStats.totalCompleted + (sessions - mockAnalytics.pomodoroStats.todayCompleted), icon: RiCheckLine, color: '#43D9AD' },
          { label: 'Avg/Day', value: mockAnalytics.pomodoroStats.averagePerDay, icon: RiBrainLine, color: '#FF6584' },
        ].map(({ label, value, icon: Icon, color }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="glass-card p-4 text-center">
            <Icon className="text-2xl mx-auto mb-2" style={{ color }} />
            <div className="font-heading text-2xl font-black text-text-primary">{value}</div>
            <div className="text-xs text-muted">{label}</div>
          </motion.div>
        ))}
      </div>

      {/* Session history dots */}
      {sessions > 0 && (
        <div className="glass-card p-5 max-w-2xl mx-auto">
          <h3 className="font-heading font-bold text-text-primary text-sm mb-3">Today's Sessions</h3>
          <div className="flex gap-2 flex-wrap">
            {Array.from({ length: sessions }).map((_, i) => (
              <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: i * 0.05, type: 'spring' }}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white"
                style={{ background: `linear-gradient(135deg, #6C63FF, #43D9AD)` }}>
                {i + 1}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
