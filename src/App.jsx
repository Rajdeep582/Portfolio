import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import CinematicHero from './components/CinematicHero';
import AtmosphericBackground from './components/AtmosphericBackground';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Fix refresh/scroll bugs by preventing browser scroll restoration
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    
    // Force scroll to top on initial load so GSAP calculates pins correctly
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      lerp: 0.08, // Much more fluid and responsive than fixed duration
      wheelMultiplier: 1, // Native wheel speed
      smoothWheel: true,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const rafCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger to ensure all layout calculations are perfect
    const timeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timeout);
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-void relative overflow-x-hidden">
      {/* Film grain texture */}
      <div className="noise-overlay" />

      {/* Atmospheric fog edges */}
      <div className="fog-layer fog-top" />
      <div className="fog-layer fog-bottom" />

      {/* Global atmospheric background */}
      <AtmosphericBackground />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10">
        <CinematicHero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
