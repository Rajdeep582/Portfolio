import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowUp, Code2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(footerRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 95%',
          toggleActions: 'play none none reverse',
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      ref={footerRef}
      className="relative border-t border-white/[0.03] py-12 overflow-hidden bg-void/30 backdrop-blur-[2px]"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[150px] bg-gold/[0.015] blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-7">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Code2 size={20} className="text-gold" />
            <span className="font-display font-bold text-lg gradient-text-gold">R.Biswas</span>
          </div>

          {/* Nav */}
          <div className="flex flex-wrap gap-6 justify-center text-xs text-steel/40 font-mono tracking-wider">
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
                className="hover:text-gold transition-colors duration-400 uppercase"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-[11px] text-steel/30 text-center">
            <p>
              © 2025{' '}
              <span className="text-steel/50">Rajdeep Biswas</span> — All rights reserved.
            </p>
            <span className="hidden sm:block text-steel/15">•</span>
            <p className="flex items-center gap-1">
              Built with <Heart size={10} className="text-sakura/50 mx-0.5 fill-sakura/50" /> using React, Tailwind & GSAP
            </p>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={scrollToTop}
        className="absolute right-6 bottom-6 w-10 h-10 glass rounded-xl flex items-center justify-center border border-gold/15 text-gold/60 hover:text-gold hover:bg-gold/5 transition-all duration-400"
        whileHover={{ y: -4, scale: 1.1, boxShadow: '0 0 15px rgba(201,169,110,0.2)' }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        <ArrowUp size={16} />
      </motion.button>
    </footer>
  );
};

export default Footer;
