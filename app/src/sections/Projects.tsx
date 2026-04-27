import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ExternalLink, Layers, Zap, Globe, BarChart3 } from 'lucide-react';

const PROJECTS = [
  {
    id: '01',
    title: 'PDF SUBSCRIPTION PLATFORM',
    description:
      'A full-stack subscription system for digital document distribution. Stripe integration, tiered access, analytics dashboard.',
    tags: ['React', 'Node.js', 'Stripe', 'PostgreSQL'],
    icon: Layers,
    color: '#00f0ff',
  },
  {
    id: '02',
    title: 'SAAS LAUNDRY OPERATIONS',
    description:
      'Business management platform for laundry chains. Real-time order tracking, inventory control, and driver dispatch.',
    tags: ['Next.js', 'tRPC', 'Prisma', 'Tailwind'],
    icon: Zap,
    color: '#bd00ff',
  },
  {
    id: '03',
    title: 'INTERACTIVE UI MATRIX',
    description:
      'An experimental interface showcasing WebGL shaders, particle systems, and gesture-based navigation patterns.',
    tags: ['Three.js', 'GLSL', 'GSAP', 'WebGL'],
    icon: Globe,
    color: '#00f0ff',
  },
  {
    id: '04',
    title: 'AI DATA VISUALIZER',
    description:
      'Real-time data pipeline visualization using machine learning outputs. Dynamic charts, heatmaps, and predictive graphs.',
    tags: ['Python', 'D3.js', 'TensorFlow', 'React'],
    icon: BarChart3,
    color: '#bd00ff',
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const scrollLeftStart = useRef(0);
  const velocityRef = useRef(0);
  const lastXRef = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              section.querySelectorAll('.project-item'),
              { y: 80, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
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
    const carousel = carouselRef.current;
    if (!carousel) return;

    let currentSkew = 0;

    const updateSkew = () => {
      const items = carousel.querySelectorAll('.project-item');
      const targetSkew = -velocityRef.current * 0.8;
      currentSkew += (targetSkew - currentSkew) * 0.1;

      items.forEach((item) => {
        (item as HTMLElement).style.transform = `skewX(${Math.max(
          -15,
          Math.min(15, currentSkew)
        )}deg)`;
      });

      velocityRef.current *= 0.92;
      rafRef.current = requestAnimationFrame(updateSkew);
    };

    rafRef.current = requestAnimationFrame(updateSkew);

    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    lastXRef.current = e.clientX;
    scrollLeftStart.current = carouselRef.current?.scrollLeft || 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current) return;
    const delta = e.clientX - dragStartX.current;
    carouselRef.current.scrollLeft = scrollLeftStart.current - delta;
    velocityRef.current = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    velocityRef.current = 0;
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-10 py-24 md:py-32 px-6 md:px-16"
    >
      <div className="mb-16">
        <span className="text-cyan text-xs font-body tracking-widest block mb-4">
          SELECTED_WORKS
        </span>
        <h2 className="font-display text-4xl md:text-6xl text-bone">
          SYSTEMS_BUILT
        </h2>
      </div>

      <div
        ref={carouselRef}
        className="flex gap-6 overflow-x-auto pb-8 cursor-grab active:cursor-grabbing select-none"
        style={{ scrollbarWidth: 'none' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {PROJECTS.map((project, i) => {
          const Icon = project.icon;
          return (
            <div
              key={project.id}
              className="project-item flex-shrink-0 w-[85vw] md:w-[500px] glass-surface p-8 md:p-10 group transition-all duration-500 hover:border-cyan/30"
              style={{
                opacity: 0,
                borderLeft: `2px solid ${project.color}40`,
              }}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
              data-cursor="pointer"
            >
              <div className="flex items-start justify-between mb-8">
                <span
                  className="font-display text-6xl md:text-7xl opacity-20"
                  style={{ color: project.color }}
                >
                  {project.id}
                </span>
                <Icon
                  size={24}
                  style={{ color: project.color }}
                  className="opacity-60 group-hover:opacity-100 transition-opacity"
                />
              </div>

              <h3 className="font-display text-xl md:text-2xl text-bone mb-4 group-hover:text-glow transition-all">
                {project.title}
              </h3>

              <p className="text-bone/50 text-sm font-body leading-relaxed mb-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-body border border-bone/10 text-bone/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div
                className="flex items-center gap-2 text-sm font-body transition-all duration-300"
                style={{
                  color: activeIndex === i ? project.color : '#e2e2e240',
                }}
              >
                <span>VIEW_SYSTEM</span>
                <ExternalLink size={14} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
