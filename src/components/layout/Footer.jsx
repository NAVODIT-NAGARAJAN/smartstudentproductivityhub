import { motion } from 'framer-motion';
import { RiGraduationCapFill, RiHeartFill, RiGithubLine, RiTwitterLine } from 'react-icons/ri';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-auto pt-8 pb-4"
    >
      <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-2 text-muted">
          <RiGraduationCapFill className="text-primary text-base" />
          <span className="text-xs font-medium">Smart Student Productivity Hub</span>
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted flex items-center gap-1">
          Made with <RiHeartFill className="text-secondary text-xs" /> for students · {currentYear}
        </p>

        {/* Links */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            id="footer-github-link"
            className="text-muted hover:text-text-primary transition-colors"
            aria-label="GitHub"
          >
            <RiGithubLine className="text-base" />
          </a>
          <a
            href="#"
            id="footer-twitter-link"
            className="text-muted hover:text-text-primary transition-colors"
            aria-label="Twitter"
          >
            <RiTwitterLine className="text-base" />
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
