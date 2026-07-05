import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiPaletteLine, RiBellLine, RiUserLine, RiShieldLine, RiTimeLine,
  RiMoonLine, RiSunLine, RiCheckLine, RiGlobalLine, RiNotification3Line,
  RiSave3Line, RiRefreshLine,
} from 'react-icons/ri';

const Section = ({ title, icon: Icon, children, delay }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
    className="glass-card p-6">
    <h3 className="font-heading font-bold text-text-primary flex items-center gap-2 mb-5">
      <Icon className="text-primary text-lg" /> {title}
    </h3>
    {children}
  </motion.div>
);

const Toggle = ({ label, desc, checked, onChange }) => (
  <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
    <div>
      <p className="text-sm font-medium text-text-primary">{label}</p>
      {desc && <p className="text-xs text-muted mt-0.5">{desc}</p>}
    </div>
    <motion.button
      onClick={() => onChange(!checked)}
      className={`w-11 h-6 rounded-full relative transition-colors duration-300 flex-shrink-0
        ${checked ? 'bg-primary' : 'bg-surface-lighter'}`}
    >
      <motion.div animate={{ x: checked ? 22 : 2 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="w-5 h-5 rounded-full bg-white shadow-md absolute top-0.5" />
    </motion.button>
  </div>
);

const SelectField = ({ label, value, onChange, options }) => (
  <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
    <label className="text-sm font-medium text-text-primary">{label}</label>
    <select value={value} onChange={e => onChange(e.target.value)}
      className="bg-surface-dark border border-surface-lighter rounded-xl px-3 py-1.5 text-sm text-text-primary outline-none focus:border-primary">
      {options.map(o => <option key={o.value || o} value={o.value || o}>{o.label || o}</option>)}
    </select>
  </div>
);

export default function Settings() {
  const [settings, setSettings] = useState({
    theme: 'dark',
    accentColor: '#6C63FF',
    fontSize: 'medium',
    language: 'en',
    notifications: { deadlines: true, reminders: true, achievements: true, weeklyReport: false },
    pomodoro: { workDuration: 25, breakDuration: 5, longBreak: 15, autoStart: false, sound: true },
    privacy: { shareStats: false, publicProfile: false, analyticsTracking: true },
  });
  const [saved, setSaved] = useState(false);

  const set = (key, value) => setSettings(s => ({ ...s, [key]: value }));
  const setNested = (parent, key, value) => setSettings(s => ({ ...s, [parent]: { ...s[parent], [key]: value } }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const accentColors = ['#6C63FF', '#43D9AD', '#FF6584', '#F59E0B', '#EC4899', '#14B8A6', '#3B82F6'];

  return (
    <div className="py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading text-2xl font-black text-text-primary">Settings</h2>
          <p className="text-muted text-sm mt-0.5">Customize your productivity experience</p>
        </div>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={handleSave} className="btn-primary flex items-center gap-2">
          <AnimatePresence mode="wait">
            {saved ? (
              <motion.span key="saved" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }} className="flex items-center gap-2">
                <RiCheckLine className="text-accent" /> Saved!
              </motion.span>
            ) : (
              <motion.span key="save" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex items-center gap-2">
                <RiSave3Line /> Save Changes
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Appearance */}
      <Section title="Appearance" icon={RiPaletteLine} delay={0.1}>
        <div className="space-y-1">
          <div className="flex items-center justify-between py-3 border-b border-white/5">
            <div>
              <p className="text-sm font-medium text-text-primary">Theme</p>
              <p className="text-xs text-muted">Choose your preferred theme</p>
            </div>
            <div className="flex gap-2">
              {['dark', 'light', 'system'].map(t => (
                <button key={t} onClick={() => set('theme', t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all flex items-center gap-1.5
                    ${settings.theme === t ? 'bg-primary text-white' : 'bg-surface-dark text-muted hover:text-text-primary border border-surface-lighter'}`}>
                  {t === 'dark' ? <RiMoonLine /> : t === 'light' ? <RiSunLine /> : <RiGlobalLine />} {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-white/5">
            <p className="text-sm font-medium text-text-primary">Accent Color</p>
            <div className="flex gap-2">
              {accentColors.map(c => (
                <button key={c} onClick={() => set('accentColor', c)}
                  className="w-6 h-6 rounded-full transition-transform hover:scale-110 flex items-center justify-center"
                  style={{ background: c }}>
                  {settings.accentColor === c && <RiCheckLine className="text-white text-xs" />}
                </button>
              ))}
            </div>
          </div>

          <SelectField label="Font Size" value={settings.fontSize} onChange={v => set('fontSize', v)}
            options={['small', 'medium', 'large']} />
          <SelectField label="Language" value={settings.language} onChange={v => set('language', v)}
            options={[{ value: 'en', label: 'English' }, { value: 'hi', label: 'Hindi' }, { value: 'es', label: 'Spanish' }]} />
        </div>
      </Section>

      {/* Notifications */}
      <Section title="Notifications" icon={RiBellLine} delay={0.15}>
        <Toggle label="Deadline Alerts" desc="Get notified before assignment deadlines"
          checked={settings.notifications.deadlines} onChange={v => setNested('notifications', 'deadlines', v)} />
        <Toggle label="Study Reminders" desc="Reminders for scheduled study sessions"
          checked={settings.notifications.reminders} onChange={v => setNested('notifications', 'reminders', v)} />
        <Toggle label="Achievements" desc="Celebrate milestones and streaks"
          checked={settings.notifications.achievements} onChange={v => setNested('notifications', 'achievements', v)} />
        <Toggle label="Weekly Report" desc="Summary of your weekly productivity"
          checked={settings.notifications.weeklyReport} onChange={v => setNested('notifications', 'weeklyReport', v)} />
      </Section>

      {/* Pomodoro */}
      <Section title="Pomodoro Timer" icon={RiTimeLine} delay={0.2}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          {[
            { label: 'Work (mins)', key: 'workDuration', min: 1, max: 90 },
            { label: 'Short Break (mins)', key: 'breakDuration', min: 1, max: 30 },
            { label: 'Long Break (mins)', key: 'longBreak', min: 5, max: 60 },
          ].map(({ label, key, min, max }) => (
            <div key={key}>
              <label className="text-xs text-muted uppercase tracking-wider block mb-1.5">{label}</label>
              <input type="number" min={min} max={max} value={settings.pomodoro[key]}
                onChange={e => setNested('pomodoro', key, Number(e.target.value))}
                className="input-field" />
            </div>
          ))}
        </div>
        <Toggle label="Auto-start next session" checked={settings.pomodoro.autoStart}
          onChange={v => setNested('pomodoro', 'autoStart', v)} />
        <Toggle label="Sound notifications" checked={settings.pomodoro.sound}
          onChange={v => setNested('pomodoro', 'sound', v)} />
      </Section>

      {/* Privacy */}
      <Section title="Privacy & Data" icon={RiShieldLine} delay={0.25}>
        <Toggle label="Public Profile" desc="Allow others to see your profile"
          checked={settings.privacy.publicProfile} onChange={v => setNested('privacy', 'publicProfile', v)} />
        <Toggle label="Share Stats" desc="Share your progress publicly"
          checked={settings.privacy.shareStats} onChange={v => setNested('privacy', 'shareStats', v)} />
        <Toggle label="Analytics Tracking" desc="Help improve the app with usage data"
          checked={settings.privacy.analyticsTracking} onChange={v => setNested('privacy', 'analyticsTracking', v)} />

        <div className="pt-4 mt-2 border-t border-white/5">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 text-sm text-secondary hover:text-secondary/80 transition-colors">
            <RiRefreshLine /> Reset All Settings to Default
          </motion.button>
        </div>
      </Section>
    </div>
  );
}
