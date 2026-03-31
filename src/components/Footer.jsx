import { motion } from 'framer-motion';
import { Heart, GitBranch, Link, ArrowUp, Code2 } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-dark-900 border-t border-white/5 py-10 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-neon-purple/3 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Code2 size={22} className="text-neon-blue" />
            <span className="font-display font-bold text-lg gradient-text">R.Biswas</span>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap gap-6 justify-center text-sm text-slate-500">
            {['Home', 'About', 'Projects', 'Skills', 'Journey', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  const el = document.getElementById(item.toLowerCase());
                  if (el) {
                    window.scrollTo({
                      top: el.getBoundingClientRect().top + window.scrollY - 80,
                      behavior: 'smooth',
                    });
                  }
                }}
                className="hover:text-neon-blue transition-colors duration-300"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-xs text-slate-600 text-center">
            <p>
              © 2025{' '}
              <span className="text-slate-400 font-semibold">Rajdeep Biswas</span> — All rights reserved.
            </p>
            <span className="hidden sm:block">•</span>
            <p className="flex items-center gap-1">
              Built with <Heart size={12} className="text-red-400 mx-0.5 fill-red-400" /> using React, Tailwind & Framer Motion
            </p>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={scrollToTop}
        className="absolute right-6 bottom-6 w-10 h-10 glass rounded-xl flex items-center justify-center border border-neon-blue/20 text-neon-blue hover:bg-neon-blue/10 transition-all"
        whileHover={{ y: -4, scale: 1.1, boxShadow: '0 0 15px rgba(0,212,255,0.3)' }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </motion.button>
    </footer>
  );
};

export default Footer;
