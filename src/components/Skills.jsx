import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skillCategories = [
  {
    id: 'languages',
    label: '💻 Languages',
    skills: [
      { name: 'Java', level: 90, icon: '☕', color: '#f97316', desc: 'Primary language for backend development' },
      { name: 'Python', level: 85, icon: '🐍', color: '#eab308', desc: 'AI/ML & scripting' },
      { name: 'C', level: 70, icon: '⚙️', color: '#64748b', desc: 'Systems programming fundamentals' },
      { name: 'JavaScript', level: 65, icon: '⚡', color: '#00d4ff', desc: 'Frontend & Node.js development' },
      { name: 'SQL', level: 80, icon: '🗄️', color: '#8b5cf6', desc: 'Database queries & design' },
    ],
  },
  {
    id: 'frameworks',
    label: '🚀 Frameworks',
    skills: [
      { name: 'Spring & Spring Boot', level: 70, icon: '🌱', color: '#06ffa5', desc: 'REST APIs & microservices' },
      { name: 'React.js', level: 75, icon: '⚛️', color: '#00d4ff', desc: 'Dynamic frontend development' },
      { name: 'Tailwind CSS', level: 80, icon: '🎨', color: '#38bdf8', desc: 'Modern utility-first CSS' },
    ],
  },
  {
    id: 'cs',
    label: '🧠 Core CS',
    skills: [
      { name: 'DSA', level: 78, icon: '📊', color: '#8b5cf6', desc: 'Data structures & algorithms' },
      { name: 'DBMS', level: 75, icon: '🗃️', color: '#f59e0b', desc: 'Database management systems' },
      { name: 'OOP', level: 85, icon: '🧩', color: '#00d4ff', desc: 'Object-oriented design patterns' },
      { name: 'OS Concepts', level: 70, icon: '🖥️', color: '#64748b', desc: 'Operating system internals' },
      { name: 'Networks', level: 65, icon: '🌐', color: '#06ffa5', desc: 'Computer networking basics' },
      { name: 'Linux', level: 75, icon: '🐧', color: '#facc15', desc: 'Command line & OS environments' },
    ],
  },
  {
    id: 'domains',
    label: '🔬 Domains',
    skills: [
      { name: 'AI/ML', level: 72, icon: '🤖', color: '#06ffa5', desc: 'Machine learning models & pipelines' },
      { name: 'Cybersecurity', level: 65, icon: '🛡️', color: '#f43f5e', desc: 'Ethical hacking & security concepts' },
      { name: 'REST APIs', level: 85, icon: '🔌', color: '#8b5cf6', desc: 'API design & integration' },
      { name: 'MongoDB', level: 80, icon: '🍃', color: '#22c55e', desc: 'NoSQL document databases' },
    ],
  },
  {
    id: 'tools',
    label: '🛠️ Tools',
    skills: [
      { name: 'Git & GitHub', level: 80, icon: '🐙', color: '#e2e8f0', desc: 'Version control & collaboration' },
      { name: 'Docker', level: 75, icon: '🐳', color: '#0ea5e9', desc: 'Containerization' },
      { name: 'Node.js', level: 70, icon: '🟢', color: '#22c55e', desc: 'Server-side JavaScript environment' },
      { name: 'Postman', level: 80, icon: '📬', color: '#fb923c', desc: 'API testing & documentation' },
      { name: 'Hibernate / JPA', level: 75, icon: '📦', color: '#f59e0b', desc: 'ORM & database interaction' },
    ],
  },
];

const SkillBar = ({ skill, inView, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    animate={inView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    className="group"
  >
    <div className="flex justify-between items-center mb-1.5">
      <div className="flex items-center gap-2">
        <span className="text-lg">{skill.icon}</span>
        <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">{skill.name}</span>
      </div>
      <span className="text-xs font-mono font-bold" style={{ color: skill.color }}>{skill.level}%</span>
    </div>
    <div className="relative h-2 bg-dark-900/50 rounded-full overflow-hidden border border-white/5">
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
        transition={{ duration: 1.2, delay: index * 0.08 + 0.3, ease: 'easeOut' }}
        className="h-full rounded-full relative overflow-hidden"
        style={{ background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})` }}
      >
        <motion.div
          className="absolute inset-0 opacity-60"
          style={{ background: `linear-gradient(90deg, transparent, white, transparent)` }}
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 2, repeat: Infinity, delay: index * 0.1 + 1 }}
        />
      </motion.div>
    </div>
    <p className="text-xs text-slate-600 mt-1 group-hover:text-slate-500 transition-colors">{skill.desc}</p>
  </motion.div>
);

const SkillBadge = ({ skill, inView, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={inView ? { opacity: 1, scale: 1 } : {}}
    transition={{ duration: 0.4, delay: index * 0.06 }}
    className="skill-badge glass-card rounded-xl p-4 border border-white/5 flex flex-col items-center gap-2 text-center cursor-default"
    whileHover={{
      y: -6,
      scale: 1.05,
      borderColor: skill.color + '50',
      boxShadow: `0 0 20px ${skill.color}30`,
    }}
    style={{ transition: 'all 0.3s ease' }}
  >
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
      style={{ background: `${skill.color}15`, border: `1px solid ${skill.color}30` }}
    >
      {skill.icon}
    </div>
    <span className="text-xs font-semibold text-slate-200 font-mono">{skill.name}</span>
    <div className="w-8 h-1 rounded-full" style={{ background: skill.color }} />
    <span className="text-xs font-mono font-bold" style={{ color: skill.color }}>{skill.level}%</span>
  </motion.div>
);

const Skills = () => {
  const [activeTab, setActiveTab] = useState('languages');
  const [viewMode, setViewMode] = useState('bars');
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const activeCategory = skillCategories.find(c => c.id === activeTab);

  return (
    <section id="skills" ref={ref} className="relative py-24 bg-dark-800 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-purple/3 blur-[120px] pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-neon-cyan font-mono text-sm tracking-widest uppercase mb-3 block">
            03. Skills
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            My <span className="gradient-text">Arsenal</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-blue mx-auto rounded-full mb-4" />
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Technologies I&apos;ve mastered and domains I&apos;m constantly leveling up in.
          </p>
        </motion.div>

        {/* Tab controls + view toggle */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-8">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 justify-center">
            {skillCategories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 border ${
                  activeTab === cat.id
                    ? 'bg-neon-blue/20 border-neon-blue/50 text-neon-blue'
                    : 'border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>

          {/* View mode toggle */}
          <div className="flex gap-2">
            {[{ id: 'bars', label: '≡ Bars' }, { id: 'badges', label: '⬡ Badges' }].map(v => (
              <button
                key={v.id}
                onClick={() => setViewMode(v.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                  viewMode === v.id
                    ? 'bg-neon-purple/20 border-neon-purple/50 text-neon-purple'
                    : 'border-white/10 text-slate-500 hover:text-slate-300'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills content */}
        <motion.div
          key={activeTab + viewMode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card rounded-2xl p-6 lg:p-8 border border-white/5"
        >
          {viewMode === 'bars' ? (
            <div className="grid md:grid-cols-2 gap-6">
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
