import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { User, Cpu, BookOpen, Heart } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '6+', label: 'Projects Built', icon: '🚀' },
  { value: 'B.Tech', label: 'CSE (AIML)', icon: '🎓' },
  { value: '2025', label: 'Graduated', icon: '📅' },
  { value: '∞', label: 'Curiosity Level', icon: '✨' },
];

const highlights = [
  {
    icon: Cpu,
    color: '#64ffda',
    title: 'Backend & AI Focus',
    desc: 'Specializing in Java, Spring Boot, REST APIs, and AI/ML systems that solve real problems.',
  },
  {
    icon: BookOpen,
    color: '#64ffda',
    title: 'CS Fundamentals',
    desc: 'Strong foundation in DSA, DBMS, OOP, and Networking — the backbone of every great software engineer.',
  },
  {
    icon: Heart,
    color: '#ffb7c5',
    title: 'Inner Engineering',
    desc: 'I am not the body, not even the mind. Merging pure awareness with technology to break boundaries and transcend limits.',
  },
];

const About = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);
  const statsRef = useRef(null);
  const highlightsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current.children, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.from(card, {
          y: 80,
          opacity: 0,
          duration: 0.9,
          delay: i * 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      if (statsRef.current) {
        gsap.from(statsRef.current.children, {
          scale: 0.8,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      }

      highlightsRef.current.forEach((hl, i) => {
        if (!hl) return;
        gsap.from(hl, {
          x: 60,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: hl,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen py-28 overflow-hidden bg-transparent backdrop-blur-[1px]"
    >

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-mint/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent" />
      <div className="absolute -top-40 -right-40 w-[400px] h-[400px] rounded-full bg-mint/[0.03] blur-[100px]" />
      <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-mint/[0.02] blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-20">
          <span className="text-mint/60 font-mono text-xs tracking-[0.3em] uppercase mb-4 block">
            01 — About Me
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-5 text-sharp">
            Who <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint to-neon-blue text-glow-mint">Am I?</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-mint to-transparent mx-auto opacity-50" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Text cards */}
          <div className="space-y-6">
            <div
              ref={(el) => (cardsRef.current[0] = el)}
              className="glass-card rounded-2xl p-7 border border-gold/8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                  <User size={18} className="text-gold" />
                </div>
                <h3 className="font-display font-bold text-lg text-white text-sharp">The Developer</h3>
              </div>
              <p className="text-slate-300 leading-relaxed text-[15px] text-sharp">
                Hey! I&apos;m <span className="text-gold font-semibold text-glow-gold">Rajdeep Biswas</span>, a passionate
                software developer and B.Tech CSE (AIML) graduate from{' '}
                <span className="text-mint font-semibold text-glow-mint">Brainware University</span> (Class of 2025).
                I specialize in <span className="text-gold-light font-semibold text-glow-gold">Java Full-Stack development</span> and
                have a strong, practical command over the <span className="text-mint font-semibold text-glow-mint">MERN stack</span>,
                having built numerous impactful projects across these dynamic technologies.
              </p>
            </div>

            <div
              ref={(el) => (cardsRef.current[1] = el)}
              className="glass-card rounded-2xl p-7 border border-mint/8"
            >
              <p className="text-slate-300 leading-relaxed text-[15px] text-sharp">
                My technical curiosity extends deeply into the realm of Artificial Intelligence. I am highly specialized in
                <span className="text-gold-light font-semibold text-glow-gold"> building, training, and exploring</span> cutting-edge
                <span className="text-mint font-semibold text-glow-mint"> AI models</span>, constantly pushing the boundaries of
                intelligent and data-driven solutions.
              </p>
            </div>

            <div
              ref={(el) => (cardsRef.current[2] = el)}
              className="glass-card rounded-2xl p-7 border border-sakura/8"
            >
              <p className="text-slate-300 leading-relaxed text-[15px] text-sharp">
                Beyond development and AI, I am actively diving into the dynamic field of
                <span className="text-sakura font-semibold text-shadow-lg"> Cybersecurity</span>. I am passionately learning and
                exploring modern security principles to understand how to build robust, resilient, and secure digital landscapes.
              </p>
            </div>

            {/* Terminal */}
            <div
              ref={(el) => (cardsRef.current[3] = el)}
              className="rounded-2xl p-5 border border-white/[0.04] font-mono text-sm"
              style={{ background: 'rgba(5, 8, 22, 0.8)' }}
            >
              <div className="flex gap-2 mb-3">
                <span className="w-3 h-3 rounded-full bg-red-500/60" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <span className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="text-steel/50">$ <span className="text-mint/70">cat</span> ~/about.json</div>
              <div className="mt-2 text-steel/70">
                <div><span className="text-gold/80">&quot;name&quot;</span>: <span className="text-mint/70">&quot;Rajdeep Biswas&quot;</span>,</div>
                <div><span className="text-gold/80">&quot;role&quot;</span>: <span className="text-mint/70">&quot;Software Developer&quot;</span>,</div>
                <div><span className="text-gold/80">&quot;focus&quot;</span>: [<span className="text-mint/70">&quot;Backend&quot;</span>, <span className="text-mint/70">&quot;AI/ML&quot;</span>],</div>
                <div><span className="text-gold/80">&quot;status&quot;</span>: <span className="text-green-400/70">&quot;Available ✓&quot;</span></div>
              </div>
            </div>
          </div>

          {/* Right: Stats + Highlights */}
          <div className="space-y-8">
            {/* Stats grid */}
            <div ref={statsRef} className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  className="glass-card rounded-2xl p-6 border border-white/[0.04] text-center glass-card-hover"
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="text-xl mb-2 opacity-80">{stat.icon}</div>
                  <div className="font-display font-black text-3xl gradient-text-gold">{stat.value}</div>
                  <div className="text-steel/50 text-xs mt-1 font-mono tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Highlights */}
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                ref={(el) => (highlightsRef.current[i] = el)}
                className="rounded-2xl p-6 border border-white/[0.04] flex gap-4 items-start glass-card glass-card-hover"
                whileHover={{ x: 6 }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${h.color}12`, border: `1px solid ${h.color}25` }}
                >
                  <h.icon size={20} style={{ color: h.color }} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white mb-1 text-sharp">{h.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed text-sharp">{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
