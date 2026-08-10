"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const overlay = overlayRef.current;
    if (!section || !overlay) return;

    const blobs = overlay.querySelectorAll('.blob');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=150%',
        scrub: true,
        pin: true,
      },
    });

    tl.fromTo(
      blobs[0],
      { y: '120vh', scale: 0.8, rotate: -15 },
      { y: '-10%', scale: 1.4, rotate: 15, ease: 'none' },
      0
    );
    tl.fromTo(
      blobs[1],
      { y: '130vh', scale: 1.1 },
      { y: '-20%', scale: 1.8, ease: 'none' },
      0.1
    );
    tl.fromTo(
      blobs[2],
      { y: '125vh', scale: 0.9 },
      { y: '-15%', scale: 1.5, ease: 'none' },
      0.2
    );
    tl.fromTo(
      blobs[3],
      { y: '135vh', scale: 1.0 },
      { y: '-25%', scale: 2.0, ease: 'none' },
      0.3
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-clinical isolate"
    >
      {/* Main text content */}
      <div
        ref={textRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 md:px-12 z-10 mix-blend-difference select-none"
      >
        <span className="font-tech text-[10px] tracking-[0.5em] uppercase text-white/50 mb-8">
          Our Philosophy
        </span>
        <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[120px] font-black text-white text-center leading-[0.95] tracking-tight max-w-5xl">
          WE MAKE
          <br />
          IT SHINE
        </h2>
        <p className="mt-8 font-body text-sm md:text-base text-white/70 max-w-lg text-center leading-relaxed">
          Every vehicle that enters our studio is a canvas. Every surface is an opportunity 
          for transformation. We don't just detail cars — we engineer perfection at the molecular level.
        </p>
      </div>

      {/* Liquid overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 5 }}
      >
        <div
          className="blob absolute bg-void"
          style={{
            borderRadius: '100%',
            width: '200%',
            height: '200%',
            top: '-50%',
            left: '-50%',
            willChange: 'transform',
          }}
        />
        <div
          className="blob absolute bg-void"
          style={{
            borderRadius: '100%',
            width: '200%',
            height: '200%',
            top: '-50%',
            left: '10%',
            willChange: 'transform',
          }}
        />
        <div
          className="blob absolute bg-void"
          style={{
            borderRadius: '100%',
            width: '200%',
            height: '200%',
            top: '-50%',
            left: '60%',
            willChange: 'transform',
          }}
        />
        <div
          className="blob absolute bg-void"
          style={{
            borderRadius: '100%',
            width: '200%',
            height: '200%',
            top: '-50%',
            left: '120%',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-12 h-12 border-l border-t border-tech/10 z-20" />
      <div className="absolute top-8 right-8 w-12 h-12 border-r border-t border-tech/10 z-20" />
    </section>
  );
}