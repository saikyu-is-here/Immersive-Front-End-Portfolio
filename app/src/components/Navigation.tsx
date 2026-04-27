import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const NAV_ITEMS = [
  { label: 'WORKS', href: '#projects' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

export function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setIsVisible(currentScroll > window.innerHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector(item.href)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection('#' + entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    if (isVisible) {
      gsap.to(nav, {
        y: 0,
        opacity: 1,
        duration: 0.4,
        ease: 'power3.out',
      });
    } else {
      gsap.to(nav, {
        y: -20,
        opacity: 0,
        duration: 0.3,
        ease: 'power3.in',
      });
    }
  }, [isVisible]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-16 py-6"
      style={{ transform: 'translateY(-20px)', opacity: 0 }}
    >
      <div className="glass-surface px-6 py-4 flex items-center justify-between">
        <a
          href="#"
          className="font-display text-bone text-lg tracking-wider"
          data-cursor="pointer"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          ZB
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleClick(e, item.href)}
              className={`font-body text-xs tracking-widest transition-colors ${
                activeSection === item.href
                  ? 'text-cyan'
                  : 'text-bone/40 hover:text-bone'
              }`}
              data-cursor="pointer"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          onClick={(e) => handleClick(e, '#contact')}
          className="px-4 py-2 border border-cyan/30 text-cyan text-xs font-body tracking-wider hover:bg-cyan hover:text-void transition-all duration-300"
          data-cursor="pointer"
        >
          HIRE
        </a>
      </div>
    </nav>
  );
}
