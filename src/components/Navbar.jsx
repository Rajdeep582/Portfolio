import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Code2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -100,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
      });
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (href) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? 'nav-glass' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2 group cursor-pointer"
            whileHover={{ scale: 1.03 }}
            onClick={() => handleNavClick('#home')}
          >
            <div className="relative">
              <Code2 size={20} className="text-mint sm:size-6" />
              <div className="absolute inset-0 rounded-full blur-md bg-mint/20 animate-breathe" />
            </div>
            <span className="font-display font-bold text-base sm:text-lg text-transparent bg-clip-text bg-gradient-to-r from-mint to-neon-blue tracking-wider">
              R.Biswas
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`nav-link font-medium text-xs tracking-[0.15em] uppercase transition-colors duration-400 ${
                  activeSection === link.href.slice(1)
                    ? 'text-mint'
                    : 'text-steel hover:text-white'
                }`}
                whileHover={{ y: -2 }}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button
              onClick={() => handleNavClick('#contact')}
              className="btn-cinematic px-5 py-2 rounded-lg border border-mint/30 text-mint text-xs font-semibold tracking-wider uppercase hover:bg-mint/10 transition-all duration-400"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(100,255,218,0.2)' }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Connect
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-mint p-2 relative z-[60] active:scale-95 transition-transform min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden absolute top-full left-0 w-full bg-void/98 backdrop-blur-xl overflow-hidden transition-all duration-500 border-t border-mint/10"
        style={{ maxHeight: isOpen ? '500px' : '0', opacity: isOpen ? 1 : 0 }}
      >
        <div className="px-4 py-4 space-y-2 pb-safe">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`block w-full text-left py-3 px-4 rounded-xl text-base font-medium tracking-wider transition-all duration-300 min-h-[48px] flex items-center ${
                activeSection === link.href.slice(1)
                  ? 'text-mint bg-mint/10'
                  : 'text-steel hover:text-mint hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('#contact')}
            className="w-full mt-4 py-3 px-4 rounded-xl border border-mint/30 text-mint text-sm font-semibold tracking-wider uppercase bg-mint/5 text-center min-h-[48px]">
            Let's Connect
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
