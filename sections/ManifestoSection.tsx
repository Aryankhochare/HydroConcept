"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const clipPathRef = useRef<SVGPathElement>(null);
  const leadWaveRef = useRef<SVGPathElement>(null);
  const glowLineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let width = section.offsetWidth || window.innerWidth;
    let height = section.offsetHeight || window.innerHeight;

    const buildWave = (progress: number, w: number, h: number) => {
      // Damped wave amplitude: 0 at start and end for flush edges, up to 36px during transit
      const amp = Math.sin(progress * Math.PI) * 36;
      const phase = progress * Math.PI * 3.2;

      // Base vertical travel: from below viewport (h + 50) to above viewport (-50)
      const baseY = (h + 100) * (1 - progress) - 50;

      // Primary wave points across the width
      const p0 = { x: 0, y: baseY + Math.sin(phase) * amp * 0.5 };
      const p1 = { x: w * 0.25, y: baseY + Math.sin(phase + 1.2) * amp };
      const p2 = { x: w * 0.5, y: baseY - Math.cos(phase + 0.9) * amp * 1.1 };
      const p3 = { x: w * 0.75, y: baseY + Math.sin(phase + 2.3) * amp * 0.85 };
      const p4 = { x: w, y: baseY - Math.sin(phase + 1.5) * amp * 0.6 };

      // Smooth cubic Bézier control points
      const cp0x = w * 0.125;
      const cp0y = p0.y;
      const cp1x = w * 0.125;
      const cp1y = p1.y;

      const cp2x = w * 0.375;
      const cp2y = p1.y;
      const cp3x = w * 0.375;
      const cp3y = p2.y;

      const cp4x = w * 0.625;
      const cp4y = p2.y;
      const cp5x = w * 0.625;
      const cp5y = p3.y;

      const cp6x = w * 0.875;
      const cp6y = p3.y;
      const cp7x = w * 0.875;
      const cp7y = p4.y;

      const crestD =
        `M ${p0.x} ${p0.y.toFixed(1)} ` +
        `C ${cp0x.toFixed(1)} ${cp0y.toFixed(1)}, ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ` +
        `C ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${cp3x.toFixed(1)} ${cp3y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} ` +
        `C ${cp4x.toFixed(1)} ${cp4y.toFixed(1)}, ${cp5x.toFixed(1)} ${cp5y.toFixed(1)}, ${p3.x.toFixed(1)} ${p3.y.toFixed(1)} ` +
        `C ${cp6x.toFixed(1)} ${cp6y.toFixed(1)}, ${cp7x.toFixed(1)} ${cp7y.toFixed(1)}, ${p4.x.toFixed(1)} ${p4.y.toFixed(1)}`;

      const waveD = `${crestD} L ${w} ${h + 120} L 0 ${h + 120} Z`;

      // Secondary translucent leading wave for fluid depth
      const leadAmp = amp * 0.8;
      const leadPhase = phase + 0.6;
      const leadBaseY = baseY - 16 * Math.sin(progress * Math.PI);

      const lp0 = { x: 0, y: leadBaseY + Math.sin(leadPhase) * leadAmp * 0.5 };
      const lp1 = { x: w * 0.25, y: leadBaseY + Math.sin(leadPhase + 1.1) * leadAmp };
      const lp2 = { x: w * 0.5, y: leadBaseY - Math.cos(leadPhase + 0.8) * leadAmp * 1.05 };
      const lp3 = { x: w * 0.75, y: leadBaseY + Math.sin(leadPhase + 2.1) * leadAmp * 0.9 };
      const lp4 = { x: w, y: leadBaseY - Math.sin(leadPhase + 1.4) * leadAmp * 0.6 };

      const leadD =
        `M ${lp0.x} ${lp0.y.toFixed(1)} ` +
        `C ${cp0x.toFixed(1)} ${lp0.y.toFixed(1)}, ${cp1x.toFixed(1)} ${lp1.y.toFixed(1)}, ${lp1.x.toFixed(1)} ${lp1.y.toFixed(1)} ` +
        `C ${cp2x.toFixed(1)} ${lp2.y.toFixed(1)}, ${cp3x.toFixed(1)} ${lp2.y.toFixed(1)}, ${lp2.x.toFixed(1)} ${lp2.y.toFixed(1)} ` +
        `C ${cp4x.toFixed(1)} ${lp3.y.toFixed(1)}, ${cp5x.toFixed(1)} ${lp3.y.toFixed(1)}, ${lp3.x.toFixed(1)} ${lp3.y.toFixed(1)} ` +
        `C ${cp6x.toFixed(1)} ${lp4.y.toFixed(1)}, ${cp7x.toFixed(1)} ${lp4.y.toFixed(1)}, ${lp4.x.toFixed(1)} ${lp4.y.toFixed(1)} ` +
        `L ${w} ${h + 120} L 0 ${h + 120} Z`;

      return { waveD, crestD, leadD };
    };

    const updateWave = (progress: number) => {
      const paths = buildWave(progress, width, height);

      if (clipPathRef.current) {
        clipPathRef.current.setAttribute('d', paths.waveD);
      }
      if (leadWaveRef.current) {
        leadWaveRef.current.setAttribute('d', paths.leadD);
        // Only show leading wave when actively transitioning
        const leadOpacity = progress > 0.01 && progress < 0.99 ? 0.35 : 0;
        leadWaveRef.current.setAttribute('opacity', String(leadOpacity));
      }
      if (glowLineRef.current) {
        glowLineRef.current.setAttribute('d', paths.crestD);
        // Only show illuminated meniscus line during transit
        const glowOpacity = progress > 0.01 && progress < 0.99 ? 1 : 0;
        glowLineRef.current.setAttribute('opacity', String(glowOpacity));
      }
    };

    // Initialize at progress 0 (pure light canvas)
    updateWave(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=100%', // Exactly 1 viewport of scroll: zero dead scroll once fully black
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          updateWave(self.progress);
        },
        onLeave: () => {
          updateWave(1); // 100% black as user scrolls into the next section
        },
        onLeaveBack: () => {
          updateWave(0); // 100% white when scrolling backward
        },
      });
    }, section);

    const handleResize = () => {
      if (!section) return;
      width = section.offsetWidth || window.innerWidth;
      height = section.offsetHeight || window.innerHeight;
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative w-full h-screen h-[100dvh] overflow-hidden select-none isolate bg-clinical"
    >
      {/* SVG Definitions for Vector Liquid Masking */}
      <svg
        className="absolute w-0 h-0 pointer-events-none"
        aria-hidden="true"
        style={{ position: 'absolute', width: 0, height: 0 }}
      >
        <defs>
          <clipPath id="manifesto-liquid-clip" clipPathUnits="userSpaceOnUse">
            <path ref={clipPathRef} d="" />
          </clipPath>
          <linearGradient id="meniscus-glow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C8FF2E" stopOpacity="0.2" />
            <stop offset="30%" stopColor="#C8FF2E" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#FAFAFA" stopOpacity="1" />
            <stop offset="100%" stopColor="#C8FF2E" stopOpacity="0.3" />
          </linearGradient>
          <filter id="meniscus-glow" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* ==============================================================
          LAYER 1: LIGHT CANVAS (STUDIO WHITE - DRY SURFACE)
          ============================================================== */}
      <div className="absolute inset-0 bg-clinical z-0 flex flex-col items-center justify-center px-6 md:px-12 pointer-events-none">
        {/* Subtle technical background grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(#050505 1px, transparent 1px), linear-gradient(90deg, #050505 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Studio Philosophy Content (Light State) */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-5xl">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill border border-void/10 bg-void/[0.03] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-void/70" />
            <span className="font-tech text-[10px] md:text-xs tracking-[0.4em] uppercase font-semibold text-void/70">
              Our Philosophy
            </span>
          </div>

          {/* Main Title */}
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[116px] font-black text-void leading-[0.92] tracking-tight">
            WE MAKE
            <br />
            IT SHINE
          </h2>

          {/* Body Paragraph */}
          <p className="mt-8 font-body text-sm md:text-base text-void/75 max-w-xl leading-relaxed font-normal">
            Every vehicle that enters our studio is a canvas. Every surface is an opportunity 
            for transformation. We don&apos;t just detail cars — we engineer perfection at the molecular level.
          </p>
        </div>

        {/* Technical Corner Brackets (Light State) */}
        <div className="absolute top-8 left-8 w-10 h-10 border-l-2 border-t-2 border-void/15" />
        <div className="absolute top-8 right-8 w-10 h-10 border-r-2 border-t-2 border-void/15" />
        <div className="absolute bottom-8 left-8 w-10 h-10 border-l-2 border-b-2 border-void/15" />
        <div className="absolute bottom-8 right-8 w-10 h-10 border-r-2 border-b-2 border-void/15" />

        {/* Technical coordinate labels */}
        <div className="absolute bottom-8 left-24 hidden md:flex items-center gap-3 text-void/30 font-tech text-[9px] tracking-widest">
          <span>SPEC.02</span>
          <span>•</span>
          <span>NANO-MOLECULAR FINISH</span>
        </div>
      </div>

      {/* ==============================================================
          TRANSLUCENT LEADING FLUID WAVE (FLUID DEPTH & VISCOSITY)
          ============================================================== */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        aria-hidden="true"
      >
        <path
          ref={leadWaveRef}
          d=""
          fill="#050505"
          opacity="0"
          className="transition-opacity duration-150"
        />
      </svg>

      {/* ==============================================================
          LAYER 2: DARK HYDRO COATING (VOID BLACK - SUBMERGED FINISH)
          Vector clipped via SVG #manifesto-liquid-clip
          ============================================================== */}
      <div
        className="absolute inset-0 bg-void z-20 flex flex-col items-center justify-center px-6 md:px-12 pointer-events-none will-change-[clip-path]"
        style={{
          clipPath: 'url(#manifesto-liquid-clip)',
          WebkitClipPath: 'url(#manifesto-liquid-clip)',
        }}
      >
        {/* Subtle hydrodynamic caustics / hex grid */}
        <div className="absolute inset-0 hexagon-bg opacity-20 pointer-events-none" />

        {/* Ambient acid glow behind the text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-acid/10 blur-[120px] pointer-events-none" />

        {/* Submerged Philosophy Content (Dark State) */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-5xl">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill border border-acid/30 bg-acid/5 mb-6 shadow-neon-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-acid animate-pulse" />
            <span className="font-tech text-[10px] md:text-xs tracking-[0.4em] uppercase font-semibold text-acid">
              Our Philosophy
            </span>
          </div>

          {/* Main Title (Glows in Dark State) */}
          <h2
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[116px] font-black text-clinical leading-[0.92] tracking-tight"
            style={{
              textShadow: '0 0 40px rgba(200, 255, 46, 0.25), 0 0 80px rgba(200, 255, 46, 0.1)',
            }}
          >
            WE MAKE
            <br />
            IT SHINE
          </h2>

          {/* Body Paragraph */}
          <p className="mt-8 font-body text-sm md:text-base text-clinical/85 max-w-xl leading-relaxed font-normal">
            Every vehicle that enters our studio is a canvas. Every surface is an opportunity 
            for transformation. We don&apos;t just detail cars — we engineer perfection at the molecular level.
          </p>
        </div>

        {/* Technical Corner Brackets (Glowing Acid State) */}
        <div className="absolute top-8 left-8 w-10 h-10 border-l-2 border-t-2 border-acid/40" />
        <div className="absolute top-8 right-8 w-10 h-10 border-r-2 border-t-2 border-acid/40" />
        <div className="absolute bottom-8 left-8 w-10 h-10 border-l-2 border-b-2 border-acid/40" />
        <div className="absolute bottom-8 right-8 w-10 h-10 border-r-2 border-b-2 border-acid/40" />

        {/* Technical coordinate labels */}
        <div className="absolute bottom-8 left-24 hidden md:flex items-center gap-3 text-acid/60 font-tech text-[9px] tracking-widest">
          <span className="text-acid">SPEC.02</span>
          <span>•</span>
          <span>NANO-MOLECULAR FINISH</span>
        </div>
      </div>

      {/* ==============================================================
          MENISCUS ILLUMINATION LINE (SURFACE TENSION LIQUID CREST)
          ============================================================== */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-30"
        aria-hidden="true"
      >
        <path
          ref={glowLineRef}
          d=""
          fill="none"
          stroke="url(#meniscus-glow-gradient)"
          strokeWidth="2.5"
          filter="url(#meniscus-glow)"
          opacity="0"
          className="transition-opacity duration-150"
        />
      </svg>
    </section>
  );
}