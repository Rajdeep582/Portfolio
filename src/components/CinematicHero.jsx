import { useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { GitBranch, Link, ArrowDown, Mail, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CinematicHero = () => {
  const pinRef = useRef(null);
  
  // Sequence layers
  const introLayerRef = useRef(null);
  const nameLayerRef = useRef(null);
  const titleLayerRef = useRef(null);
  const ctaLayerRef = useRef(null);
  
  // Decorative elements
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Initial states for 3D fly-through effect
      gsap.set(introLayerRef.current, { opacity: 1, scale: 1 });
      gsap.set(nameLayerRef.current, { opacity: 0, scale: 0.2, filter: 'blur(10px)' });
      gsap.set(titleLayerRef.current, { opacity: 0, scale: 0.2, filter: 'blur(10px)' });
      gsap.set(ctaLayerRef.current, { opacity: 0, y: 50 });
      gsap.set(ring1Ref.current, { opacity: 0.2, scale: 0.8, rotateX: 60, rotateY: 20 });
      gsap.set(ring2Ref.current, { opacity: 0.1, scale: 1.2, rotateX: 70, rotateY: -20 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: true, // Native, instantaneous sync with Lenis
          anticipatePin: 1,
        },
      });

      // Ambient ring rotation
      gsap.to(ring1Ref.current, {
        rotateZ: 360,
        scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.5 }
      });
      gsap.to(ring2Ref.current, {
        rotateZ: -360,
        scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.5 }
      });

      // Phase 1: Intro flies past camera
      tl.to(introLayerRef.current, { opacity: 0, scale: 4, filter: 'blur(20px)', duration: 1.5, ease: 'power2.in', force3D: true }, 0);
      tl.to(ring1Ref.current, { scale: 3, opacity: 0.5, duration: 2, force3D: true }, 0);
      
      // Phase 2: Name arrives from depth
      tl.to(nameLayerRef.current, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 2, ease: 'power2.out', force3D: true }, 0.5)
        .to(ring2Ref.current, { scale: 2, opacity: 0.3, duration: 2, force3D: true }, 0.5);
        
      // Phase 3: Name flies past, Titles arrive
      tl.to(nameLayerRef.current, { opacity: 0, scale: 3, filter: 'blur(15px)', duration: 2, ease: 'power2.in', force3D: true }, 3)
        .to(titleLayerRef.current, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 2, ease: 'power2.out', force3D: true }, 3.5);

      // Phase 4: CTAs and Socials appear
      tl.to(ctaLayerRef.current, { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', force3D: true }, 5)
        .to(ring1Ref.current, { scale: 1.5, opacity: 0.1, duration: 2, force3D: true }, 5);

      // Phase 5: Settle for unpin (85% - 100%)
      tl.to(titleLayerRef.current, { y: -30, duration: 1, force3D: true }, 7.5)
        .to(ctaLayerRef.current, { y: -30, duration: 1, force3D: true }, 7.5);
    });

    // Mobile specific cinematic timeline
    mm.add("(max-width: 767px)", () => {
      gsap.set(introLayerRef.current, { opacity: 1, scale: 1 });
      gsap.set([nameLayerRef.current, titleLayerRef.current], { opacity: 0, scale: 0.8 });
      gsap.set(ctaLayerRef.current, { opacity: 0, y: 30 });
      gsap.set([ring1Ref.current, ring2Ref.current], { opacity: 0.1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: '+=250%',
          pin: true,
          scrub: true,
        },
      });

      tl.to(introLayerRef.current, { opacity: 0, scale: 2, duration: 1, force3D: true }, 0)
        .to(nameLayerRef.current, { opacity: 1, scale: 1, duration: 1.5, force3D: true }, 0.5)
        .to(nameLayerRef.current, { opacity: 0, y: -50, duration: 1, force3D: true }, 2.5)
        .to(titleLayerRef.current, { opacity: 1, scale: 1, duration: 1.5, force3D: true }, 3)
        .to(ctaLayerRef.current, { opacity: 1, y: 0, duration: 1, force3D: true }, 4)
        .to([titleLayerRef.current, ctaLayerRef.current], { y: -20, duration: 0.5, force3D: true }, 5);
    });

    return () => mm.revert();
  }, []);

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth',
      });
    }
  }, []);

  return (
    <section
      id="home"
      ref={pinRef}
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
      style={{ perspective: '1000px' }} // Perspective for 3D depth
    >
      {/* Decorative 3D Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 2 }}>
        <div ref={ring1Ref} className="w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full border border-mint/20 shadow-[0_0_50px_rgba(100,255,218,0.1)_inset] opacity-20 scale-75" />
        <div ref={ring2Ref} className="absolute w-[80vw] h-[80vw] max-w-[1000px] max-h-[1000px] rounded-full border border-neon-blue/10 shadow-[0_0_80px_rgba(0,212,255,0.05)_inset] opacity-10 scale-125" />
      </div>

      {/* Layer 1: Intro (Initial state) */}
      <div ref={introLayerRef} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" style={{ zIndex: 10 }}>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-mint to-transparent mb-6 opacity-50" />
        <span className="text-[10px] sm:text-xs font-mono tracking-[0.5em] text-mint uppercase">
          System Initialization
        </span>
        <div className="mt-8 flex flex-col items-center gap-2">
          <span className="text-xs font-mono text-steel/40">Scroll to begin</span>
          <ArrowDown size={16} className="text-steel/40 animate-bounce" />
        </div>
      </div>

      {/* Layer 2: Name Reveal */}
      <div ref={nameLayerRef} className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 scale-[0.5] blur-md" style={{ zIndex: 11, transformStyle: 'preserve-3d' }}>
        <div className="text-center">
          <h1 className="font-display font-black leading-[0.9] tracking-tighter">
            <span className="block text-6xl sm:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-white to-[#a8b2d1]">
              Rajdeep
            </span>
            <span className="block text-6xl sm:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-mint to-neon-blue mt-2" style={{ filter: 'drop-shadow(0 0 30px rgba(100,255,218,0.3))' }}>
              Biswas
            </span>
          </h1>
        </div>
      </div>

      {/* Layer 3: Title & CTA */}
      <div ref={titleLayerRef} className="absolute inset-0 flex flex-col items-center justify-center pt-20 opacity-0 scale-[0.2] blur-sm" style={{ zIndex: 12 }}>
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-mint/20 bg-mint/5 text-mint text-xs font-mono mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-neon-blue animate-pulse shadow-[0_0_10px_#00d4ff]" />
          Available for opportunities
        </div>

        <div className="text-2xl sm:text-3xl lg:text-5xl font-light text-white mb-6 h-16 flex items-center justify-center">
          <TypeAnimation
            sequence={[
              'Backend Engineer', 2000,
              'AI Integration Specialist', 2000,
              'Cybersecurity Enthusiast', 2000,
              'Building Digital Systems', 2000,
            ]}
            repeat={Infinity}
            cursor={true}
            className="bg-clip-text text-transparent bg-gradient-to-r from-white via-steel-light to-steel"
          />
        </div>
        
        <p className="text-steel/60 text-sm sm:text-base font-mono tracking-wider max-w-lg text-center px-4">
          "Observation is the solution of all problems."
        </p>

        {/* CTAs */}
        <div ref={ctaLayerRef} className="flex flex-col items-center mt-12 gap-8 w-full px-4 opacity-0 translate-y-12">
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <motion.button 
              onClick={() => scrollTo('projects')}
              className="group relative px-10 py-4 rounded-full font-mono text-sm tracking-[0.2em] text-void bg-mint overflow-hidden shadow-[0_0_20px_rgba(100,255,218,0.2)]"
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(100,255,218,0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 font-black flex items-center gap-2">
                VIEW SYSTEMS <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.button>
            
            <motion.button 
              onClick={() => scrollTo('contact')}
              className="px-10 py-4 rounded-full font-mono text-sm tracking-[0.2em] text-mint border-2 border-mint/40 hover:border-mint/80 bg-mint/5 hover:bg-mint/10 backdrop-blur-sm transition-all duration-300"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(100,255,218,0.15)' }}
              whileTap={{ scale: 0.95 }}
            >
              INITIATE CONTACT
            </motion.button>
          </div>

          {/* Socials */}
          <div className="flex gap-6 mt-4">
            {[
              { icon: GitBranch, href: 'https://github.com/Rajdeep582', label: 'GitHub' },
              { icon: Link, href: 'https://www.hackerrank.com/profile/Rajdeep_01', label: 'HackerRank' },
              { icon: Mail, href: 'mailto:brajdeep029@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a 
                key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="text-steel hover:text-mint transition-colors relative group"
                whileHover={{ y: -4 }}
              >
                <Icon size={20} />
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-mint opacity-0 group-hover:opacity-100 transition-opacity">
                  {label}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default CinematicHero;
