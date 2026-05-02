import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, Cpu, Globe, Rocket, Heart, Sparkles, BookOpen } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const IconLeetCode = ({ size, style }) => (
  <svg width={size} height={size} style={style} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.11 1.365-.642v-2.18c0-.39-.156-.78-.468-1.053l-3.594-3.542c-.896-.897-2.13-1.403-3.393-1.403s-2.497.506-3.393 1.403L2.14 10.966a4.57 4.57 0 00-1.365 3.275c0 1.25.507 2.497 1.365 3.394l5.446 5.485c.896.897 2.13 1.403 3.393 1.403s2.497-.506 3.393-1.403l3.594-3.542c.312-.273.468-.663.468-1.053v-2.18c0-.752-.852-1.157-1.365-.642z" />
  </svg>
);

const IconHackerRank = ({ size, style }) => (
  <svg width={size} height={size} style={style} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0l12 12-12 12L0 12 12 0zM7.29 14.71h1.42v-3.71h6.58v3.71h1.42V9.29h-1.42v4H8.71v-4H7.29v5.42z" />
  </svg>
);

const milestones = [
  {
    year: '2003',
    icon: Heart,
    color: '#ffb7c5',
    title: 'The Beginning',
    subtitle: 'Born on 1st June, 2003',
    description:
      'Every great story has a beginning. On this day, a curious mind entered the world — one that would grow to find meaning, purpose, and passion in the language of computers and code.',
    tags: ['Kolkata, India', 'Origin Story'],
  },
  {
    year: '2019',
    icon: GraduationCap,
    color: '#64ffda',
    title: 'Secondary Education — Class X',
    subtitle: 'WBBSE · 79.78% · May 2019',
    description:
      'Completed the Secondary Board Examination (10th Grade) under WBBSE with a strong score of 79.78%. This milestone marked the foundation of academic discipline, building a structured approach to learning and problem-solving.',
    tags: ['WBBSE', '10th Grade', '79.78%', 'Passed'],
  },
  {
    year: '2021',
    icon: BookOpen,
    color: '#8892b0',
    title: 'Higher Secondary — Class XII',
    subtitle: 'PCM · 78.21% · June 2021',
    description:
      'Successfully completed the Higher Secondary Examination (12th Grade) in PCM — Physics, Chemistry, and Mathematics. Scored 78.21%, reinforcing logical reasoning and analytical thinking that became core to engineering studies.',
    tags: ['PCM', '78.21%', 'Science Stream'],
  },
  {
    year: '2021',
    icon: Code2,
    color: '#64ffda',
    title: 'B.Tech CSE (AI & ML) — Enrolled',
    subtitle: 'Brainware University · August 2021',
    description:
      'Embarked on a transformative four-year journey in Computer Science & Engineering with specialization in Artificial Intelligence & Machine Learning at Brainware University, Kolkata. Dove deep into CS fundamentals — DSA, DBMS, OOP, Networking, and Operating Systems — while simultaneously exploring real-world technologies across Java, Python, React, Spring Boot, and more.',
    tags: ['B.Tech CSE', 'AI & ML', 'Brainware University', '2021–2025'],
  },
  {
    year: '2022–2025',
    icon: Cpu,
    color: '#00d4ff',
    title: 'Competitive Programming & Certifications',
    subtitle: 'LeetCode · HackerRank Achievements',
    description:
      'Sharpened problem-solving skills with 340+ questions solved on LeetCode, consistently practising Data Structures and Algorithms. On HackerRank, earned a Gold Badge in Java and Silver Badges in C, Python, and SQL — along with official Certificates in SQL and Software Engineering internship tracks.',
    tags: ['340+ LeetCode', 'Gold Badge Java', 'Silver: C · Python · SQL', 'HackerRank Certified'],
    links: [
      { label: 'LeetCode', href: 'https://leetcode.com/u/Kiyotaka_Ayanokoji_01/', icon: IconLeetCode },
      { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/Rajdeep_01', icon: IconHackerRank },
    ],
  },
  {
    year: '2022–25',
    icon: Rocket,
    color: '#64ffda',
    title: 'Building Real-World Projects',
    subtitle: 'ByteBox · ClipLink · FilmFinder · Dr.Connect',
    description:
      'Translated knowledge into impact by building production-grade applications across multiple technology domains. From full-stack file sharing platforms and Spring Boot URL shorteners to AI-driven movie recommendations and a full healthcare booking system with payments and AI chatbot — each project strengthened engineering intuition and product thinking.',
    tags: ['Full Stack', 'Spring Boot', 'AI/ML', 'React', 'Node.js', 'MongoDB'],
  },
  {
    year: '2025',
    icon: Globe,
    color: '#64ffda',
    title: 'Graduation — B.Tech CSE',
    subtitle: 'Brainware University · July 2025',
    description:
      'Four years of curiosity, code, and growth culminating in a Bachelor of Technology in Computer Science & Engineering (AI & ML). Armed with deep technical skills, a portfolio of real-world projects, and an unwavering drive to build solutions that matter — ready to enter the industry and make a mark.',
    tags: ['B.Tech Graduate', 'CSE – AI & ML', 'July 2025', 'Milestone'],
  },
  {
    year: '∞',
    icon: Sparkles,
    color: '#ffb7c5',
    title: 'The Journey Continues',
    subtitle: 'Growth · Contribution · Purpose',
    description:
      'The horizon of learning has no boundary. The goal is not just to write better code, but to build systems that endure, solve problems that matter, and grow as a thinker. Seeking mastery through consistency, clarity through observation, and peace through purposeful work.',
    tags: ['Open Source', 'Innovation', 'Mindful Growth', 'Make an Impact'],
  },
];

const Journey = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const timelineLineRef = useRef(null);
  const milestonesRef = useRef([]);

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

      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 40%',
              end: 'bottom 60%',
              scrub: 1,
            },
          }
        );
      }

      milestonesRef.current.forEach((el, i) => {
        if (!el) return;
        const isLeft = i % 2 === 0;
        gsap.from(el, {
          x: isLeft ? -80 : 80,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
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
      id="journey"
      ref={sectionRef}
      className="relative py-28 overflow-hidden bg-void/30 backdrop-blur-[2px]"
    >
      {/* Dynamic cinematic environment fade overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-void/80 to-transparent pointer-events-none" style={{ zIndex: 0 }} />
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-mint/20 to-transparent" />
      <div className="section-divider absolute bottom-0 left-0 w-full" />
      <div className="absolute -right-40 top-1/4 w-[400px] h-[400px] rounded-full bg-mint/[0.02] blur-[100px]" />
      <div className="absolute -left-40 bottom-1/4 w-[400px] h-[400px] rounded-full bg-mint/[0.02] blur-[100px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-20">
          <span className="text-mint/60 font-mono text-xs tracking-[0.3em] uppercase mb-4 block">
            04 — Milestone
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#ccd6f6] mb-5">
            Life <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint to-neon-blue">Journey</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-mint/50 to-transparent mx-auto" />
        </div>

        <div className="relative">
          {/* Central line */}
          <div
            ref={timelineLineRef}
            className="absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 hidden sm:block origin-top"
            style={{
              background: 'linear-gradient(180deg, #c9a96e, #64ffda, #ffb7c5, #8892b0, #c9a96e, #64ffda, #ffb7c5)',
            }}
          />

          {/* Mobile line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-[1px] sm:hidden"
            style={{
              background: 'linear-gradient(180deg, #c9a96e, #64ffda, #ffb7c5, #8892b0, #c9a96e)',
            }}
          />

          <div className="space-y-16">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={m.year + m.title}
                  ref={(el) => (milestonesRef.current[i] = el)}
                  className={`relative flex items-start gap-6 sm:gap-0 ${
                    isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* Card */}
                  <div className={`pl-14 sm:pl-0 flex-1 ${isLeft ? 'sm:pr-14 sm:text-right' : 'sm:pl-14'}`}>
                    <motion.div
                      className="glass-card rounded-2xl p-6 border border-white/[0.04] group"
                      whileHover={{
                        scale: 1.01,
                        borderColor: m.color + '25',
                        boxShadow: `0 0 30px ${m.color}10`,
                      }}
                      style={{ transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)' }}
                    >
                      <div className={`flex items-center gap-2 mb-3 ${isLeft ? 'sm:justify-end' : ''}`}>
                        <span
                          className="px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider"
                          style={{ background: m.color + '12', color: m.color }}
                        >
                          {m.year}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-[17px] text-[#ccd6f6] mb-1">
                        {m.title}
                      </h3>
                      <p className="text-sm font-medium mb-3" style={{ color: m.color, opacity: 0.7 }}>
                        {m.subtitle}
                      </p>
                      <p className="text-xs sm:text-[13px] text-steel/60 leading-relaxed mb-4">{m.description}</p>
                      <div className={`flex flex-wrap gap-1.5 ${isLeft ? 'sm:justify-end' : ''}`}>
                        {m.tags.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 text-[10px] rounded-md font-mono tracking-wider"
                            style={{ background: m.color + '08', color: m.color, border: `1px solid ${m.color}15`, opacity: 0.8 }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      {m.links && (
                        <div className={`mt-4 flex flex-wrap gap-3 ${isLeft ? 'sm:justify-end' : ''}`}>
                          {m.links.map((lnk) => (
                            <a
                              key={lnk.href}
                              href={lnk.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-steel/60 hover:text-[#ccd6f6] transition-colors px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.06]"
                              style={{ border: `1px solid ${m.color}18` }}
                            >
                              <lnk.icon size={13} style={{ color: m.color }} />
                              <span style={{ color: m.color }}>{lnk.label}</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </div>

                  {/* Center icon */}
                  <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 flex-shrink-0 z-10">
                    <motion.div
                      className="w-12 h-12 rounded-full flex items-center justify-center border"
                      style={{
                        background: `radial-gradient(circle, ${m.color}15, #030014)`,
                        borderColor: m.color + '40',
                        boxShadow: `0 0 20px ${m.color}20`,
                      }}
                      whileHover={{ scale: 1.15, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <m.icon size={18} style={{ color: m.color }} />
                    </motion.div>
                  </div>

                  <div className="hidden sm:block flex-1" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
