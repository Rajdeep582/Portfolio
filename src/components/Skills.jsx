import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    id: 'languages',
    label: 'Languages',
    skills: [
      { name: 'Java', level: 90, icon: '☕', color: '#c9a96e', desc: 'Primary language for backend development' },
      { name: 'Python', level: 85, icon: '🐍', color: '#e8d5a3', desc: 'AI/ML & scripting' },
      { name: 'C', level: 70, icon: '⚙️', color: '#8892b0', desc: 'Systems programming fundamentals' },
      { name: 'JavaScript', level: 65, icon: '⚡', color: '#64ffda', desc: 'Frontend & Node.js development' },
      { name: 'SQL', level: 80, icon: '🗄️', color: '#ffb7c5', desc: 'Database queries & design' },
    ],
  },
  {
    id: 'frameworks',
    label: 'Frameworks',
    skills: [
      { name: 'Spring & Spring Boot', level: 70, icon: '🌱', color: '#64ffda', desc: 'REST APIs & microservices' },
      { name: 'React.js', level: 75, icon: '⚛️', color: '#c9a96e', desc: 'Dynamic frontend development' },
      { name: 'Tailwind CSS', level: 80, icon: '🎨', color: '#8892b0', desc: 'Modern utility-first CSS' },
    ],
  },
  {
    id: 'cs',
    label: 'Core CS',
    skills: [
      { name: 'DSA', level: 78, icon: '📊', color: '#c9a96e', desc: 'Data structures & algorithms' },
      { name: 'DBMS', level: 75, icon: '🗃️', color: '#e8d5a3', desc: 'Database management systems' },
      { name: 'OOP', level: 85, icon: '🧩', color: '#64ffda', desc: 'Object-oriented design patterns' },
      { name: 'OS Concepts', level: 70, icon: '🖥️', color: '#8892b0', desc: 'Operating system internals' },
      { name: 'Networks', level: 65, icon: '🌐', color: '#ffb7c5', desc: 'Computer networking basics' },
      { name: 'Linux', level: 75, icon: '🐧', color: '#c9a96e', desc: 'Command line & OS environments' },
    ],
  },
  {
    id: 'domains',
    label: 'Domains',
    skills: [
      { name: 'AI/ML', level: 72, icon: '🤖', color: '#64ffda', desc: 'Machine learning models & pipelines' },
      { name: 'Cybersecurity', level: 65, icon: '🛡️', color: '#ffb7c5', desc: 'Ethical hacking & security concepts' },
      { name: 'REST APIs', level: 85, icon: '🔌', color: '#c9a96e', desc: 'API design & integration' },
      { name: 'MongoDB', level: 80, icon: '🍃', color: '#64ffda', desc: 'NoSQL document databases' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: [
      { name: 'Git & GitHub', level: 80, icon: '🐙', color: '#8892b0', desc: 'Version control & collaboration' },
      { name: 'Docker', level: 75, icon: '🐳', color: '#64ffda', desc: 'Containerization' },
      { name: 'Node.js', level: 70, icon: '🟢', color: '#c9a96e', desc: 'Server-side JavaScript environment' },
      { name: 'Postman', level: 80, icon: '📬', color: '#e8d5a3', desc: 'API testing & documentation' },
      { name: 'Hibernate / JPA', level: 75, icon: '📦', color: '#ffb7c5', desc: 'ORM & database interaction' },
    ],
  },
];

const SkillBar = ({ skill, inView, index }) => (
  <div className="group">
    <div className="flex justify-between items-center mb-2">
      <div className="flex items-center gap-2">
        <span className="text-base">{skill.icon}</span>
        <span className="text-sm font-medium text-[#ccd6f6]/80 group-hover:text-[#ccd6f6] transition-colors">
          {skill.name}
        </span>
      </div>
      <span className="text-xs font-mono font-bold" style={{ color: skill.color, opacity: 0.7 }}>
        {skill.level}%
      </span>
    </div>
    <div className="relative h-[6px] rounded-full overflow-hidden border border-white/[0.04]" style={{ background: 'rgba(5, 8, 22, 0.5)' }}>
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
        transition={{ duration: 1.4, delay: index * 0.08 + 0.3, ease: [0.23, 1, 0.32, 1] }}
        className="h-full rounded-full relative overflow-hidden"
        style={{ background: `linear-gradient(90deg, ${skill.color}60, ${skill.color})` }}
      >
        <motion.div
          className="absolute inset-0 opacity-40"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }}
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.1 + 1.5 }}
        />
      </motion.div>
    </div>
    <p className="text-[11px] text-steel/30 mt-1.5 group-hover:text-steel/50 transition-colors">{skill.desc}</p>
  </div>
);

