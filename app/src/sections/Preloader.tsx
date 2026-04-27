import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const LOGS = [
  '> INITIALIZING_CORE_PROTOCOLS...',
  '> LOADING_IDENTITY_MATRIX...',
  '> EXPLORING_PATHS...',
  '> TESTING_SYSTEMS...',
  '> REFINING_VISION...',
  '> LOADING_ARCHITECTURE...',
  '> BUILDING_EXPERIENCES...',
  '> RENDER_ENGINE_OPTIMAL',
  '> SYSTEM_READY',
];

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logsRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const logs = logsRef.current;
    const progressEl = progressRef.current;
    const progressBar = progressBarRef.current;
    if (!container || !logs || !progressEl || !progressBar) return;

    const tl = gsap.timeline();

    // Type out each log
    logs.childNodes.forEach((log, i) => {
      const el = log as HTMLElement;
      tl.fromTo(
        el,
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.1, ease: 'none' },
        i * 0.3
      );
    });

    // Progress bar fill
    tl.to(
      progressBar,
      {
        width: '100%',
        duration: 2.5,
        ease: 'none',
        onUpdate: function () {
          setProgress(Math.round(this.progress() * 100));
        },
      },
      0
    );

    // Fade out logs, flash white, then reveal
    tl.to(logs, { opacity: 0, duration: 0.3 });
    tl.to(progressEl, { opacity: 0, duration: 0.3 }, '<');
    tl.to(container, {
      backgroundColor: '#e2e2e2',
      duration: 0.15,
      ease: 'power2.in',
    });
    tl.to(container, {
      backgroundColor: '#0a0a0a',
      duration: 0.15,
      ease: 'power2.out',
    });
    tl.to(container, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        onComplete();
      },
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-void flex flex-col justify-end p-8 md:p-16"
    >
      <div ref={logsRef} className="mb-8 space-y-1">
        {LOGS.map((log, i) => (
          <div key={i} className="preloader-text text-xs md:text-sm opacity-0">
            {log}
          </div>
        ))}
      </div>
      <div ref={progressRef} className="w-full">
        <div className="flex justify-between text-cyan text-xs mb-2 font-body">
          <span>SYSTEM_BOOT</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full h-[2px] bg-white/10">
          <div
            ref={progressBarRef}
            className="h-full bg-cyan glow-cyan"
            style={{ width: '0%' }}
          />
        </div>
      </div>
    </div>
  );
}
