"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  { text: '12 STAGE PAINT CORRECTION', align: 'left' as const },
  { text: 'NANO-CERAMIC LATTICE COATING', align: 'right' as const },
  { text: 'HYDRO TRANSFER PRINTING', align: 'left' as const },
  { text: 'SELF-HEALING PPF FILM', align: 'right' as const },
  { text: 'POWDER COAT ALLOY SYSTEM', align: 'left' as const },
  { text: 'UV-CURED GLOSS ENHANCEMENT', align: 'right' as const },
];

export default function CapabilitiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      itemsRef.current.forEach((item) => {
        if (!item) return;
        const fromLeft = item.classList.contains('from-left');
        gsap.fromTo(
          item,
          {
            x: fromLeft ? -60 : 60,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative w-full pt-10 md:pt-14 pb-10 md:pb-14 bg-void overflow-hidden"
    >
      {/* Header */}
      <div ref={headerRef} className="px-6 md:px-12 mb-10 md:mb-12 opacity-0">
        <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid/50 block mb-3">
          Technical Specs
        </span>
        <h2 className="font-display text-4xl md:text-6xl font-black text-clinical tracking-tight">
          CAPABILITIES
        </h2>
      </div>

      {/* Zig-zag cascade */}
      <div className="px-6 md:px-12 space-y-8 md:space-y-12">
        {capabilities.map((cap, i) => (
          <div
            key={cap.text}
            ref={(el) => {
              if (el) itemsRef.current[i] = el;
            }}
            className={`${cap.align === 'left' ? 'from-left' : 'from-right'} md:w-4/5 ${
              cap.align === 'right' ? 'md:ml-auto' : ''
            }`}
          >
            <div className="glass-panel p-6 md:p-10 relative overflow-hidden group hover:border-acid/30 transition-colors duration-500">
              {/* Number */}
              <span className="absolute top-3 right-4 font-tech text-5xl md:text-7xl font-black text-acid/5 group-hover:text-acid/10 transition-colors duration-500">
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Accent line */}
              <div
                className={`absolute top-0 ${cap.align === 'left' ? 'left-0' : 'right-0'} w-16 h-[2px] bg-acid`}
              />

              <h3 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-clinical tracking-tight group-hover:text-acid transition-colors duration-500">
                {cap.text}
              </h3>

              {/* Subtle glow on hover */}
              <div className="absolute inset-0 bg-acid/0 group-hover:bg-acid/[0.02] transition-colors duration-500 pointer-events-none" />
            </div>
          </div>
        ))}
      </div>

      {/* Marquee */}
      <div className="mt-12 md:mt-16 overflow-hidden border-y border-tech/20 py-4">
        <div className="marquee-track whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="inline-block font-display text-6xl md:text-8xl font-black text-transparent mx-8"
              style={{
                WebkitTextStroke: '1px rgba(200, 255, 46, 0.2)',
              }}
            >
              HYDRO CONCEPT
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}