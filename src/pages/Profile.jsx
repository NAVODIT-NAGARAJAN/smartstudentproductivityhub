import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  RiUserLine, RiMailLine, RiBookOpenLine, RiGraduationCapFill, RiEditLine,
  RiFireLine, RiTrophyLine, RiCheckLine, RiTimeLine, RiStarFill,
  RiCalendarLine, RiBarChartLine, RiGithubLine, RiLinkedinBoxLine,
} from 'react-icons/ri';
import { mockUser, mockAssignments, mockGoals, mockAnalytics } from '../data/mockData';

const StatBadge = ({ icon: Icon, value, label, color }) => (
  <div className="text-center p-4 rounded-2xl" style={{ background: `${color}10`, border: `1px solid ${color}20` }}>
    <Icon className="text-2xl mx-auto mb-2" style={{ color }} />
    <div className="font-heading text-2xl font-black text-text-primary">{value}</div>
    <div className="text-xs text-muted">{label}</div>
  </div>
);

export default function Profile() {
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState('Passionate CS student focused on algorithms and AI. Love solving competitive programming problems and building cool projects.');
  const [editBio, setEditBio] = useState(bio);

  const completed = mockAssignments.filter(a => a.status === 'completed').length;
  const activeGoals = mockGoals.filter(g => g.status === 'in-progress').length;

  const achievements = [
    { title: '🔥 14 Day Streak', desc: 'Studied 14 days in a row' },
    { title: '✅ First Goal', desc: 'Completed your first goal' },
    { title: '📚 Note Master', desc: 'Created 5+ notes' },
    { title: '🍅 Pomodoro Pro', desc: '100+ sessions completed' },
    { title: '⚡ Fast Learner', desc: 'Completed 3 assignments early' },
  ];

  return (
    <div className="py-6 space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-black text-text-primary">Profile</h2>
        <p className="text-muted text-sm mt-0.5">Manage your academic profile</p>
      </div>

      {/* Profile hero */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 rounded-2xl bg-gradient-primary flex items-center justify-center text-4xl text-white font-black shadow-glow-primary">
              {mockUser.name.charAt(0)}
            </div>
            <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-xl bg-accent flex items-center justify-center">
              <RiCheckLine className="text-white text-sm" />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-heading text-2xl font-black text-text-primary">{mockUser.name}</h3>
                <div className="flex flex-wrap items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-sm text-muted">
                    <RiMailLine className="text-sm" />{mockUser.email}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted">
                    <RiGraduationCapFill className="text-sm text-primary" />{mockUser.course}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/20">
                    {mockUser.year}
                  </span>
                </div>
              </div>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => { setEditing(!editing); if (editing) setBio(editBio); }}
                className="btn-outline flex items-center gap-2 text-sm">
                <RiEditLine /> {editing ? 'Save' : 'Edit'}
              </motion.button>
            </div>

            {/* Bio */}
            {editing ? (
              <textarea value={editBio} onChange={e => setEditBio(e.target.value)} rows={3}
                className="input-field mt-4 resize-none text-sm" />
            ) : (
              <p className="text-text-secondary text-sm leading-relaxed mt-4">{bio}</p>
            )}

            {/* Social */}
            <div className="flex gap-3 mt-4">
              <a href="#" className="flex items-center gap-1.5 text-xs text-muted hover:text-text-primary transition-colors">
                <RiGithubLine className="text-base" /> GitHub
              </a>
              <a href="#" className="flex items-center gap-1.5 text-xs text-muted hover:text-text-primary transition-colors">
                <RiLinkedinBoxLine className="text-base text-[#0A66C2]" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatBadge icon={RiFireLine} value={mockUser.streak} label="Day Streak" color="#F59E0B" />
        <StatBadge icon={RiStarFill} value={mockUser.gpa} label="Current GPA" color="#6C63FF" />
        <StatBadge icon={RiTrophyLine} value={mockUser.totalPoints} label="Total Points" color="#43D9AD" />
        <StatBadge icon={RiCheckLine} value={completed} label="Completed" color="#FF6584" />
      </motion.div>

      {/* Academic info + Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Academic Info */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-5">
          <h3 className="font-heading font-bold text-text-primary mb-4 flex items-center gap-2">
            <RiBookOpenLine className="text-primary" /> Academic Info
          </h3>
          <div className="space-y-3">
            {[
              { label: 'University', value: 'Tech University Delhi', icon: RiGraduationCapFill },
              { label: 'Program', value: mockUser.course, icon: RiBookOpenLine },
              { label: 'Year', value: mockUser.year, icon: RiCalendarLine },
              { label: 'Joined', value: mockUser.joinedDate, icon: RiCalendarLine },
              { label: 'Active Goals', value: activeGoals, icon: RiTrophyLine },
              { label: 'Avg Study/Day', value: `${mockAnalytics.pomodoroStats.averagePerDay}h`, icon: RiTimeLine },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-2 text-muted text-sm">
                  <Icon className="text-sm" />
                  {label}
                </div>
                <span className="text-sm font-medium text-text-primary">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="glass-card p-5">
          <h3 className="font-heading font-bold text-text-primary mb-4 flex items-center gap-2">
            <RiTrophyLine className="text-yellow-400" /> Achievements
          </h3>
          <div className="space-y-3">
            {achievements.map((a, i) => (
              <motion.div key={a.title} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-surface-dark border border-surface-lighter hover:border-primary/20 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-lg flex-shrink-0">
                  {a.title.split(' ')[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">{a.title.split(' ').slice(1).join(' ')}</p>
                  <p className="text-xs text-muted">{a.desc}</p>
                </div>
                <RiCheckLine className="text-accent ml-auto flex-shrink-0" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
