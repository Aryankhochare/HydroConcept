"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import FluidBackground from '../components/FluidBackground';
import { useSiteSettings } from '../components/SanitySiteProvider';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
  isLoaded?: boolean;
}

export default function HeroSection({ onNavigate, isLoaded = true }: HeroSectionProps) {
  const { settings } = useSiteSettings();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const tl = gsap.timeline({ delay: 0.1 });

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
          stagger: 0.03,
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
  }, [isLoaded]);

  const hydroText = 'HYDRO';
  const conceptText = 'CONCEPT';

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen h-[100dvh] overflow-hidden flex items-center justify-center"
    >
      {/* Fluid Background */}
      {mounted && <FluidBackground />}

      {/* Optional Sanity Hero Video */}
      {settings?.heroVideoUrl && (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none z-[0]"
        >
          <source src={settings.heroVideoUrl} />
        </video>
      )}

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
        <div ref={titleRef} className="mb-6 relative flex flex-col items-center">
          {/* Ambient backlight glow behind CONCEPT as seen in mockup */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-3xl h-[85%] rounded-full bg-gradient-to-r from-purple-600/35 via-purple-500/40 to-acid/20 blur-[85px] pointer-events-none -z-10"
            aria-hidden="true"
          />

          <h1 className="font-display text-[56px] sm:text-[84px] md:text-[116px] lg:text-[150px] font-black tracking-[-0.03em] leading-[0.88] text-center select-none">
            {/* HYDRO (in white) */}
            <div className="block">
              {hydroText.split('').map((char, i) => (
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
            </div>

            {/* CONCEPT (in black, same big size as HYDRO with seamless ambient backlight halo — no per-char clip boxes) */}
            <div className="relative block mt-1 sm:mt-2">
              <div
                className="absolute -inset-x-10 -inset-y-4 rounded-full pointer-events-none -z-10"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(168, 85, 247, 0.55) 0%, rgba(147, 51, 234, 0.28) 45%, rgba(200, 255, 46, 0.14) 70%, transparent 100%)',
                  filter: 'blur(26px)',
                }}
                aria-hidden="true"
              />
              {conceptText.split('').map((char, i) => (
                <span key={i} className="char-wrap">
                  <span
                    className="char-inner text-void"
                    style={{
                      WebkitTextStroke: '1px rgba(192, 132, 252, 0.45)',
                    }}
                  >
                    {char}
                  </span>
                </span>
              ))}
            </div>
          </h1>
        </div>

        {/* Subtitle */}
        <div ref={subtitleRef} className="opacity-0">
          <p className="font-body text-base md:text-lg text-clinical/70 max-w-xl mx-auto leading-relaxed">
            Premium Automotive Styling, Protection & Restoration
          </p>
        </div>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10 w-full max-w-xs sm:max-w-none opacity-0">
          <button
            onClick={() => onNavigate('services')}
            className="liquid-fill-btn w-full sm:w-auto px-8 py-3.5 rounded-pill border border-acid/50 text-acid font-tech text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-neon"
            data-cursor-hover
          >
            Explore Transformations
          </button>
          <button
            onClick={() => onNavigate('services')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-pill border border-clinical/20 text-clinical/80 font-tech text-xs tracking-[0.2em] uppercase hover:border-acid/40 hover:text-acid transition-all duration-300"
            data-cursor-hover
          >
            View Services
          </button>
        </div>
      </div>

      {/* Corner frames */}
      <div className="absolute top-20 left-6 w-16 h-16 border-l border-t border-acid/10 z-10 pointer-events-none" />
      <div className="absolute top-20 right-6 w-16 h-16 border-r border-t border-acid/10 z-10 pointer-events-none" />
      <div className="absolute bottom-20 left-6 w-16 h-16 border-l border-b border-acid/10 z-10 pointer-events-none" />
      <div className="absolute bottom-20 right-6 w-16 h-16 border-r border-b border-acid/10 z-10 pointer-events-none" />
    </section>
  );
}
