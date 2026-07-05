import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import {
  RiFireLine, RiTrophyLine, RiCheckDoubleLine, RiTimerLine,
  RiArrowRightLine, RiArrowUpLine, RiArrowDownLine, RiCalendarLine,
  RiBookOpenLine, RiFileList3Line, RiSparklingLine, RiBellLine,
  RiBarChartLine, RiStickyNoteLine, RiStarLine,
} from 'react-icons/ri';
import { mockUser, mockAssignments, mockAnalytics, mockNotifications, mockGoals } from '../data/mockData';

// ─── Card wrapper ─────────────────────────────────────────────────────────────
const Card = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    className={`glass-card p-5 ${className}`}
  >
    {children}
  </motion.div>
);

// ─── Stat card ────────────────────────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, sub, color, trend, delay }) => (
  <Card delay={delay} className="flex items-start justify-between group">
    <div>
      <p className="text-xs text-muted font-medium uppercase tracking-wider mb-2">{label}</p>
      <p className="font-heading text-3xl font-black text-text-primary mb-1">{value}</p>
      {sub && <p className="text-xs text-muted">{sub}</p>}
    </div>
    <div className="flex flex-col items-end gap-2">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
        style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
        <Icon className="text-xl" style={{ color }} />
      </div>
      {trend !== undefined && (
        <div className={`flex items-center gap-1 text-xs font-medium ${trend >= 0 ? 'text-accent' : 'text-secondary'}`}>
          {trend >= 0 ? <RiArrowUpLine /> : <RiArrowDownLine />}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
  </Card>
);

// ─── Custom tooltip for chart ─────────────────────────────────────────────────
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass border border-white/10 rounded-xl px-3 py-2 text-xs shadow-card">
      <p className="text-muted mb-1">{label}</p>
      <p className="text-text-primary font-semibold">{payload[0].value} hrs</p>
    </div>
  );
};

// ─── Assignment row ───────────────────────────────────────────────────────────
const priorityColors = { urgent: '#FF6584', high: '#F59E0B', medium: '#6C63FF', low: '#43D9AD' };
const statusColors = { completed: '#43D9AD', 'in-progress': '#6C63FF', 'not-started': '#94A3B8' };

const AssignmentRow = ({ assignment, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.05 * index }}
    className="flex items-center gap-3 py-3 border-b border-white/5 last:border-0 group hover:bg-white/2 
      rounded-lg px-2 -mx-2 transition-colors cursor-default"
  >
    {/* Priority dot */}
    <div className="w-2 h-2 rounded-full flex-shrink-0"
      style={{ background: priorityColors[assignment.priority], boxShadow: `0 0 6px ${priorityColors[assignment.priority]}60` }} />

    {/* Content */}
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-text-primary truncate">{assignment.title}</p>
      <p className="text-xs text-muted">{assignment.subject} · Due {assignment.dueDate}</p>
    </div>

    {/* Progress bar */}
    <div className="w-16 flex-shrink-0">
      <div className="h-1.5 rounded-full bg-surface-lighter overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${assignment.progress}%` }}
          transition={{ duration: 0.8, delay: 0.2 + 0.05 * index }}
          className="h-full rounded-full"
          style={{ background: statusColors[assignment.status] }}
        />
      </div>
      <p className="text-xs text-muted mt-0.5 text-right">{assignment.progress}%</p>
    </div>
  </motion.div>
);

// ─── Quick action ─────────────────────────────────────────────────────────────
const QuickAction = ({ icon: Icon, label, to, color, delay }) => (
  <Link to={to}>
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.95 }}
      className="flex flex-col items-center gap-2 p-4 rounded-2xl cursor-pointer transition-all duration-200 group"
      style={{ background: `${color}10`, border: `1px solid ${color}20` }}
    >
      <div className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
        style={{ background: `${color}20` }}>
        <Icon className="text-xl" style={{ color }} />
      </div>
      <span className="text-xs font-medium text-text-secondary text-center leading-tight">{label}</span>
    </motion.div>
  </Link>
);

