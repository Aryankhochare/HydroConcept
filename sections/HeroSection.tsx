"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import FluidBackground from '../components/FluidBackground';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 4.2 });

    // Badge animation
    tl.fromTo(
      badgeRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
    );

    // Title characters animation
    if (titleRef.current) {
      const chars = titleRef.current.querySelectorAll('.char-inner');
      tl.to(
        chars,
        {
          y: '0%',
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.04,
        },
        '-=0.4'
      );
    }

    // Subtitle
    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.6'
    );

    // CTA buttons
    tl.fromTo(
      ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    );

    return () => { tl.kill(); };
  }, []);

  const titleText = 'HYDRO';

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Fluid Background */}
      <FluidBackground />

      {/* Hex overlay */}
      <div className="absolute inset-0 hexagon-bg opacity-10 pointer-events-none z-[1]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 flex flex-col items-center justify-center">
        {/* Badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-pill border border-acid/30 bg-void/50 backdrop-blur-sm mb-4 opacity-0"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-acid animate-pulse" />
          <span className="font-tech text-[10px] tracking-[0.3em] uppercase text-acid/80">
            EST. 2024
          </span>
        </div>

        {/* Main Title */}
        <div ref={titleRef} className="mb-6">
          <h1 className="font-display text-[80px] sm:text-[100px] md:text-[140px] lg:text-[180px] font-black tracking-[-0.02em] leading-[0.9]">
            {titleText.split('').map((char, i) => (
              <span key={i} className="char-wrap">
                <span
                  className="char-inner text-clinical"
                  style={{
                    textShadow: '0 0 40px rgba(200, 255, 46, 0.3), 0 0 80px rgba(200, 255, 46, 0.1)',
                  }}
                >
                  {char}
                </span>
              </span>
            ))}
          </h1>
          <div className="flex items-center justify-center gap-4 mt-2">
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-acid/50" />
            <span className="font-tech text-xs tracking-[0.5em] uppercase text-acid/60">
              CONCEPT
            </span>
            <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-acid/50" />
          </div>
        </div>

        {/* Subtitle */}
        <div ref={subtitleRef} className="opacity-0">
          <p className="font-body text-base md:text-lg text-clinical/70 max-w-xl mx-auto leading-relaxed">
            Premium Automotive Styling, Protection & Restoration
          </p>
        </div>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 opacity-0">
          <button
            onClick={() => onNavigate('services')}
            className="liquid-fill-btn px-8 py-3.5 rounded-pill border border-acid/50 text-acid font-tech text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-neon"
            data-cursor-hover
          >
            Explore Transformations
          </button>
          <button
            onClick={() => onNavigate('services')}
            className="px-8 py-3.5 rounded-pill border border-clinical/20 text-clinical/80 font-tech text-xs tracking-[0.2em] uppercase hover:border-acid/40 hover:text-acid transition-all duration-300"
            data-cursor-hover
          >
            View Services
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/30">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-acid/50 to-transparent relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full h-2 bg-acid"
            style={{
              animation: 'scrollIndicator 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      {/* Corner frames */}
      <div className="absolute top-20 left-6 w-16 h-16 border-l border-t border-acid/10 z-10 pointer-events-none" />
      <div className="absolute top-20 right-6 w-16 h-16 border-r border-t border-acid/10 z-10 pointer-events-none" />
      <div className="absolute bottom-20 left-6 w-16 h-16 border-l border-b border-acid/10 z-10 pointer-events-none" />
      <div className="absolute bottom-20 right-6 w-16 h-16 border-r border-b border-acid/10 z-10 pointer-events-none" />

      <style>{`
        @keyframes scrollIndicator {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
      `}</style>
    </section>
  );
}