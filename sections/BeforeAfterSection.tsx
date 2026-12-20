"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSiteSettings } from '@/components/SanitySiteProvider';

gsap.registerPlugin(ScrollTrigger);

export default function BeforeAfterSection() {
  const { settings } = useSiteSettings();
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, x)));
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    if (isDragging) {
      const handleUp = () => setIsDragging(false);
      window.addEventListener('mouseup', handleUp);
      window.addEventListener('touchend', handleUp);
      return () => {
        window.removeEventListener('mouseup', handleUp);
        window.removeEventListener('touchend', handleUp);
      };
    }
  }, [isDragging]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-12 md:py-16 bg-void overflow-hidden"
    >
      {/* Header */}
      <div className="px-6 md:px-12 mb-8">
        <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid/50 block mb-3">
          The Results
        </span>
        <h2 className="font-display text-4xl md:text-6xl font-black text-clinical tracking-tight">
          BEFORE <span className="text-acid">&</span> AFTER
        </h2>
      </div>

      {/* Comparison slider */}
      <div className="w-full px-6 md:px-12">
        <div
          ref={containerRef}
          className="relative w-full aspect-[16/9] max-h-[75vh] cursor-ew-resize select-none touch-none"
          onMouseMove={handleMouseMove}
          onMouseDown={handleMouseDown}
          onTouchMove={handleTouchMove}
          onTouchStart={() => setIsDragging(true)}
          data-cursor-hover
        >
        {/* After image (full width) */}
        <div className="absolute inset-0 rounded-sm overflow-hidden bg-tech/20 border border-clinical/10">
          {settings?.afterImageUrl ? (
            <img
              src={settings.afterImageUrl}
              alt="After restoration"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-tech text-xs uppercase tracking-widest text-clinical/30">
              After Image (Upload in Sanity Studio)
            </div>
          )}
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-acid/90 text-void font-tech text-[10px] tracking-[0.2em] uppercase font-bold">
            AFTER
          </div>
        </div>

        {/* Before image (clipped) */}
        <div
          className="absolute inset-0 rounded-sm overflow-hidden bg-void/90 border border-clinical/10"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          {settings?.beforeImageUrl ? (
            <img
              src={settings.beforeImageUrl}
              alt="Before restoration"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-tech text-xs uppercase tracking-widest text-clinical/30">
              Before Image (Upload in Sanity Studio)
            </div>
          )}
          <div className="absolute top-4 left-4 px-3 py-1.5 bg-void/90 text-clinical font-tech text-[10px] tracking-[0.2em] uppercase border border-clinical/20">
            BEFORE
          </div>
        </div>

        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-acid z-10"
          style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
        >
          {/* Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-acid flex items-center justify-center"
            style={{
              boxShadow: '0 0 20px rgba(200, 255, 46, 0.5), 0 0 40px rgba(200, 255, 46, 0.2)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-void">
              <path d="M5 4L2 8L5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M11 4L14 8L11 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Neon glow */}
          <div
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6"
            style={{
              background: 'linear-gradient(180deg, transparent, rgba(200, 255, 46, 0.3), transparent)',
              filter: 'blur(4px)',
            }}
          />
        </div>

        {/* Bottom contrast scrim & overlay text */}
        <div className="absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-void/85 via-void/40 to-transparent pointer-events-none z-10 rounded-b-sm" />
        <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 flex justify-between items-end pointer-events-none z-20">
          <div>
            <span className="font-tech text-[8px] sm:text-[9px] tracking-[0.25em] sm:tracking-[0.3em] uppercase text-clinical/70 block mb-0.5 sm:mb-1">
              Service
            </span>
            <span className="font-display text-xs sm:text-sm text-clinical font-semibold">
              {settings?.beforeAfterService || 'Paint Correction'}
            </span>
          </div>
          <div className="text-right">
            <span className="font-tech text-[8px] sm:text-[9px] tracking-[0.25em] sm:tracking-[0.3em] uppercase text-clinical/70 block mb-0.5 sm:mb-1">
              Stages
            </span>
            <span className="font-display text-xs sm:text-sm text-acid font-semibold">
              {settings?.beforeAfterStages || '12-Step Process'}
            </span>
          </div>
        </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="w-full px-6 md:px-12 mt-6 sm:mt-8 md:mt-10 grid grid-cols-3 gap-2.5 sm:gap-6">
        {[
          { value: '99%', label: 'Clarity Restored' },
          { value: '12', label: 'Stage Process' },
          { value: '5yr', label: 'Protection Warranty' },
        ].map((stat) => (
          <div key={stat.label} className="text-center px-2 py-4 sm:py-6 border border-tech/30 bg-tech/10">
            <span className="font-display text-xl sm:text-2xl md:text-4xl font-black text-acid block mb-1">
              {stat.value}
            </span>
            <span className="font-tech text-[8px] sm:text-[9px] tracking-[0.12em] sm:tracking-[0.2em] uppercase text-clinical/55 leading-tight block">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}