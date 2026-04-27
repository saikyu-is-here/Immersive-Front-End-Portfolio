import { useState, useEffect, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/CustomCursor';
import { Navigation } from './components/Navigation';
import { Preloader } from './sections/Preloader';
import { VolumetricBackground } from './sections/VolumetricBackground';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { SkillsMatrix } from './sections/SkillsMatrix';
import { About } from './sections/About';
import { Footer } from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loaded, setLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true);
    setTimeout(() => setShowContent(true), 100);
  }, []);

  const handleEnter = useCallback(() => {
    const projectsSection = document.querySelector('#projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (!showContent) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, [showContent]);

  return (
    <div className="relative min-h-screen bg-void">
      {!loaded && <Preloader onComplete={handlePreloaderComplete} />}

      {showContent && (
        <>
          <CustomCursor />
          <Navigation />
          <VolumetricBackground />

          <main className="relative">
            <Hero onEnter={handleEnter} />
            <Projects />
            <SkillsMatrix />
            <About />
            <Footer />
          </main>
        </>
      )}
    </div>
  );
}

export default App;
