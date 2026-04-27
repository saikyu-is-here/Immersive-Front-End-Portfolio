import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    if (!section || !text) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const lines = section.querySelectorAll('.about-line');
            gsap.fromTo(
              lines,
              { y: 60, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.12,
                ease: 'power3.out',
              }
            );
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 py-24 md:py-40 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <span className="text-cyan text-xs font-body tracking-widest block mb-4">
            IDENTITY_PROTOCOL
          </span>
          <h2 className="font-display text-4xl md:text-6xl text-bone">
            THE_ARCHITECT
          </h2>
        </div>

        <div ref={textRef} className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <p className="about-line text-bone/70 text-lg md:text-xl font-body leading-relaxed opacity-0">
              Started by exploring — web development, design, gaming, editing,
              cybersecurity. Not out of confusion, but in search of a path that
              reflects who I am.
            </p>
            <p className="about-line text-bone/70 text-lg md:text-xl font-body leading-relaxed opacity-0">
              I do not settle for standard solutions. Where others build simple
              portfolios, I imagine immersive experiences — interfaces that feel
              alive, cinematic, and memorable.
            </p>
          </div>

          <div className="space-y-8">
            <p className="about-line text-bone/70 text-lg md:text-xl font-body leading-relaxed opacity-0">
              At the same time, I am practical and business-oriented. I care about
              freelancing, building digital products, solving real-world
              problems, and achieving independence.
            </p>
            <div className="about-line glass-surface p-6 opacity-0">
              <p className="font-accent italic text-bone text-lg mb-4">
                "There is a duality in me — one side seeks creativity and
                innovation, the other seeks structure and real-world impact."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-cyan" />
                <span className="text-cyan text-xs font-body tracking-widest">
                  DUAL_MINDSET
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '5+', label: 'YEARS_EXP' },
            { value: '40+', label: 'PROJECTS_BUILT' },
            { value: '12+', label: 'TECH_STACKS' },
            { value: '∞', label: 'AMBITION_LEVEL' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="about-line text-center md:text-left opacity-0"
              style={{ transitionDelay: `${0.5 + i * 0.1}s` }}
            >
              <div className="font-display text-4xl md:text-5xl text-cyan mb-2 text-glow">
                {stat.value}
              </div>
              <div className="text-bone/40 text-xs font-body tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
