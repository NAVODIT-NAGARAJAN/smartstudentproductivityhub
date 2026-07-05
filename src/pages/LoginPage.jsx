import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiGraduationCapFill, RiMailLine, RiLockLine, RiEyeLine, RiEyeOffLine,
  RiGoogleFill, RiGithubFill, RiArrowRightLine, RiSparklingLine,
  RiCheckLine, RiUserLine, RiShieldCheckLine,
} from 'react-icons/ri';

// ─── Animated background grid ─────────────────────────────────────────────────
const AnimatedGrid = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute inset-0"
      style={{
        backgroundImage: 'linear-gradient(rgba(108,99,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.05) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
      }} />
    {/* Glowing corner orbs */}
    <motion.div
      className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl"
      style={{ background: 'radial-gradient(circle, rgba(108,99,255,0.2) 0%, transparent 70%)' }}
      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 8, repeat: Infinity }}
    />
    <motion.div
      className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl"
      style={{ background: 'radial-gradient(circle, rgba(67,217,173,0.15) 0%, transparent 70%)' }}
      animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
      transition={{ duration: 10, repeat: Infinity, delay: 3 }}
    />
    <motion.div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl"
      style={{ background: 'radial-gradient(circle, rgba(255,101,132,0.08) 0%, transparent 70%)' }}
      animate={{ scale: [1, 1.3, 1] }}
      transition={{ duration: 12, repeat: Infinity, delay: 6 }}
    />
  </div>
);

// ─── Input field component ─────────────────────────────────────────────────────
const InputField = ({ icon: Icon, label, type, value, onChange, placeholder, rightElement, error }) => (
  <div className="space-y-1.5">
    <label className="text-xs font-medium text-muted uppercase tracking-wider">{label}</label>
    <div className={`relative flex items-center rounded-xl border transition-all duration-300
      ${error ? 'border-secondary/50 bg-secondary/5' : 'border-surface-lighter bg-surface-dark focus-within:border-primary/60 focus-within:shadow-glow-primary'}`}>
      <Icon className={`absolute left-4 text-lg transition-colors duration-300 
        ${error ? 'text-secondary' : 'text-muted group-focus-within:text-primary'}`} />
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-transparent text-text-primary placeholder-muted text-sm
          pl-11 pr-12 py-3.5 outline-none rounded-xl"
      />
      {rightElement && (
        <div className="absolute right-3 text-muted">{rightElement}</div>
      )}
    </div>
    <AnimatePresence>
      {error && (
        <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="text-xs text-secondary">{error}</motion.p>
      )}
    </AnimatePresence>
  </div>
);

// ─── Social button ─────────────────────────────────────────────────────────────
const SocialButton = ({ icon: Icon, label, color, id }) => (
  <motion.button
    id={id}
    whileHover={{ scale: 1.02, y: -1 }}
    whileTap={{ scale: 0.97 }}
    className="flex items-center justify-center gap-2.5 w-full py-3 rounded-xl border border-surface-lighter 
      bg-surface-dark hover:bg-surface-light hover:border-surface-lighter transition-all duration-200 
      text-text-secondary text-sm font-medium"
  >
    <Icon className="text-lg" style={{ color }} />
    {label}
  </motion.button>
);

