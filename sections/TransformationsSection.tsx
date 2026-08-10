"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const transformations = [
  {
    title: 'Neon Hydro Supercar',
    service: 'Hydro Dipping + Custom Paint',
    image: '/images/transform-1.jpg',
    description: 'Full body hydro-dipped pattern with neon green accents on a high-performance supercar.',
  },
  {
    title: 'Alloy Wheel Restoration',
    service: 'Powder Coating + Ceramic',
    image: '/images/transform-2.jpg',
    description: 'Complete refurbishment from corroded rims to mirror-finish gloss black wheels.',
  },
  {
    title: 'The Detailing Studio',
    service: 'Full Vehicle Treatment',
    image: '/images/studio.jpg',
    description: 'Our state-of-the-art facility where every transformation begins.',
  },
];

export default function TransformationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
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

      // Cards stagger
      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 80, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
            delay: i * 0.15,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="transformations"
      ref={sectionRef}
      className="relative w-full py-24 md:py-40 bg-void overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-acid/5 blur-[200px] pointer-events-none" />

      {/* Header */}
      <div ref={headerRef} className="px-6 md:px-12 mb-16 opacity-0">
        <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid/50 block mb-3">
          Portfolio
        </span>
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-clinical tracking-tight">
          FEATURED
          <br />
          <span className="text-gradient">TRANSFORMATIONS</span>
        </h2>
      </div>

      {/* Cards */}
      <div className="px-6 md:px-12 space-y-16 md:space-y-24">
        {transformations.map((item, i) => (
          <div
            key={item.title}
            ref={(el) => {
              if (el) cardsRef.current[i] = el;
            }}
            className={`flex flex-col ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center opacity-0 group`}
          >
            {/* Image */}
            <div className="w-full md:w-3/5 relative overflow-hidden">
              <div className="aspect-[16/9] overflow-hidden border border-tech/30">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />
              </div>
              
              {/* Corner accents */}
              <div className="absolute top-3 left-3 w-8 h-8 border-l border-t border-acid/30" />
              <div className="absolute bottom-3 right-3 w-8 h-8 border-r border-b border-acid/30" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-acid/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Content */}
            <div className="w-full md:w-2/5">
              <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-acid/60 block mb-3">
                {item.service}
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-clinical mb-4 group-hover:text-acid transition-colors duration-300">
                {item.title}
              </h3>
              <p className="font-body text-sm text-clinical/50 leading-relaxed mb-6">
                {item.description}
              </p>
              <button
                className="inline-flex items-center gap-2 font-tech text-xs tracking-[0.2em] uppercase text-acid group/btn"
                data-cursor-hover
              >
                View Project
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform duration-300 group-hover/btn:translate-x-1"
                >
                  <path
                    d="M3 8H13M13 8L9 4M13 8L9 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Glow line */}
      <div className="mt-24 px-6 md:px-12">
        <div className="glow-line" />
      </div>
    </section>
  );
}