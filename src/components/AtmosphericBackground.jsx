import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PARTICLE_COUNT = 80;

const AtmosphericBackground = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  
  // Environment Layers
  const skyRef = useRef(null);
  const mtnBackRef = useRef(null);
  const mtnMidRef = useRef(null);
  const mtnFrontRef = useRef(null);
  
  // Fog Layers
  const fogBackRef = useRef(null);
  const fogMidRef = useRef(null);
  const fogFrontRef = useRef(null);

  useEffect(() => {
    // -------------------------------------------
    // Canvas Particles (Subtle Atmospheric Dust)
    // -------------------------------------------
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5 - 0.2, // Drift slightly up
      opacity: Math.random() * 0.4 + 0.1,
      color: Math.random() > 0.5 ? '#64ffda' : '#8892b0', // Mint and Steel
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    // -------------------------------------------
    // GSAP ScrollTrigger: Massive Mountain Parallax
    // -------------------------------------------
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      // Sky shifts color slightly
      tl.to(skyRef.current, { y: 150, opacity: 0.8, force3D: true }, 0);

      // Back Mountains - Slow movement, slight scale to simulate depth shifting
      tl.to(mtnBackRef.current, { y: -100, scale: 1.05, transformOrigin: 'bottom center', ease: 'none', force3D: true }, 0);
      tl.to(fogBackRef.current, { y: -80, opacity: 0.8, ease: 'none', force3D: true }, 0);

      // Mid Mountains - Medium movement, rotating slightly
      tl.to(mtnMidRef.current, { y: -250, scale: 1.1, rotation: 1, transformOrigin: 'bottom right', ease: 'none', force3D: true }, 0);
      tl.to(fogMidRef.current, { y: -200, opacity: 0.9, scale: 1.2, ease: 'none', force3D: true }, 0);

      // Front Mountains - Fast movement, heavy parallax
      tl.to(mtnFrontRef.current, { y: -450, scale: 1.15, rotation: -1, transformOrigin: 'bottom left', ease: 'none', force3D: true }, 0);
      tl.to(fogFrontRef.current, { y: -350, opacity: 0.7, scale: 1.5, ease: 'none', force3D: true }, 0);

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* 1. Deep Atmospheric Sky */}
      <div ref={skyRef} className="absolute inset-0 bg-gradient-to-b from-[#02050f] via-[#050a1f] to-[#0a1128] will-change-transform" />
      
      {/* 2. Distant Ambient Glow (Cinematic Lighting) */}
      <div className="absolute top-[20%] left-[60%] w-[80vw] h-[80vw] rounded-full mix-blend-screen opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(100,255,218,0.15) 0%, transparent 60%)',
          filter: 'blur(100px)',
          transform: 'translate(-50%, -50%)'
        }}
      />
      <div className="absolute top-[40%] left-[20%] w-[100vw] h-[100vw] rounded-full mix-blend-screen opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 60%)',
          filter: 'blur(120px)',
          transform: 'translate(-50%, -50%)'
        }}
      />

      {/* 3. Back Mountains (Massive, distant) */}
      <div ref={mtnBackRef} className="absolute bottom-0 left-0 w-full h-[70vh] flex items-end will-change-transform">
        <svg viewBox="0 0 1920 600" preserveAspectRatio="none" className="w-full h-full text-[#040816]">
          <path d="M0,600 L0,300 Q150,200 300,250 T600,150 T900,250 T1300,100 T1700,200 L1920,150 L1920,600 Z" fill="currentColor" opacity="0.9" />
          <path d="M0,600 L0,350 Q200,250 400,300 T800,200 T1200,280 T1600,150 L1920,200 L1920,600 Z" fill="currentColor" opacity="0.6" />
        </svg>
      </div>
      
      {/* Back Fog */}
      <div ref={fogBackRef} className="absolute bottom-0 left-0 w-full h-[60vh] will-change-transform" style={{
        background: 'linear-gradient(0deg, rgba(5,10,31,0.9) 0%, rgba(5,10,31,0.4) 40%, transparent 100%)',
      }} />

      {/* 4. Mid Mountains (Jagged, majestic) */}
      <div ref={mtnMidRef} className="absolute bottom-[-10vh] left-[-5vw] w-[110vw] h-[65vh] flex items-end will-change-transform">
        <svg viewBox="0 0 1920 600" preserveAspectRatio="none" className="w-full h-full text-[#030612]">
          <path d="M0,600 L0,400 L150,250 L250,300 L450,150 L550,220 L750,100 L950,300 L1150,150 L1350,250 L1600,50 L1800,200 L1920,100 L1920,600 Z" fill="currentColor" />
        </svg>
      </div>
      
      {/* Mid Fog */}
      <div ref={fogMidRef} className="absolute bottom-0 left-0 w-full h-[50vh] will-change-transform" style={{
        background: 'linear-gradient(0deg, rgba(3,5,15,1) 0%, rgba(3,5,15,0.6) 50%, transparent 100%)',
      }} />

      {/* 5. Front Mountains (Dark, imposing silhouettes) */}
      <div ref={mtnFrontRef} className="absolute bottom-[-15vh] left-[-5vw] w-[110vw] h-[55vh] flex items-end will-change-transform">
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

      {/* 7. Canvas Particles (Floating Dust over everything) */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 2, opacity: 0.6 }} />

      {/* 8. Film Grain Texture */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" style={{ zIndex: 3, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
    </div>
  );
};

export default AtmosphericBackground;
