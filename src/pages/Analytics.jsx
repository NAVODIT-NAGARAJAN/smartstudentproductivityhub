import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid,
} from 'recharts';
import {
  RiTimeLine, RiFireLine, RiCheckLine, RiTrophyLine, RiBarChartLine, RiBrainLine,
} from 'react-icons/ri';
import { mockAnalytics, mockUser } from '../data/mockData';

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass border border-white/10 rounded-xl px-3 py-2 text-xs shadow-card">
      <p className="text-muted mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="font-semibold" style={{ color: p.color }}>{p.name}: {p.value}</p>
      ))}
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color, sub, delay }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
    className="glass-card p-5 flex items-center gap-4 group">
    <div className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
      style={{ background: `${color}15` }}>
      <Icon className="text-2xl" style={{ color }} />
    </div>
    <div>
      <div className="font-heading text-2xl font-black text-text-primary">{value}</div>
      <div className="text-xs text-muted">{label}</div>
      {sub && <div className="text-xs text-accent mt-0.5">{sub}</div>}
    </div>
  </motion.div>
);

export default function Analytics() {
  return (
    <div className="py-6 space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-black text-text-primary">Analytics</h2>
        <p className="text-muted text-sm mt-0.5">Visualize your academic performance and study habits</p>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={RiTimeLine} label="Weekly Study" value="24.5h" color="#6C63FF" sub="+8% vs last week" delay={0.1} />
        <StatCard icon={RiFireLine} label="Day Streak" value={`${mockUser.streak}d`} color="#F59E0B" delay={0.15} />
        <StatCard icon={RiCheckLine} label="Completed" value="22" color="#43D9AD" sub="Pomodoros this week" delay={0.2} />
        <StatCard icon={RiTrophyLine} label="GPA" value={mockUser.gpa} color="#FF6584" sub="Current GPA" delay={0.25} />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Weekly study hours area chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card p-5">
          <h3 className="font-heading font-bold text-text-primary mb-1">Daily Study Hours</h3>
          <p className="text-xs text-muted mb-5">This week's study time breakdown</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={mockAnalytics.weeklyStudyHours} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="studyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="hours" stroke="#6C63FF" strokeWidth={2.5} fill="url(#studyGrad)"
                dot={{ fill: '#6C63FF', r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Subject distribution */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="glass-card p-5">
          <h3 className="font-heading font-bold text-text-primary mb-1">Subject Distribution</h3>
          <p className="text-xs text-muted mb-5">Time spent per subject</p>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={mockAnalytics.subjectDistribution} cx="50%" cy="50%"
                  innerRadius={45} outerRadius={72} paddingAngle={4} dataKey="value">
                  {mockAnalytics.subjectDistribution.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2.5">
              {mockAnalytics.subjectDistribution.map(s => (
                <div key={s.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-secondary">{s.name}</span>
                    <span className="font-medium" style={{ color: s.color }}>{s.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-lighter overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${s.value}%` }}
                      transition={{ duration: 1, delay: 0.5 }} className="h-full rounded-full" style={{ background: s.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Monthly progress bar chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="glass-card p-5">
        <h3 className="font-heading font-bold text-text-primary mb-1">Monthly Assignment Progress</h3>
        <p className="text-xs text-muted mb-5">Assignments assigned vs completed per month</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={mockAnalytics.monthlyProgress} margin={{ top: 5, right: 5, bottom: 0, left: -20 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="assignments" name="Assigned" fill="#6C63FF" fillOpacity={0.5} radius={[4, 4, 0, 0]} />
            <Bar dataKey="completed" name="Completed" fill="#43D9AD" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Pomodoro stats */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
        className="glass-card p-5">
        <h3 className="font-heading font-bold text-text-primary mb-5 flex items-center gap-2">
          <RiBrainLine className="text-primary" /> Pomodoro Statistics
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { label: 'Today', value: mockAnalytics.pomodoroStats.todayCompleted, color: '#6C63FF' },
            { label: 'This Week', value: mockAnalytics.pomodoroStats.weekCompleted, color: '#43D9AD' },
            { label: 'Total', value: mockAnalytics.pomodoroStats.totalCompleted, color: '#FF6584' },
            { label: 'Avg / Day', value: mockAnalytics.pomodoroStats.averagePerDay, color: '#F59E0B' },
          ].map(({ label, value, color }, i) => (
            <div key={label} className="text-center p-4 rounded-xl" style={{ background: `${color}10`, border: `1px solid ${color}20` }}>
              <div className="font-heading text-3xl font-black mb-1" style={{ color }}>{value}</div>
              <div className="text-xs text-muted">{label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
