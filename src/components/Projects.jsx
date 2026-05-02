import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, ExternalLink, Folder } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'ByteBox',
    emoji: '📦',
    description:
      'A full-stack online file sharing web application with secure upload, download, and link-based sharing. Built for speed and simplicity with expiring links and file preview support.',
    tech: ['Java', 'Spring Boot', 'SQL/MySQL', 'OAuth 2.0'],
    tags: ['Full Stack', 'File Storage'],
    color: { primary: '#c9a96e', secondary: '#e8d5a3', glow: 'rgba(201, 169, 110, 0.2)' },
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
    color: { primary: '#64ffda', secondary: '#44c9a8', glow: 'rgba(100, 255, 218, 0.2)' },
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
    tags: ['AI/ML', 'Python'],
    color: { primary: '#ffb7c5', secondary: '#e89aaa', glow: 'rgba(255, 183, 197, 0.2)' },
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
    tags: ['Healthcare', 'Full Stack'],
    color: { primary: '#8892b0', secondary: '#a8b2d1', glow: 'rgba(136, 146, 176, 0.2)' },
    github: 'https://github.com/Rajdeep582/dr.connect.git',
    demo: '#',
  },
];

const tagColors = {
  'Full Stack': 'bg-gold/10 text-gold border-gold/15',
  'File Storage': 'bg-steel/10 text-steel border-steel/15',
  Backend: 'bg-mint/10 text-mint border-mint/15',
  Java: 'bg-orange-500/10 text-orange-400 border-orange-500/15',
  'AI/ML': 'bg-sakura/10 text-sakura border-sakura/15',
  Python: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/15',
  Healthcare: 'bg-steel/10 text-steel-light border-steel/15',
};

const ProjectCard = ({ project }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * 8, y: x * -8 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  }, []);

  return (
    <div
      ref={cardRef}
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
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ boxShadow: `0 0 40px ${project.color.glow}, inset 0 0 40px ${project.color.glow}` }}
      />

      <div
        className="relative flex flex-col h-full rounded-2xl border transition-all duration-500"
        style={{
          background: 'rgba(10, 17, 40, 0.5)',
          backdropFilter: 'blur(20px)',
          borderColor: isHovered ? project.color.primary + '30' : 'rgba(255,255,255,0.04)',
        }}
      >
        <div
          className="h-[2px] w-full rounded-t-2xl"
          style={{ background: `linear-gradient(90deg, ${project.color.primary}, ${project.color.secondary})` }}
        />

        <div className="p-7 flex flex-col flex-1">
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: `${project.color.primary}10`, border: `1px solid ${project.color.primary}20` }}
              >
                {project.emoji}
              </div>
              <div>
                <h3
                  className="font-display font-bold text-xl transition-colors duration-300"
                  style={{ color: isHovered ? project.color.primary : '#ccd6f6' }}
                >
                  {project.title}
                </h3>
                <Folder size={11} className="text-steel/30 mt-0.5" />
              </div>
            </div>
            <div className="flex gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`text-[9px] px-2.5 py-0.5 rounded-full border font-bold font-mono tracking-[0.05em] uppercase transition-all duration-300 ${
                    tagColors[tag] ? tagColors[tag].replace('bg-opacity-5', 'bg-opacity-10 shadow-[0_0_10px_rgba(255,255,255,0.05)]') : 'bg-white/10 text-white/80 border-white/20'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="text-steel/70 text-sm leading-relaxed mb-6 flex-1">{project.description}</p>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md text-steel/60 text-[10px] font-bold font-mono border border-white/10 hover:border-mint/30 hover:text-white transition-all duration-300 bg-void/50 backdrop-blur-sm shadow-sm"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex gap-3 mt-auto">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-bold transition-all duration-300 font-mono tracking-tight"
              style={{ borderColor: project.color.primary + '30', color: project.color.primary }}
              whileHover={{ 
                y: -3, 
                background: `${project.color.primary}10`,
                borderColor: project.color.primary + '80',
                boxShadow: `0 5px 20px ${project.color.primary}20`
              }}
              data-hover="true"
            >
              <GitBranch size={16} />
              GITHUB
            </motion.a>
            {project.demo !== '#' ? (
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-void font-mono tracking-tight shadow-lg"
                style={{ background: `linear-gradient(135deg, ${project.color.primary}, ${project.color.secondary})` }}
                whileHover={{ 
                  y: -3, 
                  boxShadow: `0 10px 30px ${project.color.glow}`,
                  filter: 'brightness(1.1)'
                }}
                data-hover="true"
              >
                <ExternalLink size={16} />
                LIVE DEMO
              </motion.a>
            ) : (
              <div className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-steel/30 bg-white/[0.02] border border-white/[0.04]">
                Coming soon
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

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

      const cards = gridRef.current.children;
      gsap.from(cards, {
        y: 100,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-28 overflow-hidden bg-void/30 backdrop-blur-[2px]"
    >
      {/* Dynamic cinematic environment fade overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-void/80 to-transparent pointer-events-none" style={{ zIndex: 0 }} />
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-mint/20 to-transparent" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-mint/[0.02] blur-[120px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-mint/[0.015] blur-[120px] -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-20">
          <span className="text-mint/60 font-mono text-xs tracking-[0.3em] uppercase mb-4 block">
            02 — Projects
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#ccd6f6] mb-5">
            What I&apos;ve <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint to-neon-blue">Built</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-mint/50 to-transparent mx-auto mb-5" />
          <p className="text-steel/60 max-w-xl mx-auto text-sm">
            A curated selection of projects showcasing problem-solving, clean architecture, and modern tech stacks.
          </p>
        </div>

        <div ref={gridRef} className="grid sm:grid-cols-2 gap-7">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
