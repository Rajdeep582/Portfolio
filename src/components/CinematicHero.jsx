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
          end: '+=380%', 
          pin: true,
          scrub: true,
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

      // Phase 1: Intro flies past camera (0 - 2)
      tl.to(introLayerRef.current, { opacity: 0, scale: 5, filter: 'blur(30px)', duration: 2, ease: 'power2.in', force3D: true }, 0);
      tl.to(ring1Ref.current, { scale: 4, opacity: 0.6, duration: 2.5, force3D: true }, 0);
      
      // Phase 2: Name arrives from depth (1.5 - 5)
      tl.to(nameLayerRef.current, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 3.5, ease: 'power2.out', force3D: true }, 1.5)
        .to(ring2Ref.current, { scale: 2, opacity: 0.4, duration: 3.5, force3D: true }, 1.5);
        
      // Phase 3: Name flies past, Titles arrive (5 - 8.5)
      tl.to(nameLayerRef.current, { opacity: 0, scale: 5, filter: 'blur(20px)', duration: 3, ease: 'power2.in', force3D: true }, 5.5)
        .to(titleLayerRef.current, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 3, ease: 'power2.out', force3D: true }, 6.5);

      // Phase 4: CTAs appear (8.5 - 10.5)
      tl.to(ctaLayerRef.current, { opacity: 1, y: 0, duration: 2, ease: 'power3.out', force3D: true }, 9.5)
        .to(ring1Ref.current, { scale: 1.2, opacity: 0.1, duration: 2, force3D: true }, 9.5);

      // Phase 5: WARP SPEED TRANSITION (10.5 - 13)
      tl.to(titleLayerRef.current, { scale: 10, opacity: 0, filter: 'blur(30px)', y: -80, duration: 2.5, ease: 'power2.in', force3D: true }, 11.5)
        .to(ctaLayerRef.current, { scale: 8, opacity: 0, filter: 'blur(20px)', y: 80, duration: 2.5, ease: 'power2.in', force3D: true }, 11.5)
        .to(ring1Ref.current, { scale: 15, opacity: 0, duration: 2.5, ease: 'power2.in', force3D: true }, 11.5)
        .to(ring2Ref.current, { scale: 20, opacity: 0, duration: 2.5, ease: 'power2.in', force3D: true }, 12);
    });

    // Mobile specific cinematic timeline
    mm.add("(max-width: 767px)", () => {
      gsap.set(introLayerRef.current, { opacity: 1, scale: 1 });
      gsap.set([nameLayerRef.current, titleLayerRef.current], { opacity: 0, scale: 0.8, filter: 'blur(10px)' });
      gsap.set(ctaLayerRef.current, { opacity: 0, y: 30 });
      gsap.set([ring1Ref.current, ring2Ref.current], { opacity: 0.1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: '+=280%',
          pin: true,
          scrub: true,
        },
      });

      tl.to(introLayerRef.current, { opacity: 0, scale: 3, duration: 1.5, force3D: true }, 0)
        .to(nameLayerRef.current, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 2, force3D: true }, 0.5)
        .to(nameLayerRef.current, { opacity: 0, scale: 3, duration: 1.5, force3D: true }, 2.5)
        .to(titleLayerRef.current, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 2, force3D: true }, 3)
        .to(ctaLayerRef.current, { opacity: 1, y: 0, duration: 1.5, force3D: true }, 4.5)
        .to([titleLayerRef.current, ctaLayerRef.current], { scale: 8, opacity: 0, duration: 2, ease: 'power2.in', force3D: true }, 6.5);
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
      className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-transparent"
      style={{ perspective: '1000px' }} // Perspective for 3D depth
    >
      {/* Central Atmospheric Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] opacity-30"
          style={{
            background: 'radial-gradient(circle at center, rgba(100,255,218,0.1) 0%, rgba(5,10,31,0.2) 40%, transparent 70%)',
            filter: 'blur(80px)'
          }}
        />
      </div>
      {/* Decorative 3D Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 2 }}>
        <div ref={ring1Ref} className="w-[80vw] h-[80vw] sm:w-[60vw] sm:h-[60vw] max-w-[800px] max-h-[800px] rounded-full border border-mint/20 shadow-[0_0_50px_rgba(100,255,218,0.1)_inset] opacity-20 scale-75" />
        <div ref={ring2Ref} className="absolute w-[100vw] h-[100vw] sm:w-[80vw] sm:h-[80vw] max-w-[1000px] max-h-[1000px] rounded-full border border-neon-blue/10 shadow-[0_0_80px_rgba(0,212,255,0.05)_inset] opacity-10 scale-125" />
      </div>

      {/* Layer 1: Intro (Initial state) */}
      <div ref={introLayerRef} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" style={{ zIndex: 10 }}>
        {/* Intentionally blank for a cleaner cinematic transition */}
      </div>

      {/* Layer 2: Name Reveal */}
      <div ref={nameLayerRef} className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 scale-[0.5]" style={{ zIndex: 11, transformStyle: 'preserve-3d' }}>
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
      <div ref={titleLayerRef} className="absolute inset-0 flex flex-col items-center justify-center pt-20 opacity-0 scale-[0.2]" style={{ zIndex: 12 }}>
        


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
          <div className="flex justify-center">
            <motion.button 
              onClick={() => scrollTo('projects')}
              className="group relative px-10 py-4 rounded-full font-mono text-sm tracking-[0.2em] text-void bg-mint overflow-hidden shadow-[0_0_20px_rgba(100,255,218,0.2)]"
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(100,255,218,0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 font-black flex items-center gap-2 uppercase">
                Explore Systems <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.button>
          </div>

          {/* Socials - Smaller and more subtle */}
          <div className="flex gap-8 mt-4">
            {[
              { icon: GitBranch, href: 'https://github.com/Rajdeep582', label: 'GitHub' },
              { icon: Link, href: 'https://www.hackerrank.com/profile/Rajdeep_01', label: 'HackerRank' },
              { icon: Mail, href: 'mailto:brajdeep029@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a 
                key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="text-steel/40 hover:text-mint transition-all duration-300"
                whileHover={{ y: -3, scale: 1.1 }}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default CinematicHero;
