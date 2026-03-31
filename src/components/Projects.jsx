import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GitBranch, ExternalLink, Folder } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'ByteBox',
    emoji: '📦',
    description:
      'A full-stack online file sharing web application with secure upload, download, and link-based sharing. Built for speed and simplicity with expiring links and file preview support.',
    tech: ['Java', 'Spring Boot', 'SQL/MySQL', 'OAuth 2.0'],
    tags: ['Full Stack', 'File Storage'],
    color: { primary: '#00d4ff', secondary: '#0ea5e9', glow: 'rgba(0, 212, 255, 0.3)' },
    github: 'https://github.com/Rajdeep582/file-sharing-web-application.git',
    demo: '#',
  },
  {
    id: 2,
    title: 'ClipLink',
    emoji: '🔗',
    description:
      'High-performance URL shortener backend system with analytics tracking, custom aliases, QR code generation, and click-through statistics powered by a RESTful Spring Boot API.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'Redis', 'REST API'],
    tags: ['Backend', 'Java'],
    color: { primary: '#8b5cf6', secondary: '#a855f7', glow: 'rgba(139, 92, 246, 0.3)' },
    github: 'https://github.com/Rajdeep582/ClipLink.git',
    demo: '#',
  },
  {
    id: 3,
    title: 'FilmFinder',
    emoji: '🎬',
    description:
      'AI-powered movie recommendation engine that analyzes user preferences, watch history, and mood to suggest personalized films. Features a sleek OTT-style UI with real-time search.',
    tech: ['Python', 'Streamlit', 'Streamlit Cloud', 'Jupyter Notebook', 'Scikit-learn', 'Pandas', 'NumPy'],
    tags: ['AI/ML', 'Python', 'React'],
    color: { primary: '#06ffa5', secondary: '#34d399', glow: 'rgba(6, 255, 165, 0.3)' },
    github: 'https://github.com/Rajdeep582/FilmFinder.git',
    demo: 'https://find-my-show.streamlit.app/',
  },
  {
    id: 4,
    title: 'Dr.Connect',
    emoji: '🏥',
    description:
      'Comprehensive healthcare appointment booking platform with doctor discovery, slot management, AI chatbot (Neha), Razorpay payment integration, and patient health records.',
    tech: ['React', 'Node.js', 'MongoDB', 'Razorpay', 'Socket.io', 'JWT'],
    tags: ['Healthcare', 'Full Stack', 'AI'],
    color: { primary: '#ff0080', secondary: '#f43f5e', glow: 'rgba(255, 0, 128, 0.3)' },
    github: 'https://github.com/Rajdeep582/dr.connect.git',
    demo: '#',
  },
];

const tagColors = {
  'Full Stack': 'bg-neon-blue/10 text-neon-blue border-neon-blue/20',
  'File Storage': 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  Backend: 'bg-neon-purple/10 text-neon-purple border-neon-purple/20',
  Java: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  'AI/ML': 'bg-neon-cyan/10 text-neon-cyan border-neon-cyan/20',
  Python: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  React: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  Healthcare: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  AI: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
};

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * 10, y: x * -10 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.2s ease',
      }}
      className="project-card group relative flex flex-col rounded-2xl overflow-hidden"
      data-hover="true"
    >
      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ boxShadow: `0 0 50px ${project.color.glow}, inset 0 0 50px ${project.color.glow}20` }}
      />

      {/* Card body */}
      <div
        className="relative flex flex-col h-full rounded-2xl border transition-all duration-500"
        style={{
          background: 'rgba(10, 15, 30, 0.7)',
          backdropFilter: 'blur(20px)',
          borderColor: isHovered ? project.color.primary + '40' : 'rgba(255,255,255,0.06)',
        }}
      >
        {/* Top gradient stripe */}
        <div
          className="h-1 w-full rounded-t-2xl"
          style={{ background: `linear-gradient(90deg, ${project.color.primary}, ${project.color.secondary})` }}
        />

        <div className="p-6 flex flex-col flex-1">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: `${project.color.primary}15`, border: `1px solid ${project.color.primary}30` }}
              >
                {project.emoji}
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white group-hover:transition-colors" style={{ color: isHovered ? project.color.primary : 'white', transition: 'color 0.3s' }}>
                  {project.title}
                </h3>
                <Folder size={12} className="text-slate-500 mt-0.5" />
              </div>
            </div>
            <div className="flex gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`text-xs px-2 py-1 rounded-full border font-medium ${tagColors[tag] || 'bg-white/5 text-white/60 border-white/10'}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2 py-1 rounded-lg bg-dark-900/60 text-slate-400 text-xs font-mono border border-white/5 hover:text-white transition-colors"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mt-auto">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-all duration-300"
              style={{ borderColor: project.color.primary + '30', color: project.color.primary }}
              whileHover={{ y: -2, background: `${project.color.primary}10` }}
              data-hover="true"
            >
              <GitBranch size={15} />
              GitHub
            </motion.a>
            {project.demo !== '#' ? (
              <motion.a
                href={project.demo}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-dark-900"
                style={{ background: `linear-gradient(135deg, ${project.color.primary}, ${project.color.secondary})` }}
                whileHover={{ y: -2, boxShadow: `0 0 20px ${project.color.glow}` }}
                data-hover="true"
              >
                <ExternalLink size={15} />
                Live Demo
              </motion.a>
            ) : (
              <div className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-slate-500 bg-white/5 border border-white/5">
                Coming soon live
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="projects" ref={ref} className="relative py-24 bg-dark-900 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent" />
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-neon-blue/3 blur-[100px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-neon-purple/3 blur-[100px] -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-neon-purple font-mono text-sm tracking-widest uppercase mb-3 block">
            02. Projects
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            What I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full mb-4" />
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            A curated selection of projects showcasing problem-solving, clean architecture, and modern tech stacks.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
