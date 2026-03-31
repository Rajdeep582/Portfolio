import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { GitBranch, Link, ArrowDown, Sparkles, Mail } from 'lucide-react';

// Particle animation hook
const useParticles = (canvasRef) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      color: Math.random() > 0.5 ? '#00d4ff' : '#8b5cf6',
      alpha: Math.random() * 0.6 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, '0');
        ctx.fill();

        // Draw connections
        particles.slice(i + 1).forEach((p2) => {
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const opacity = (1 - dist / 120) * 0.15;
            ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [canvasRef]);
};

const Hero = () => {
  const canvasRef = useRef(null);
  useParticles(canvasRef);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth',
      });
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-900 grid-bg">
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }} />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-neon-blue/5 blur-[100px] animate-pulse-slow" style={{ zIndex: 1 }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-neon-purple/5 blur-[100px] animate-pulse-slow" style={{ zIndex: 1, animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-cyan/3 blur-[120px]" style={{ zIndex: 1 }} />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10" style={{ zIndex: 2 }}>
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-neon-cyan/20 text-neon-cyan text-sm font-medium mb-6"
            >
              <Sparkles size={14} className="animate-spin-slow" />
              <span>Available for opportunities</span>
              <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl mb-4 leading-none"
            >
              <span className="text-white">Rajdeep</span>
              <br />
              <span className="gradient-text">Biswas</span>
            </motion.h1>

            {/* Typewriter subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl sm:text-2xl lg:text-3xl font-light text-slate-300 mb-3 h-16 sm:h-10"
            >
              <TypeAnimation
                sequence={[
                  'Java & Spring Boot Developer',
                  2000,
                  'AI Engineer',
                  2000,
                  'Cyber Security Enthusiast',
                  2000,
                  'Real World Problem Solver',
                  2000,
                ]}
                repeat={Infinity}
                style={{ display: 'inline' }}
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-slate-500 text-base sm:text-lg italic mb-10 font-mono"
            >
              ✦ &quot;Observation is the solution of all problems&quot; ✦
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
            >
              <motion.button
                onClick={scrollToProjects}
                className="btn-neon px-8 py-4 rounded-xl font-bold text-base bg-gradient-to-r from-neon-blue to-neon-purple text-dark-900 shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,212,255,0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.button>
              <motion.button
                onClick={scrollToContact}
                className="btn-neon px-8 py-4 rounded-xl font-bold text-base border border-neon-blue/40 text-neon-blue hover:bg-neon-blue/10"
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0,212,255,0.3)' }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Me
              </motion.button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {[
                { icon: GitBranch, href: 'https://github.com/Rajdeep582', label: 'GitHub' },
                { icon: Link, href: 'https://www.hackerrank.com/profile/Rajdeep_01', label: 'HackerRank' },
                { icon: Mail, href: 'mailto:brajdeep029@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="glass w-12 h-12 rounded-xl flex items-center justify-center text-slate-400 hover:text-neon-blue border border-white/5 hover:border-neon-blue/30 transition-all duration-300"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex-shrink-0 relative"
          >
            {/* Rotating border rings */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-dashed border-neon-blue/30"
              style={{ margin: '-20px' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border border-neon-purple/20"
              style={{ margin: '-35px' }}
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-neon-blue/20 blur-2xl" />

            {/* Avatar container */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full glow-ring overflow-hidden animate-float">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-dark-700 via-dark-800 to-dark-900 flex items-center justify-center border-4 border-neon-blue/30">
                {/* Initials Avatar */}
                <div className="text-center">
                  <div className="font-display font-black text-7xl gradient-text leading-none select-none">RB</div>
                  <div className="text-neon-blue/60 text-xs font-mono mt-2 tracking-widest">SOFTWARE DEV</div>
                </div>
              </div>
              {/* Scan overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-neon-blue/10 via-transparent to-transparent"
                animate={{ y: ['0%', '100%', '0%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            {/* Floating badges */}
            <motion.div
              className="absolute -right-2 sm:-right-4 top-8 glass px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl border border-neon-cyan/20 text-[10px] sm:text-xs font-mono text-neon-cyan"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            >
              🛡️ Cyber Security
            </motion.div>
            <motion.div
              className="absolute -left-4 sm:-left-8 bottom-12 glass px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl border border-neon-purple/20 text-[10px] sm:text-xs font-mono text-neon-purple"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            >
              🌐 MERN Stack
            </motion.div>
            <motion.div
              className="absolute -right-2 sm:-right-6 bottom-6 glass px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl border border-neon-blue/20 text-[10px] sm:text-xs font-mono text-neon-blue"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.2 }}
            >
              🤖 AI Engineer
            </motion.div>
            <motion.div
              className="absolute -left-2 sm:-left-6 top-6 glass px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl border border-orange-400/20 text-[10px] sm:text-xs font-mono text-orange-400"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 0.8 }}
            >
              ☕ Java
            </motion.div>
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 -bottom-6 sm:-bottom-8 glass px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl border border-green-400/20 text-[10px] sm:text-xs font-mono text-green-400"
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, delay: 1.4 }}
            >
              🌱 Spring Boot
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600"
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={18} className="text-neon-blue/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