// ─── Notification item ────────────────────────────────────────────────────────
const NotifItem = ({ notif }) => (
  <div className={`flex items-start gap-3 py-2.5 px-3 rounded-xl transition-colors cursor-default
    ${!notif.read ? 'bg-primary/5 border border-primary/10' : 'hover:bg-white/3'}`}>
    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${!notif.read ? 'bg-primary' : 'bg-surface-lighter'}`} />
    <div className="flex-1 min-w-0">
      <p className="text-xs font-semibold text-text-primary">{notif.title}</p>
      <p className="text-xs text-muted mt-0.5 truncate">{notif.message}</p>
    </div>
    <span className="text-[10px] text-muted whitespace-nowrap">{notif.time}</span>
  </div>
);

// ─── Dashboard ─────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const [activeChart, setActiveChart] = useState('week');
  const completedCount = mockAssignments.filter(a => a.status === 'completed').length;
  const inProgressCount = mockAssignments.filter(a => a.status === 'in-progress').length;
  const activeGoals = mockGoals.filter(g => g.status === 'in-progress').length;

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return '☀️ Good morning';
    if (h < 17) return '🌤️ Good afternoon';
    return '🌙 Good evening';
  };

  return (
    <div className="py-6 space-y-6">

      {/* ── Welcome banner ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden p-6 sm:p-8"
        style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.2) 0%, rgba(67,217,173,0.1) 100%)', border: '1px solid rgba(108,99,255,0.2)' }}
      >
        {/* BG decoration */}
        <motion.div
          className="absolute -right-10 -top-10 w-48 h-48 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #6C63FF, transparent)' }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute right-6 top-6 text-5xl opacity-10"
        >
          🎓
        </motion.div>

        <div className="relative z-10">
          <p className="text-muted text-sm mb-1">{greeting()},</p>
          <h2 className="font-heading text-2xl sm:text-3xl font-black text-text-primary mb-2">
            {mockUser.name}! <span className="gradient-text">Ready to conquer today?</span>
          </h2>
          <p className="text-muted text-sm mb-4">
            You have <span className="text-primary font-semibold">{inProgressCount} assignments</span> in progress
            and <span className="text-accent font-semibold">{activeGoals} active goals</span>.
          </p>

          {/* Streak */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-dark/60 border border-orange-500/20">
              <RiFireLine className="text-orange-400 text-lg" />
              <span className="font-heading font-bold text-text-primary text-sm">{mockUser.streak} day streak</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-dark/60 border border-primary/20">
              <RiStarLine className="text-primary text-lg" />
              <span className="font-heading font-bold text-text-primary text-sm">{mockUser.totalPoints} pts</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={RiFileList3Line} label="Assignments" value={mockAssignments.length} sub={`${completedCount} completed`} color="#6C63FF" trend={12} delay={0.1} />
        <StatCard icon={RiTimerLine} label="Study Hours" value="24.5h" sub="This week" color="#43D9AD" trend={8} delay={0.15} />
        <StatCard icon={RiTrophyLine} label="Goals Active" value={activeGoals} sub="of 5 total" color="#FF6584" trend={-5} delay={0.2} />
        <StatCard icon={RiFireLine} label="Day Streak" value={mockUser.streak} sub="Keep going!" color="#F59E0B" delay={0.25} />
      </div>

      {/* ── Main grid ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Study hours chart (2/3 width) */}
        <Card delay={0.3} className="xl:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-heading font-bold text-text-primary">Study Hours</h3>
              <p className="text-xs text-muted">Weekly overview</p>
            </div>
            <div className="flex gap-1">
              {['week', 'month'].map(t => (
                <button key={t} onClick={() => setActiveChart(t)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all duration-200
                    ${activeChart === t ? 'bg-primary text-white' : 'text-muted hover:text-text-primary'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={mockAnalytics.weeklyStudyHours} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="hours" stroke="#6C63FF" strokeWidth={2.5}
                fill="url(#areaGrad)" dot={{ fill: '#6C63FF', strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, fill: '#6C63FF', boxShadow: '0 0 10px #6C63FF' }} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Subject distribution donut */}
        <Card delay={0.35}>
          <h3 className="font-heading font-bold text-text-primary mb-1">Subject Focus</h3>
          <p className="text-xs text-muted mb-4">Time distribution</p>
          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={mockAnalytics.subjectDistribution} cx="50%" cy="50%"
                  innerRadius={45} outerRadius={68} paddingAngle={4} dataKey="value">
                  {mockAnalytics.subjectDistribution.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`, 'Focus']} contentStyle={{ background: '#1E293B', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            {/* Legend */}
            <div className="space-y-2 w-full mt-2">
              {mockAnalytics.subjectDistribution.map(s => (
                <div key={s.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                    <span className="text-text-secondary">{s.name}</span>
                  </div>
                  <span className="text-muted font-medium">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* ── Bottom grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Assignments (2/3) */}
        <Card delay={0.4} className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-heading font-bold text-text-primary">Recent Assignments</h3>
              <p className="text-xs text-muted">Track your progress</p>
            </div>
            <Link to="/assignments">
              <motion.button whileHover={{ x: 3 }}
                className="flex items-center gap-1 text-xs text-primary font-medium hover:text-primary-light transition-colors">
                View all <RiArrowRightLine />
              </motion.button>
            </Link>
          </div>
          <div>
            {mockAssignments.slice(0, 5).map((a, i) => (
              <AssignmentRow key={a.id} assignment={a} index={i} />
            ))}
          </div>
        </Card>

        {/* Right column */}
        <div className="space-y-6">
          {/* Quick actions */}
          <Card delay={0.45}>
            <h3 className="font-heading font-bold text-text-primary mb-4 flex items-center gap-2">
              <RiSparklingLine className="text-accent" /> Quick Actions
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <QuickAction icon={RiFileList3Line} label="New Task" to="/assignments" color="#6C63FF" delay={0.5} />
              <QuickAction icon={RiTimerLine} label="Pomodoro" to="/pomodoro" color="#43D9AD" delay={0.55} />
              <QuickAction icon={RiStickyNoteLine} label="New Note" to="/notes" color="#FF6584" delay={0.6} />
              <QuickAction icon={RiCalendarLine} label="Calendar" to="/calendar" color="#F59E0B" delay={0.65} />
              <QuickAction icon={RiBarChartLine} label="Analytics" to="/analytics" color="#43D9AD" delay={0.7} />
              <QuickAction icon={RiTrophyLine} label="Goals" to="/goals" color="#6C63FF" delay={0.75} />
            </div>
          </Card>

          {/* Notifications */}
          <Card delay={0.5}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-heading font-bold text-text-primary flex items-center gap-2">
                <RiBellLine className="text-secondary" /> Notifications
              </h3>
              <Link to="/notifications">
                <span className="text-xs text-primary hover:text-primary-light transition-colors">All</span>
              </Link>
            </div>
            <div className="space-y-1">
              {mockNotifications.slice(0, 3).map(n => (
                <NotifItem key={n.id} notif={n} />
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* ── Goals progress ── */}
      <Card delay={0.55}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-heading font-bold text-text-primary">Active Goals</h3>
            <p className="text-xs text-muted">Your progress this month</p>
          </div>
          <Link to="/goals">
            <motion.button whileHover={{ x: 3 }}
              className="flex items-center gap-1 text-xs text-primary font-medium hover:text-primary-light transition-colors">
              View all <RiArrowRightLine />
            </motion.button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockGoals.filter(g => g.status !== 'completed').slice(0, 3).map((goal, i) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
              className="p-4 rounded-xl bg-surface-dark border border-surface-lighter group hover:border-primary/30 transition-all"
            >
              <p className="text-sm font-medium text-text-primary mb-1 line-clamp-1">{goal.title}</p>
              <p className="text-xs text-muted mb-3 capitalize">{goal.category}</p>
              <div className="h-2 rounded-full bg-surface-lighter overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(goal.progress / goal.target) * 100}%` }}
                  transition={{ duration: 1, delay: 0.7 + i * 0.1 }}
                  className="h-full rounded-full bg-gradient-primary"
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-xs text-muted">{goal.progress}/{goal.target}</span>
                <span className="text-xs font-medium text-primary">{Math.round((goal.progress / goal.target) * 100)}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}