// ─── Feature pill ─────────────────────────────────────────────────────────────
const FeaturePill = ({ text, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className="flex items-center gap-2 text-sm text-muted"
  >
    <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center flex-shrink-0">
      <RiCheckLine className="text-accent text-xs" />
    </div>
    {text}
  </motion.div>
);

// ─── Main Login Page ──────────────────────────────────────────────────────────
export default function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (mode === 'signup' && !form.name.trim()) e.name = 'Name is required';
    if (!form.email.includes('@')) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1800);
  };

  const handleField = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  return (
    <div className="min-h-screen bg-surface-dark flex overflow-hidden">
      <AnimatedGrid />

      {/* ── Left Panel — Branding ── */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 relative z-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow-primary"
          >
            <RiGraduationCapFill className="text-white text-2xl" />
          </motion.div>
          <div>
            <p className="font-heading font-black text-text-primary text-lg leading-tight">SmartStudent</p>
            <p className="text-xs text-muted">Productivity Hub</p>
          </div>
        </Link>

        {/* Center content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6">
              <RiSparklingLine /> Built for Academic Excellence
            </div>
            <h2 className="font-heading text-5xl font-black text-text-primary leading-tight mb-4">
              Your Grades Are{' '}
              <span className="gradient-text">Waiting.</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed max-w-md">
              Join thousands of students using Smart Student Hub to track, plan, and achieve their academic best.
            </p>
          </motion.div>

          {/* Feature list */}
          <div className="space-y-3">
            {[
              'Track all your assignments in one place',
              'Build personalized study schedules',
              'Pomodoro timer for deep focus sessions',
              'Analytics to visualize your progress',
              'Goal tracker to stay motivated',
            ].map((f, i) => <FeaturePill key={f} text={f} delay={0.5 + i * 0.1} />)}
          </div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex gap-6"
          >
            {[
              { val: '10K+', label: 'Students' },
              { val: '98%', label: 'Satisfied' },
              { val: '4.9★', label: 'Rating' },
            ].map(({ val, label }) => (
              <div key={label} className="text-center">
                <div className="font-heading text-xl font-black gradient-text">{val}</div>
                <div className="text-xs text-muted">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom quote */}
        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="glass-card p-5"
        >
          <p className="text-text-secondary text-sm italic leading-relaxed">
            "The secret of getting ahead is getting started."
          </p>
          <p className="text-muted text-xs mt-2 font-medium">— Mark Twain</p>
        </motion.blockquote>
      </div>

      {/* ── Right Panel — Form ── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center">
              <RiGraduationCapFill className="text-white text-lg" />
            </div>
            <span className="font-heading font-bold text-text-primary">SmartStudent Hub</span>
          </Link>

          {/* Card */}
          <div className="glass-card p-8">
            {/* Mode Tabs */}
            <div className="flex rounded-xl bg-surface-dark border border-surface-lighter p-1 mb-8">
              {['login', 'signup'].map(m => (
                <motion.button
                  key={m}
                  id={`auth-tab-${m}`}
                  onClick={() => { setMode(m); setErrors({}); }}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 capitalize
                    ${mode === m ? 'bg-primary text-white shadow-glow-primary' : 'text-muted hover:text-text-primary'}`}
                >
                  {m === 'login' ? 'Sign In' : 'Sign Up'}
                </motion.button>
              ))}
            </div>

            {/* Header */}
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-7"
              >
                <h1 className="font-heading text-2xl font-black text-text-primary mb-1">
                  {mode === 'login' ? 'Welcome back! 👋' : 'Create your account 🚀'}
                </h1>
                <p className="text-muted text-sm">
                  {mode === 'login'
                    ? 'Sign in to continue your academic journey.'
                    : 'Start your productivity journey today — it\'s free!'}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <SocialButton icon={RiGoogleFill} label="Google" color="#EA4335" id="auth-google-btn" />
              <SocialButton icon={RiGithubFill} label="GitHub" color="#fff" id="auth-github-btn" />
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-surface-lighter" />
              <span className="text-xs text-muted font-medium">or continue with email</span>
              <div className="flex-1 h-px bg-surface-lighter" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence>
                {mode === 'signup' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <InputField
                      icon={RiUserLine}
                      label="Full Name"
                      type="text"
                      value={form.name}
                      onChange={handleField('name')}
                      placeholder="Navodit"
                      error={errors.name}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <InputField
                icon={RiMailLine}
                label="Email Address"
                type="email"
                value={form.email}
                onChange={handleField('email')}
                placeholder="you@university.edu"
                error={errors.email}
              />

              <InputField
                icon={RiLockLine}
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={handleField('password')}
                placeholder="••••••••"
                error={errors.password}
                rightElement={
                  <button type="button" onClick={() => setShowPassword(v => !v)}
                    className="hover:text-text-primary transition-colors p-1">
                    {showPassword ? <RiEyeOffLine /> : <RiEyeLine />}
                  </button>
                }
              />

              {/* Forgot password */}
              {mode === 'login' && (
                <div className="text-right">
                  <button type="button" className="text-xs text-primary hover:text-primary-light transition-colors">
                    Forgot password?
                  </button>
                </div>
              )}

              {/* Submit */}
              <motion.button
                id="auth-submit-btn"
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.97 }}
                className="w-full py-3.5 rounded-xl bg-gradient-primary text-white font-semibold text-sm
                  flex items-center justify-center gap-2 shadow-glow-primary transition-all duration-200
                  disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              >
                {loading ? (
                  <>
                    <motion.div
                      className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                    {mode === 'login' ? 'Signing in...' : 'Creating account...'}
                  </>
                ) : (
                  <>
                    {mode === 'login' ? 'Sign In' : 'Create Account'}
                    <RiArrowRightLine className="text-lg" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Toggle mode */}
            <p className="text-center text-sm text-muted mt-6">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                id="auth-toggle-mode"
                onClick={() => { setMode(m => m === 'login' ? 'signup' : 'login'); setErrors({}); }}
                className="text-primary hover:text-primary-light font-semibold transition-colors"
              >
                {mode === 'login' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>

            {/* Security note */}
            <div className="flex items-center justify-center gap-1.5 mt-5 text-xs text-muted/60">
              <RiShieldCheckLine className="text-accent text-sm" />
              <span>Your data stays local — no backend, no tracking</span>
            </div>
          </div>

          {/* Back to landing */}
          <p className="text-center text-xs text-muted mt-4">
            <Link to="/" id="auth-back-home" className="hover:text-text-primary transition-colors">
              ← Back to home
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
