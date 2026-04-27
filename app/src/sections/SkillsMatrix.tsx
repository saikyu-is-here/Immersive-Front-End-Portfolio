import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const SKILL_CATEGORIES = [
  {
    name: 'FRONTEND',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 92 },
      { name: 'Three.js / WebGL', level: 88 },
      { name: 'GSAP / Motion', level: 90 },
      { name: 'Tailwind CSS', level: 94 },
    ],
  },
  {
    name: 'BACKEND',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'tRPC / GraphQL', level: 80 },
      { name: 'PostgreSQL', level: 78 },
      { name: 'Prisma ORM', level: 82 },
      { name: 'REST APIs', level: 88 },
    ],
  },
  {
    name: 'DESIGN',
    skills: [
      { name: 'Figma', level: 90 },
      { name: 'UI/UX Systems', level: 86 },
      { name: 'Design Tokens', level: 84 },
      { name: 'Prototyping', level: 88 },
      { name: 'Brand Identity', level: 80 },
    ],
  },
  {
    name: 'ARCHITECTURE',
    skills: [
      { name: 'System Design', level: 82 },
      { name: 'Performance', level: 85 },
      { name: 'Accessibility', level: 88 },
      { name: 'Security', level: 78 },
      { name: 'DevOps', level: 72 },
    ],
  },
];

function SkillBar({ level, delay }: { level: number; delay: number }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: level / 100,
        duration: 1.2,
        delay,
        ease: 'power3.out',
      }
    );
  }, [level, delay]);

  return (
    <div className="w-full h-[2px] bg-bone/10 relative overflow-hidden">
      <div
        ref={barRef}
        className="absolute inset-y-0 left-0 bg-cyan origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

export function SkillsMatrix() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState(0);
  const [scrambleText, setScrambleText] = useState<string[]>([]);
  const scrambleTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              section.querySelectorAll('.skill-row'),
              { x: -40, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.1,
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

  useEffect(() => {
    const skills = SKILL_CATEGORIES[activeCategory].skills.map((s) => s.name);
    setScrambleText(skills.map(() => ''));

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let iteration = 0;

    const scramble = () => {
      setScrambleText(
        skills.map((target, i) => {
          if (iteration > i * 5) {
            return target;
          }
          return target
            .split('')
            .map((_, j) => {
              if (j < iteration - i * 5) return target[j];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');
        })
      );

      iteration++;
      if (iteration <= skills.length * 5 + 10) {
        scrambleTimeout.current = setTimeout(scramble, 30);
      }
    };

    scramble();

    return () => {
      if (scrambleTimeout.current) clearTimeout(scrambleTimeout.current);
    };
  }, [activeCategory]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative z-10 py-24 md:py-32 px-6 md:px-16"
    >
      <div className="mb-16">
        <span className="text-cyan text-xs font-body tracking-widest block mb-4">
          CAPABILITY_MATRIX
        </span>
        <h2 className="font-display text-4xl md:text-6xl text-bone">
          SKILLSET_DATA
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Category tabs */}
        <div className="lg:col-span-4 space-y-2">
          {SKILL_CATEGORIES.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(i)}
              className={`w-full text-left px-6 py-4 font-display text-lg md:text-xl transition-all duration-300 border-l-2 ${
                activeCategory === i
                  ? 'text-cyan border-cyan bg-cyan/5'
                  : 'text-bone/40 border-bone/10 hover:text-bone/60'
              }`}
              data-cursor="pointer"
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills display */}
        <div className="lg:col-span-8">
          <div className="glass-surface p-8 md:p-10">
            <div className="mb-6">
              <span className="text-cyan/60 text-xs font-body">
                CATEGORY_{String(activeCategory + 1).padStart(2, '0')} /{' '}
                {SKILL_CATEGORIES[activeCategory].name}
              </span>
            </div>

            <div className="space-y-6">
              {SKILL_CATEGORIES[activeCategory].skills.map((skill, i) => (
                <div key={skill.name} className="skill-row opacity-0">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-bone font-body text-sm">
                      {scrambleText[i] || skill.name}
                    </span>
                    <span className="text-cyan/60 font-body text-xs">
                      {skill.level}%
                    </span>
                  </div>
                  <SkillBar level={skill.level} delay={i * 0.1} />
                </div>
              ))}
            </div>

            {/* ASCII visualization */}
            <div className="mt-10 pt-8 border-t border-bone/10">
              <div className="text-bone/20 text-xs font-body leading-relaxed">
                {Array.from({ length: 8 }).map((_, row) => (
                  <div key={row} className="flex gap-1">
                    {Array.from({ length: 40 }).map((_, col) => {
                      const char =
                        Math.random() > 0.7
                          ? String.fromCharCode(0x2800 + Math.floor(Math.random() * 256))
                          : ' ';
                      return (
                        <span
                          key={col}
                          style={{
                            color:
                              col < SKILL_CATEGORIES[activeCategory].skills[row]?.level * 0.4
                                ? '#00f0ff40'
                                : undefined,
                          }}
                        >
                          {char}
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
