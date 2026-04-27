import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onEnter: () => void;
}

export function Hero({ onEnter }: HeroProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;
    const meta = metaRef.current;
    if (!section || !title || !subtitle || !cta || !meta) return;

    const chars = title.querySelectorAll('.char');

    const tl = gsap.timeline({ delay: 0.5 });

    tl.fromTo(
      chars,
      { y: 120, opacity: 0, rotateX: -80 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.2,
        stagger: 0.03,
        ease: 'expo.out',
      }
    );

    tl.fromTo(
      subtitle,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    );

    tl.fromTo(
      cta,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    );

    tl.fromTo(
      meta,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    );

    // Parallax on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * -20;
      const y = (e.clientY / window.innerHeight - 0.5) * -20;
      gsap.to(section.querySelector('.hero-content'), {
        x,
        y,
        duration: 1,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      tl.kill();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const titleText = 'DIGITAL ARCHITECT';

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-end pb-16 md:pb-24 px-6 md:px-16 z-10"
    >
      <div className="hero-content max-w-5xl">
        <div ref={metaRef} className="mb-6 opacity-0">
          <span className="text-cyan text-xs font-body tracking-widest">
            FRONTEND_DEVELOPER // 2026
          </span>
        </div>

        <h1
          ref={titleRef}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-bone leading-[0.9] mb-8"
          style={{ perspective: '1000px' }}
        >
          {titleText.split('').map((char, i) => (
            <span
              key={i}
              className="char inline-block"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        <p
          ref={subtitleRef}
          className="text-bone/60 text-sm md:text-base font-body max-w-xl mb-10 opacity-0"
        >
          Crafting immersive systems & brutalist interfaces. Where creativity
          meets engineering precision — building digital experiences that leave
          lasting impressions.
        </p>

        <button
          ref={ctaRef}
          onClick={onEnter}
          className="group relative px-8 py-3 border border-cyan/30 text-cyan text-sm font-body tracking-wider hover:bg-cyan hover:text-void transition-all duration-500 opacity-0"
          data-cursor="pointer"
        >
          <span className="relative z-10">ENTER THE GRID</span>
          <div className="absolute inset-0 bg-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cyan/40 animate-bounce">
        <ChevronDown size={20} />
      </div>
    </section>
  );
}
