"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useSiteSettings } from './SanitySiteProvider';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const { settings } = useSiteSettings();
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const particlesContainer = particlesRef.current;
    const particleTweens: gsap.core.Tween[] = [];

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1,
          ease: 'power4.inOut',
          onComplete,
        });
      },
    });

    // Create particles
    if (particlesContainer) {
      // Clear any existing particles to avoid duplicates on hot-reload/double-effect in StrictMode
      particlesContainer.innerHTML = '';

      for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute rounded-full bg-acid';
        const size = Math.random() * 4 + 1;
        particle.style.cssText = `
          width: ${size}px;
          height: ${size}px;
          left: ${Math.random() * 100}%;
          top: ${Math.random() * 100}%;
          opacity: ${Math.random() * 0.5 + 0.1};
        `;
        particlesContainer.appendChild(particle);

        const tween = gsap.to(particle, {
          y: `-=${Math.random() * 200 + 100}`,
          x: `+=${(Math.random() - 0.5) * 100}`,
          opacity: 0,
          duration: Math.random() * 3 + 2,
          repeat: -1,
          delay: Math.random() * 2,
          ease: 'power1.out',
        });
        particleTweens.push(tween);
      }
    }

    // Progress animation (use local object closure instead of `this` context to be transpile-safe)
    const progressObj = { value: 0 };
    const progressTween = gsap.to(progressObj, {
      value: 100,
      duration: 3.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        setProgress(Math.round(progressObj.value));
      },
    });

    // Logo reveal
    tl.fromTo(
      logoRef.current,
      { scale: 0.5, opacity: 0, filter: 'blur(20px) brightness(3)' },
      { scale: 1, opacity: 1, filter: 'blur(0px) brightness(1)', duration: 1.5, ease: 'power3.out' },
      0.3
    );

    // Neon scale pulse on logo (avoids expensive drop-shadow filters)
    tl.to(
      logoRef.current,
      {
        scale: 1.05,
        duration: 0.6,
        yoyo: true,
        repeat: 3,
        ease: 'power2.inOut',
      },
      1.5
    );

    // Text reveal
    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      2
    );

    // Progress bar fill
    tl.fromTo(
      progressRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 3, ease: 'power2.inOut', transformOrigin: 'left center' },
      0.5
    );

    return () => {
      tl.kill();
      progressTween.kill();
      // Clean up particle tweens to avoid animation leaks
      particleTweens.forEach((tween) => tween.kill());
      if (particlesContainer) {
        particlesContainer.innerHTML = '';
      }
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] bg-void flex flex-col items-center justify-center"
    >



      {/* Floating particles */}
      <div ref={particlesRef} className="absolute inset-0 overflow-hidden pointer-events-none" />

      {/* Hex grid overlay */}
      <div className="absolute inset-0 hexagon-bg opacity-30" />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo */}
        <div className="relative">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(200, 255, 46, 0.25) 0%, transparent 70%)',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
          <div
            ref={logoRef}
            className="w-40 h-40 md:w-56 md:h-56 relative z-10 opacity-0 flex items-center justify-center"
          >
            {settings?.brandLogoUrl ? (
              <img
                src={settings.brandLogoUrl}
                alt={settings.siteTitle || 'HYDRO CONCEPT'}
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl border border-acid/40 bg-void/80 flex items-center justify-center shadow-neon">
                <span className="font-display text-4xl md:text-5xl font-black tracking-tight text-acid">
                  HC
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Tagline */}
        <div ref={textRef} className="text-center opacity-0">
          <p
            className="font-tech text-xs md:text-sm tracking-[0.4em] uppercase text-acid/80"
            style={{ textShadow: '0 0 20px rgba(200, 255, 46, 0.5)' }}
          >
            WE MAKE IT SHINE
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-48 md:w-64 h-[2px] bg-tech relative overflow-hidden">
          <div
            ref={progressRef}
            className="absolute inset-y-0 left-0 bg-acid"
            style={{
              boxShadow: '0 0 10px rgba(200, 255, 46, 0.8), 0 0 20px rgba(200, 255, 46, 0.4)',
              transformOrigin: 'left center',
            }}
          />
        </div>

        {/* Progress percentage */}
        <span className="font-tech text-xs text-clinical/50 tracking-widest">
          {progress}%
        </span>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-12 h-12 border-l border-t border-acid/20" />
      <div className="absolute top-8 right-8 w-12 h-12 border-r border-t border-acid/20" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-l border-b border-acid/20" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-r border-b border-acid/20" />

      {/* Bottom status */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-acid animate-pulse" />
        <span className="font-tech text-[10px] tracking-[0.3em] uppercase text-clinical/40">
          Initializing System
        </span>
      </div>
    </div>
  );
}