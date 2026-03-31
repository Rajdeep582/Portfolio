import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { User, Cpu, BookOpen, Heart } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: 'easeOut' },
  }),
};

const stats = [
  { value: '6+', label: 'Projects Built', icon: '🚀' },
  { value: 'B.Tech', label: 'CSE (AIML)', icon: '🎓' },
  { value: '2025', label: 'Graduated', icon: '📅' },
  { value: '∞', label: 'Curiosity Level', icon: '✨' },
];

const highlights = [
  {
    icon: Cpu,
    color: 'from-neon-blue/20 to-neon-blue/5',
    border: 'border-neon-blue/20',
    iconColor: 'text-neon-blue',
    title: 'Backend & AI Focus',
    desc: 'Specializing in Java, Spring Boot, REST APIs, and AI/ML systems that solve real problems.',
  },
  {
    icon: BookOpen,
    color: 'from-neon-purple/20 to-neon-purple/5',
    border: 'border-neon-purple/20',
    iconColor: 'text-neon-purple',
    title: 'CS Fundamentals',
    desc: 'Strong foundation in DSA, DBMS, OOP, and Networking — the backbone of every great software engineer.',
  },
  {
    icon: Heart,
    color: 'from-neon-cyan/20 to-neon-cyan/5',
    border: 'border-neon-cyan/20',
    iconColor: 'text-neon-cyan',
    title: 'Inner Engineering',
    desc: 'I am not the body, not even the mind. Merging pure awareness with technology to break boundaries and transcend limits.',
  },
];

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" ref={ref} className="relative min-h-screen py-24 bg-dark-800 overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent" />
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-neon-purple/5 blur-[80px]" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-neon-blue/5 blur-[80px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="text-neon-blue font-mono text-sm tracking-widest uppercase mb-3 block">
            01. About Me
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Who <span className="gradient-text">Am I?</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={1}
              className="glass-card rounded-2xl p-6 border border-neon-blue/10"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-neon-blue/10 flex items-center justify-center">
                  <User size={20} className="text-neon-blue" />
                </div>
                <h3 className="font-display font-bold text-xl text-white">The Developer</h3>
              </div>
              <p className="text-slate-300 leading-relaxed text-base">
                Hey! I&apos;m <span className="text-neon-blue font-semibold">Rajdeep Biswas</span>, a passionate
                software developer and B.Tech CSE (AIML) graduate from{' '}
                <span className="text-neon-purple font-semibold">Brainware University</span> (Class of 2025).
                I specialize in <span className="text-neon-cyan font-semibold">Java Full-Stack development</span> and 
                have a strong, practical command over the <span className="text-neon-blue font-semibold">MERN stack</span>, 
                having built numerous impactful projects across these dynamic technologies.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={2}
              className="glass-card rounded-2xl p-6 border border-neon-purple/10"
            >
              <p className="text-slate-300 leading-relaxed text-base">
                My technical curiosity extends deeply into the realm of Artificial Intelligence. I am highly specialized in 
                <span className="text-neon-cyan font-semibold"> building, training, and exploring</span> cutting-edge 
                <span className="text-neon-blue font-semibold"> AI models</span>, constantly pushing the boundaries of 
                intelligent and data-driven solutions.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={3}
              className="glass-card rounded-2xl p-6 border border-neon-cyan/10"
            >
              <p className="text-slate-300 leading-relaxed text-base">
                Beyond development and AI, I am actively diving into the dynamic field of 
                <span className="text-neon-purple font-semibold"> Cybersecurity</span>. I am passionately learning and 
                exploring modern security principles to understand how to build robust, resilient, and secure digital landscapes.
              </p>
            </motion.div>

            {/* Terminal block */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={4}
              className="bg-dark-900 rounded-2xl p-5 border border-white/5 font-mono text-sm"
            >
              <div className="flex gap-2 mb-3">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="text-slate-500">$ <span className="text-neon-cyan">cat</span> ~/about.json</div>
              <div className="mt-2 text-slate-400">
                <div><span className="text-neon-blue">&quot;name&quot;</span>: <span className="text-neon-cyan">&quot;Rajdeep Biswas&quot;</span>,</div>
                <div><span className="text-neon-blue">&quot;role&quot;</span>: <span className="text-neon-cyan">&quot;Software Developer&quot;</span>,</div>
                <div><span className="text-neon-blue">&quot;focus&quot;</span>: [<span className="text-neon-cyan">&quot;Backend&quot;</span>, <span className="text-neon-cyan">&quot;AI/ML&quot;</span>],</div>
                <div><span className="text-neon-blue">&quot;status&quot;</span>: <span className="text-green-400">&quot;Available ✓&quot;</span></div>
              </div>
            </motion.div>
          </div>

          {/* Right: Stats + Highlights */}
          <div className="space-y-8">
            {/* Stats */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={1}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="glass-card rounded-2xl p-5 border border-white/5 text-center hover:border-neon-blue/20 transition-all duration-300 group"
                  whileHover={{ y: -4, scale: 1.02 }}
                  custom={i}
                >
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="font-display font-black text-3xl gradient-text">{stat.value}</div>
                  <div className="text-slate-400 text-xs mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Highlight cards */}
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                custom={i + 2}
                className={`rounded-2xl p-5 border ${h.border} bg-gradient-to-br ${h.color} flex gap-4 items-start group`}
                whileHover={{ x: 8, scale: 1.01 }}
              >
                <div className={`w-10 h-10 rounded-xl bg-dark-800/50 flex items-center justify-center flex-shrink-0 ${h.iconColor}`}>
                  <h.icon size={20} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white mb-1">{h.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{h.desc}</p>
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