const SkillBadge = ({ skill, inView, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.85 }}
    animate={inView ? { opacity: 1, scale: 1 } : {}}
    transition={{ duration: 0.5, delay: index * 0.06 }}
    className="skill-badge glass-card rounded-xl p-4 border border-white/10 flex flex-col items-center gap-2.5 text-center cursor-default bg-void/40 backdrop-blur-md"
    whileHover={{
      borderColor: skill.color + '60',
      boxShadow: `0 0 25px ${skill.color}30`,
      y: -5,
      backgroundColor: skill.color + '05'
    }}
  >
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all duration-300"
      style={{ 
        background: `linear-gradient(135deg, ${skill.color}20, ${skill.color}05)`, 
        border: `1px solid ${skill.color}30`,
        boxShadow: `inset 0 0 10px ${skill.color}10`
      }}
    >
      {skill.icon}
    </div>
    <span className="text-xs font-bold text-white font-mono tracking-tight">{skill.name}</span>
    <div className="w-8 h-[2px] rounded-full" style={{ background: skill.color, boxShadow: `0 0 8px ${skill.color}` }} />
    <span className="text-xs font-mono font-bold" style={{ color: skill.color }}>
      {skill.level}%
    </span>
  </motion.div>
);

const Skills = () => {
  const [activeTab, setActiveTab] = useState('languages');
  const [viewMode, setViewMode] = useState('bars');
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const [inView, setInView] = useState(false);

  const activeCategory = skillCategories.find((c) => c.id === activeTab);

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

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 60%',
        onEnter: () => setInView(true),
        onLeaveBack: () => setInView(false),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-28 overflow-hidden bg-void/30 backdrop-blur-[2px]"
    >
      {/* Dynamic cinematic environment fade overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-void/80 to-transparent pointer-events-none" style={{ zIndex: 0 }} />
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-mint/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/[0.015] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-20">
          <span className="text-gold/60 font-mono text-xs tracking-[0.3em] uppercase mb-4 block">
            03 — Skills
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#ccd6f6] mb-5">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint to-neon-blue">Arsenal</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-mint/50 to-transparent mx-auto mb-5" />
          <p className="text-steel/60 max-w-xl mx-auto text-sm">
            Technologies I&apos;ve mastered and domains I&apos;m constantly leveling up in.
          </p>
        </div>

        {/* Tab controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-10">
          <div className="flex flex-wrap gap-2 justify-center">
            {skillCategories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold font-mono tracking-[0.1em] transition-all duration-400 border uppercase ${
                  activeTab === cat.id
                    ? 'bg-mint/15 border-mint/50 text-mint shadow-[0_0_20px_rgba(100,255,218,0.2)]'
                    : 'border-white/10 text-steel/60 hover:text-white hover:border-mint/30 hover:bg-white/5'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>

          <div className="flex gap-2">
            {[
              { id: 'bars', label: 'Bars' },
              { id: 'badges', label: 'Badges' },
            ].map((v) => (
              <button
                key={v.id}
                onClick={() => setViewMode(v.id)}
                className={`px-5 py-2 rounded-xl text-xs font-bold font-mono tracking-widest border transition-all duration-300 uppercase ${
                  viewMode === v.id
                    ? 'bg-neon-blue/20 border-neon-blue/50 text-neon-blue shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                    : 'border-white/10 text-steel/50 hover:text-steel hover:bg-white/5'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <motion.div
          key={activeTab + viewMode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card rounded-2xl p-7 lg:p-10 border border-white/[0.04]"
        >
          {viewMode === 'bars' ? (
            <div className="grid md:grid-cols-2 gap-7">
              {activeCategory?.skills.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} inView={inView} index={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {activeCategory?.skills.map((skill, i) => (
                <SkillBadge key={skill.name} skill={skill} inView={inView} index={i} />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
