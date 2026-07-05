import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  RiGraduationCapFill, RiRocketLine, RiCheckLine, RiArrowRightLine,
  RiFileList3Line, RiCalendarLine, RiStickyNoteLine, RiTimerLine,
  RiBarChartLine, RiTrophyLine, RiBookOpenLine, RiStarFill,
  RiSparklingLine, RiShieldCheckLine, RiGroupLine, RiFlashlightLine,
  RiArrowDownLine, RiGithubLine, RiTwitterLine, RiHeartFill,
} from 'react-icons/ri';

// ─── Animated Particle Background ───────────────────────────────────────────
const ParticleField = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/20"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

// ─── Floating Orbs ───────────────────────────────────────────────────────────
const FloatingOrbs = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <motion.div
      className="absolute -top-40 -left-40 w-96 h-96 rounded-full"
      style={{ background: 'radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)' }}
      animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.1, 1] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute top-1/3 -right-40 w-80 h-80 rounded-full"
      style={{ background: 'radial-gradient(circle, rgba(67,217,173,0.12) 0%, transparent 70%)' }}
      animate={{ x: [0, -25, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
      transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
    />
    <motion.div
      className="absolute -bottom-20 left-1/3 w-72 h-72 rounded-full"
      style={{ background: 'radial-gradient(circle, rgba(255,101,132,0.1) 0%, transparent 70%)' }}
      animate={{ x: [0, 20, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
    />
  </div>
);

// ─── Feature Card ─────────────────────────────────────────────────────────────
const FeatureCard = ({ icon: Icon, title, desc, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -6, scale: 1.02 }}
    className="glass-card p-6 cursor-default group"
  >
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 
      transition-all duration-300 group-hover:scale-110`}
      style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
      <Icon className="text-2xl" style={{ color }} />
    </div>
    <h3 className="font-heading font-semibold text-text-primary mb-2">{title}</h3>
    <p className="text-muted text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

// ─── Stat Card ────────────────────────────────────────────────────────────────
const StatCard = ({ value, label, icon: Icon, color, delay }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const numericValue = parseInt(value.replace(/\D/g, ''));

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = numericValue / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= numericValue) { setCount(numericValue); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, numericValue]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      onViewportEnter={() => setStarted(true)}
      className="text-center"
    >
      <div className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center"
        style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
        <Icon className="text-2xl" style={{ color }} />
      </div>
      <div className="font-heading text-3xl font-black gradient-text">
        {count}{value.replace(/\d/g, '')}
      </div>
      <p className="text-muted text-sm mt-1">{label}</p>
    </motion.div>
  );
};

// ─── Testimonial Card ─────────────────────────────────────────────────────────
const testimonials = [
  { name: 'Arjun Mehta', role: 'Engineering, 2nd Year', text: 'My GPA jumped from 3.2 to 3.8 after using this hub for just one semester. The assignment tracker is a lifesaver!', stars: 5 },
  { name: 'Sara Johnson', role: 'Medical Student', text: 'The Pomodoro timer + study planner combo is unreal. I finally feel in control of my schedule.', stars: 5 },
  { name: 'Riya Patel', role: 'Commerce, 3rd Year', text: 'The analytics dashboard helped me realize I was wasting 2 hours daily. Game changer!', stars: 5 },
];

// ─── Main Landing Page ────────────────────────────────────────────────────────
export default function LandingPage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -80]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    { icon: RiFileList3Line, title: 'Assignment Tracker', desc: 'Never miss a deadline. Prioritize, track progress, and stay on top of every task.', color: '#6C63FF' },
    { icon: RiBookOpenLine, title: 'Study Planner', desc: 'Build personalized study schedules that adapt to your pace and learning style.', color: '#43D9AD' },
    { icon: RiCalendarLine, title: 'Smart Calendar', desc: 'Visualize your academic timeline with classes, deadlines, and study sessions.', color: '#FF6584' },
    { icon: RiStickyNoteLine, title: 'Rich Notes', desc: 'Organize notes by subject with tags, colors, and quick search.', color: '#F59E0B' },
    { icon: RiTimerLine, title: 'Pomodoro Timer', desc: 'Boost focus with customizable work-break cycles and session tracking.', color: '#43D9AD' },
    { icon: RiBarChartLine, title: 'Analytics', desc: 'Visualize your study patterns, productivity trends, and academic progress.', color: '#6C63FF' },
    { icon: RiTrophyLine, title: 'Goal Tracker', desc: 'Set SMART goals, track milestones, and celebrate every achievement.', color: '#FF6584' },
    { icon: RiGroupLine, title: 'Progress Sharing', desc: 'Stay motivated with streak tracking and performance leaderboards.', color: '#F59E0B' },
  ];

  // Cycle through features
  useEffect(() => {
    const t = setInterval(() => setActiveFeature(p => (p + 1) % features.length), 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-surface-dark overflow-x-hidden">

      {/* ── Navbar ── */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow-primary">
              <RiGraduationCapFill className="text-white text-xl" />
            </div>
            <span className="font-heading font-bold text-text-primary text-lg hidden sm:block">
              Smart<span className="gradient-text">Student</span> Hub
            </span>
          </div>

          {/* Links */}
          <div className="hidden md:flex items-center gap-6">
            {['Features', 'Stats', 'Testimonials'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`}
                className="text-sm text-muted hover:text-text-primary transition-colors font-medium">
                {link}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Link to="/login" id="landing-nav-login" className="btn-ghost text-sm hidden sm:block">Sign In</Link>
            <Link to="/dashboard" id="landing-nav-get-started">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-sm flex items-center gap-2"
              >
                Get Started <RiArrowRightLine />
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* ── Hero Section ── */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <FloatingOrbs />
        <ParticleField />

        {/* Grid overlay */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(108,99,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.04) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />

        <motion.div style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 max-w-5xl mx-auto px-6 text-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/20 
              text-sm text-primary font-medium mb-8"
          >
            <RiSparklingLine className="text-accent animate-pulse" />
            Your All-in-One Academic Companion
            <RiSparklingLine className="text-accent animate-pulse" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-heading text-5xl sm:text-6xl md:text-7xl font-black text-text-primary mb-6 leading-tight"
          >
            Study Smarter,{' '}
            <span className="relative inline-block">
              <span className="gradient-text">Not Harder</span>
              <motion.svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12" fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1 }}
              >
                <motion.path
                  d="M 0 8 Q 75 2 150 8 Q 225 14 300 8"
                  stroke="url(#underlineGrad)" strokeWidth="3" fill="none" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 1 }}
                />
                <defs>
                  <linearGradient id="underlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6C63FF" />
                    <stop offset="100%" stopColor="#43D9AD" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-muted text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            The ultimate productivity hub for students — track assignments, plan studies, take notes,
            beat deadlines, and crush your academic goals all in one place.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link to="/dashboard" id="landing-hero-cta-primary">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(108,99,255,0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-3 text-base px-8 py-3.5"
              >
                <RiRocketLine className="text-xl" />
                Start for Free
                <RiArrowRightLine />
              </motion.button>
            </Link>
            <Link to="/login" id="landing-hero-cta-secondary">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline flex items-center gap-2 text-base px-8 py-3.5"
              >
                Sign In
              </motion.button>
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap items-center justify-center gap-6 text-xs text-muted"
          >
            {[
              { icon: RiShieldCheckLine, text: 'No account required' },
              { icon: RiFlashlightLine, text: 'Instant setup' },
              { icon: RiCheckLine, text: '100% free' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5">
                <Icon className="text-accent text-base" />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <RiArrowDownLine className="text-2xl text-muted/50" />
        </motion.div>
      </section>

      {/* ── Feature Preview Cards ── */}
      <section className="relative py-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          {/* Floating preview cards */}
          <div className="relative flex items-center justify-center gap-4 flex-wrap">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                animate={{
                  scale: activeFeature === i ? 1.05 : 1,
                  opacity: activeFeature === i ? 1 : 0.5,
                  y: activeFeature === i ? -8 : 0,
                }}
                transition={{ duration: 0.4 }}
                className="glass-card px-4 py-3 flex items-center gap-2.5 cursor-default"
                onClick={() => setActiveFeature(i)}
              >
                <f.icon className="text-lg flex-shrink-0" style={{ color: f.color }} />
                <span className="text-sm font-medium text-text-primary whitespace-nowrap">{f.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Section ── */}
      <section id="stats" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              <StatCard value="10000+" label="Students Using" icon={RiGroupLine} color="#6C63FF" delay={0} />
              <StatCard value="98%" label="Satisfaction Rate" icon={RiStarFill} color="#F59E0B" delay={0.1} />
              <StatCard value="45%" label="GPA Improvement" icon={RiTrophyLine} color="#43D9AD" delay={0.2} />
              <StatCard value="8" label="Powerful Tools" icon={RiFlashlightLine} color="#FF6584" delay={0.3} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 
              text-xs text-primary font-medium mb-4">
              <RiSparklingLine /> Everything You Need
            </div>
            <h2 className="font-heading text-4xl font-black text-text-primary mb-4">
              One Hub. Every Tool You{' '}
              <span className="gradient-text">Need to Succeed.</span>
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              From deadline tracking to deep work sessions — we've built every tool a student needs in one beautiful interface.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 0.07} />
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-heading text-4xl font-black text-text-primary mb-4">
              Get Started in <span className="gradient-text-secondary">3 Simple Steps</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-px bg-gradient-primary opacity-30" />

            {[
              { step: '01', title: 'Open the Hub', desc: 'No sign-up needed. Jump straight into your personalized productivity dashboard.', icon: RiRocketLine, color: '#6C63FF' },
              { step: '02', title: 'Set Your Goals', desc: 'Add assignments, schedule study sessions, and set academic goals to track.', icon: RiTrophyLine, color: '#43D9AD' },
              { step: '03', title: 'Track & Grow', desc: 'Watch your analytics, maintain streaks, and watch your GPA climb.', icon: RiBarChartLine, color: '#FF6584' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card p-8 text-center relative"
              >
                <div className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}>
                  <item.icon className="text-2xl" style={{ color: item.color }} />
                </div>
                <div className="absolute top-4 right-4 text-5xl font-black opacity-5 font-heading">{item.step}</div>
                <h3 className="font-heading text-xl font-bold text-text-primary mb-3">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-heading text-4xl font-black text-text-primary mb-4">
              Loved by <span className="gradient-text">Students Everywhere</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card p-6"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <RiStarFill key={si} className="text-yellow-400 text-sm" />
                  ))}
                </div>
                <p className="text-text-secondary text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center 
                    text-white font-bold text-sm flex-shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden p-12 text-center"
            style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.2) 0%, rgba(67,217,173,0.15) 100%)', border: '1px solid rgba(108,99,255,0.25)' }}
          >
            {/* BG decoration */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary/10 blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-accent/10 blur-2xl" />
            </div>

            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute top-6 right-6 text-4xl opacity-10">
              <RiGraduationCapFill />
            </motion.div>

            <h2 className="font-heading text-4xl font-black text-text-primary mb-4 relative z-10">
              Ready to Transform Your{' '}
              <span className="gradient-text">Academic Journey?</span>
            </h2>
            <p className="text-muted mb-8 relative z-10 max-w-xl mx-auto">
              Join thousands of students who have already boosted their productivity and grades with Smart Student Hub.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <Link to="/dashboard" id="landing-cta-banner-btn">
                <motion.button
                  whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(108,99,255,0.5)' }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary flex items-center gap-2 text-base px-10 py-4"
                >
                  <RiRocketLine className="text-xl" /> Launch Dashboard
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <RiGraduationCapFill className="text-primary text-xl" />
            <span className="font-heading font-bold text-text-primary">SmartStudent Hub</span>
          </div>
          <p className="text-xs text-muted flex items-center gap-1">
            Made with <RiHeartFill className="text-secondary" /> for students everywhere
          </p>
          <div className="flex items-center gap-4">
            <a href="#" id="landing-footer-github" className="text-muted hover:text-text-primary transition-colors">
              <RiGithubLine className="text-xl" />
            </a>
            <a href="#" id="landing-footer-twitter" className="text-muted hover:text-text-primary transition-colors">
              <RiTwitterLine className="text-xl" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
