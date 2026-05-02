import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STAR_COUNT = 8000;
const NEBULA_DUST_COUNT = 50;

const AtmosphericBackground = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  
  const moonRef = useRef(null);
  const skyRef = useRef(null);
  const mtnBackRef = useRef(null);
  const mtnMidRef = useRef(null);
  const mtnFrontRef = useRef(null);
  
  // Fog Layers
  const fogBackRef = useRef(null);
  const fogMidRef = useRef(null);
  const fogFrontRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    // 1. Static Background Stars (Deep field)
    const staticStars = Array.from({ length: 1500 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 1.5 + 0.2,
      opacity: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.8 ? '#64ffda' : '#ffffff'
    }));

    // 2. Optimized 3D Fly-through Stars
    const stars = Array.from({ length: 2500 }, () => {
      const type = Math.random() > 0.99 ? 'meteor' : 'star';
      const z = Math.random() * 2000;
      return {
        x: (Math.random() - 0.5) * 15000, 
        y: (Math.random() - 0.5) * 15000,
        z: z,
        size: type === 'meteor' ? Math.random() * 10 + 6 : Math.random() * 3 + 1.2,
        opacity: Math.random() * 0.7 + 0.3,
        color: type === 'meteor' ? '#ffffff' : (Math.random() > 0.7 ? '#64ffda' : (Math.random() > 0.85 ? '#00d4ff' : '#ffffff')),
        type,
        speedFactor: Math.random() * 0.7 + 0.3
      };
    });

    // 3. Nebula Dust
    const dust = Array.from({ length: 45 }, () => ({
      x: (Math.random() - 0.5) * 5000,
      y: (Math.random() - 0.5) * 5000,
      z: Math.random() * 2000,
      size: Math.random() * 600 + 300,
      color: Math.random() > 0.5 ? 'rgba(100, 255, 218, 0.04)' : 'rgba(0, 212, 255, 0.03)',
    }));

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const currentScrollY = window.scrollY;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      const delta = Math.abs(currentScrollY - lastScrollY);
      scrollVelocity += (delta * 0.4 - scrollVelocity) * 0.1; 
      lastScrollY = currentScrollY;

      const moveAmount = scrollVelocity + 0.15;

      // 1. Draw Nebula Dust
      dust.forEach((d) => {
        d.z -= moveAmount * 0.2;
        if (d.z <= 0) d.z = 2000;
        const scale = 1400 / (d.z || 1);
        const px = centerX + d.x * scale;
        const py = centerY + d.y * scale;
        const pSize = d.size * scale;
        if (px + pSize > 0 && px - pSize < window.innerWidth && py + pSize > 0 && py - pSize < window.innerHeight) {
          const grad = ctx.createRadialGradient(px, py, 0, px, py, pSize);
          grad.addColorStop(0, d.color);
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, pSize, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 2. Draw Static Deep-Field Stars
      staticStars.forEach((s) => {
        ctx.globalAlpha = s.opacity;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Draw 3D Fly-through Stars (Enhanced visibility with multi-pass drawing)
      stars.forEach((s) => {
        s.z -= moveAmount * s.speedFactor;
        if (s.z <= 0) {
          s.z = 2000;
          s.x = (Math.random() - 0.5) * 15000;
          s.y = (Math.random() - 0.5) * 15000;
        }

        const scale = 1400 / (s.z || 1); 
        const px = centerX + s.x * scale;
        const py = centerY + s.y * scale;
        const pSize = Math.max(1.5, s.size * scale); // Increased min size

        if (px >= -100 && px <= window.innerWidth + 100 && py >= -100 && py <= window.innerHeight + 100) {
          const pulse = s.type === 'star' ? (Math.sin(Date.now() * 0.005 + s.x) * 0.3 + 0.7) : 1;
          const alpha = Math.min(1, s.opacity * (1.3 - s.z / 2000) * pulse);
          
          ctx.fillStyle = s.color;
          
          if (s.type === 'meteor') {
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.rect(px - pSize/2, py - pSize/2, pSize, pSize * 0.5);
            ctx.fill();
          } else {
            // Core
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(px, py, pSize, 0, Math.PI * 2);
            ctx.fill();

            // Simple Glow (Multi-pass instead of radial gradient for speed)
            ctx.globalAlpha = alpha * 0.3;
            ctx.beginPath();
            ctx.arc(px, py, pSize * 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(animate);
    };
    animate();

    const ctxGSAP = gsap.context(() => {
      // 1. Moon Animation: Sinks gracefully (Ends within first 30% of page)
      gsap.to(moonRef.current, {
        y: 600, 
        x: -80, 
        scale: 0.7, 
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: '30% top', // Slower descent
          scrub: true,
        }
      });

      // 2. Main Environment Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      tl.to(skyRef.current, { y: 150, force3D: true }, 0);
      tl.to(mtnBackRef.current, { y: -100, scale: 1.1, transformOrigin: 'bottom center', ease: 'none', force3D: true }, 0);
      tl.to(fogBackRef.current, { y: -80, ease: 'none', force3D: true }, 0);
      tl.to(mtnMidRef.current, { y: -300, scale: 1.3, rotation: 1, transformOrigin: 'bottom right', ease: 'power2.inOut', force3D: true }, 0);
      tl.to(fogMidRef.current, { y: -250, scale: 1.4, ease: 'none', force3D: true }, 0);
      tl.to(mtnFrontRef.current, { y: -600, scale: 1.8, rotation: -2, transformOrigin: 'bottom left', ease: 'power2.in', force3D: true }, 0);
      tl.to(fogFrontRef.current, { y: -500, scale: 2.5, ease: 'none', force3D: true }, 0);
    }, containerRef);
    
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
      ctxGSAP.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: -1 }}>
      {/* 1. Interstellar Sky (Lighter, more vibrant Indigo/Purple) */}
      <div ref={skyRef} className="absolute inset-0 bg-gradient-to-b from-[#0a1128] via-[#1a1f3c] to-[#05081a] will-change-transform" />
      
      {/* 2. Majestic Moon & Cosmic Nebulae */}
      <div ref={moonRef} className="absolute top-[8%] left-[12%] w-[200px] h-[200px] pointer-events-none will-change-transform" style={{ zIndex: 3 }}>
        {/* Glowing Aura */}
        <div className="absolute inset-[-100%] rounded-full opacity-60" 
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)', filter: 'blur(40px)' }} 
        />
        {/* Moon Body */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white via-[#f0f4f8] to-[#d1d9e6] shadow-[0_0_80px_rgba(255,255,255,0.3)]" />
        {/* Surface Detail (Craters/Marks) */}
        <div className="absolute top-[20%] left-[30%] w-6 h-6 rounded-full bg-black/20 blur-[2px]" />
        <div className="absolute top-[50%] left-[50%] w-10 h-10 rounded-full bg-black/20 blur-[3px]" />
        <div className="absolute top-[40%] left-[20%] w-4 h-4 rounded-full bg-black/15 blur-[1px]" />
        <div className="absolute top-[70%] left-[40%] w-8 h-8 rounded-full bg-black/20 blur-[4px]" />
        <div className="absolute top-[30%] left-[60%] w-5 h-5 rounded-full bg-black/15 blur-[2px]" />
        <div className="absolute top-[60%] left-[25%] w-3 h-3 rounded-full bg-black/20 blur-[1px]" />
      </div>

      <div className="absolute top-[-10%] left-[-10%] w-[100vw] h-[100vw] rounded-full mix-blend-screen opacity-40 animate-pulse"
        style={{
          background: 'radial-gradient(circle, rgba(100,255,218,0.25) 0%, transparent 70%)',
          filter: 'blur(150px)',
        }}
      />
      <div className="absolute bottom-[-10%] right-[-10%] w-[90vw] h-[90vw] rounded-full mix-blend-screen opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)',
          filter: 'blur(150px)',
        }}
      />
      <div className="absolute top-[30%] right-[10%] w-[60vw] h-[60vw] rounded-full mix-blend-overlay opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(138,43,226,0.15) 0%, transparent 70%)',
          filter: 'blur(120px)',
        }}
      />

      {/* 3. Back Mountains (Massive, distant) */}
      <div ref={mtnBackRef} className="absolute bottom-0 left-0 w-full h-[70vh] flex items-end will-change-transform" style={{ zIndex: 4 }}>
        <svg viewBox="0 0 1920 600" preserveAspectRatio="none" className="w-full h-full text-[#040816]">
          <path d="M0,600 L0,300 Q150,200 300,250 T600,150 T900,250 T1300,100 T1700,200 L1920,150 L1920,600 Z" fill="currentColor" />
          <path d="M0,600 L0,350 Q200,250 400,300 T800,200 T1200,280 T1600,150 L1920,200 L1920,600 Z" fill="currentColor" />
        </svg>
      </div>
      
      {/* Back Fog */}
      <div ref={fogBackRef} className="absolute bottom-0 left-0 w-full h-[60vh] will-change-transform" style={{
        background: 'linear-gradient(0deg, rgba(5,10,31,0.2) 0%, rgba(5,10,31,0.1) 40%, transparent 100%)',
      }} />

      {/* 4. Mid Mountains (Jagged, majestic) */}
      <div ref={mtnMidRef} className="absolute bottom-[-10vh] left-[-5vw] w-[110vw] h-[65vh] flex items-end will-change-transform" style={{ zIndex: 5 }}>
        <svg viewBox="0 0 1920 600" preserveAspectRatio="none" className="w-full h-full text-[#030612]">
          <path d="M0,600 L0,400 L150,250 L250,300 L450,150 L550,220 L750,100 L950,300 L1150,150 L1350,250 L1600,50 L1800,200 L1920,100 L1920,600 Z" fill="currentColor" />
        </svg>
      </div>
      
      {/* Mid Fog */}
      <div ref={fogMidRef} className="absolute bottom-0 left-0 w-full h-[50vh] will-change-transform" style={{
        background: 'linear-gradient(0deg, rgba(3,5,15,0.15) 0%, rgba(3,5,15,0.05) 50%, transparent 100%)',
      }} />

      {/* 5. Front Mountains (Dark, imposing silhouettes) */}
      <div ref={mtnFrontRef} className="absolute bottom-[-15vh] left-[-5vw] w-[110vw] h-[55vh] flex items-end will-change-transform" style={{ zIndex: 6 }}>
        <svg viewBox="0 0 1920 500" preserveAspectRatio="none" className="w-full h-full text-[#010205]">
          <path d="M0,500 L0,250 Q200,150 400,300 T900,100 T1400,250 L1920,50 L1920,500 Z" fill="currentColor" />
        </svg>
      </div>
      
      {/* Front Fog & Base Gradient */}
      <div ref={fogFrontRef} className="absolute bottom-0 left-0 w-full h-[40vh]" style={{
        background: 'linear-gradient(0deg, #030014 0%, rgba(3,0,20,0.8) 60%, transparent 100%)',
      }} />

      {/* 6. Moving Atmospheric Smoke/Clouds (CSS Animation) */}
      <div className="absolute inset-0 opacity-20 mix-blend-screen pointer-events-none overflow-hidden flex" style={{ zIndex: 1 }}>
        <div className="w-[200%] h-full animate-shimmer" style={{
          backgroundImage: 'radial-gradient(ellipse at center, rgba(100,255,218,0.15) 0%, transparent 50%), radial-gradient(ellipse at bottom left, rgba(0,212,255,0.1) 0%, transparent 50%)',
          backgroundSize: '100vw 100vh'
        }} />
      </div>

      {/* 7. Canvas Particles (3D Starfield) */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 2, opacity: 1 }} />

      {/* 8. Film Grain Texture */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" style={{ zIndex: 3, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
    </div>
  );
};

export default AtmosphericBackground;
