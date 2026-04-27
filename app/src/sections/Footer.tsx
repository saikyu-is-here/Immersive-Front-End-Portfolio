import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

export function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              footer.querySelectorAll('.footer-item'),
              { y: 40, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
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

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative z-10 py-24 md:py-40 px-6 md:px-16 border-t border-bone/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="footer-item mb-20 opacity-0">
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] text-bone/10 leading-none">
            AVAILABLE
          </h2>
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] text-bone/10 leading-none -mt-2 md:-mt-4">
            FOR_ARCHITECTURE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="footer-item space-y-6 opacity-0">
            <p className="text-bone/60 text-sm font-body max-w-md">
              Currently open for freelance projects, collaborations, and
              full-time opportunities. Let&apos;s build something that matters.
            </p>
            <a
              href="mailto:hello@zerobyte.dev"
              className="inline-flex items-center gap-2 text-cyan text-sm font-body group"
              data-cursor="pointer"
            >
              <span className="group-hover:underline">hello@zerobyte.dev</span>
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>
          </div>

          <div className="footer-item flex flex-col md:items-end gap-4 opacity-0">
            <span className="text-bone/40 text-xs font-body tracking-widest mb-2">
              CONNECT
            </span>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-bone/40 hover:text-cyan transition-colors"
                data-cursor="pointer"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="text-bone/40 hover:text-cyan transition-colors"
                data-cursor="pointer"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-bone/40 hover:text-cyan transition-colors"
                data-cursor="pointer"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-item mt-20 pt-8 border-t border-bone/5 flex flex-col md:flex-row justify-between items-center gap-4 opacity-0">
          <span className="text-bone/20 text-xs font-body">
            ZEROBYTE_DEV // 2026
          </span>
          <span className="text-bone/20 text-xs font-body">
            CRAFTED_WITH_PRECISION
          </span>
        </div>
      </div>
    </footer>
  );
}
