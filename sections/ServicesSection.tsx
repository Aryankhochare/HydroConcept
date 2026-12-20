"use client";
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getServices, ServiceItemData } from '@/sanity/lib/fetchers';
import { FALLBACK_SERVICES } from '@/lib/studio-fallbacks';

gsap.registerPlugin(ScrollTrigger);

function TiltCard({ service, index }: { service: ServiceItemData; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    let rect: DOMRect | null = null;
    let rafId: number | null = null;

    const handleMouseEnter = () => {
      rect = card.getBoundingClientRect();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!rect) {
        rect = card.getBoundingClientRect();
      }

      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(() => {
        if (!rect) return;
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(10px)`;
      });
    };

    const handleMouseLeave = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      rect = null;
      card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const title = service.shortTitle || service.name;
  const description = service.shortDescription || service.tagline || '';

  return (
    <div
      ref={cardRef}
      className="service-card-3d flex-shrink-0 w-[320px] md:w-[380px] group"
      style={{
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        animationDelay: `${index * 0.1}s`,
        willChange: 'transform',
      }}
      data-cursor-hover
    >
      <div className="relative overflow-hidden border border-tech bg-void/80 backdrop-blur-sm">
        {/* Corner codes */}
        <span className="absolute top-3 left-3 font-tech text-[9px] tracking-[0.2em] text-acid/40 z-10">
          {service.code || `SYS.0${index + 1}`}
        </span>
        <span className="absolute top-3 right-3 font-tech text-[9px] tracking-[0.2em] text-acid/40 z-10">
          H20.TRANSFER
        </span>

        {/* Media */}
        <div className="relative h-[240px] md:h-[280px] overflow-hidden bg-tech/30">
          {service.showcaseVideoUrl ? (
            <video
              src={service.showcaseVideoUrl}
              poster={service.heroImageUrl}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : service.heroImageUrl ? (
            <img
              src={service.heroImageUrl}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-tech text-[10px] tracking-[0.2em] uppercase text-clinical/30">
              {title}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />

          {/* Neon border glow on hover */}
          <div
            className="absolute inset-0 border border-acid/0 group-hover:border-acid/40 transition-all duration-500"
            style={{
              boxShadow: 'inset 0 0 30px rgba(200, 255, 46, 0)',
            }}
          />
        </div>

        {/* Content */}
        <div className="p-5 relative">
          <h3 className="font-display text-lg font-bold tracking-wide text-clinical group-hover:text-acid transition-colors duration-300 mb-2">
            {title}
          </h3>
          <p className="font-body text-xs text-clinical/50 leading-relaxed">
            {description}
          </p>

          {/* Animated line */}
          <div className="mt-4 h-[1px] bg-tech relative overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-0 bg-acid group-hover:w-full transition-all duration-700" />
          </div>
        </div>

        {/* Bottom corner accents */}
        <div className="absolute bottom-3 left-3 w-4 h-4 border-l border-b border-acid/0 group-hover:border-acid/40 transition-all duration-500" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-r border-b border-acid/0 group-hover:border-acid/40 transition-all duration-500" />
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const [services, setServices] = useState<ServiceItemData[]>(() =>
    FALLBACK_SERVICES.filter((s) => s.showOnHome !== false)
  );
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const data = await getServices();
      if (!cancelled) {
        setServices(data.filter((s) => s.showOnHome !== false));
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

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
    }, sectionRef);

    const wrapper = scrollWrapperRef.current;
    if (!wrapper) return () => ctx.revert();

    let targetScrollLeft = wrapper.scrollLeft;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }

      const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
      let newScroll = targetScrollLeft + e.deltaY;
      newScroll = Math.max(0, Math.min(newScroll, maxScroll));

      if (
        (e.deltaY > 0 && targetScrollLeft < maxScroll) ||
        (e.deltaY < 0 && targetScrollLeft > 0)
      ) {
        e.preventDefault();
        e.stopPropagation();
        targetScrollLeft = newScroll;

        gsap.to(wrapper, {
          scrollLeft: targetScrollLeft,
          duration: 0.6,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    const handleScroll = () => {
      if (!gsap.isTweening(wrapper)) {
        targetScrollLeft = wrapper.scrollLeft;
      }
    };

    wrapper.addEventListener('wheel', handleWheel, { passive: false });
    wrapper.addEventListener('scroll', handleScroll);

    return () => {
      ctx.revert();
      wrapper.removeEventListener('wheel', handleWheel);
      wrapper.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full md:min-h-screen bg-clinical overflow-hidden py-16 md:py-0"
    >
      {/* Section Header */}
      <div
        ref={headerRef}
        className="relative md:absolute md:top-0 md:left-0 w-full z-20 pt-2 md:pt-24 pb-6 md:pb-8 px-6 md:px-12 opacity-0"
        style={{
          background: 'linear-gradient(to bottom, #FAFAFA 60%, transparent)',
        }}
      >
        <div className="flex items-end justify-between">
          <div>
            <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-tech/50 block mb-2">
              What We Do
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-black text-void tracking-tight">
              SERVICES
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <div className="w-8 h-[1px] bg-tech/20" />
            <span className="font-tech text-[10px] tracking-[0.2em] text-tech/40">
              SCROLL TO EXPLORE
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal scrolling cards wrapper */}
      <div
        ref={scrollWrapperRef}
        className="w-full overflow-x-auto scrollbar-none md:h-screen flex items-center"
      >
        {/* Horizontal scrolling cards */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-5 md:gap-6 pl-6 md:pl-12 pt-2 pb-6 md:pt-48 md:pb-20"
          style={{ width: 'max-content' }}
        >
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[320px] md:w-[380px] h-[380px] border border-tech/20 bg-void/10 animate-pulse"
              />
            ))
          ) : (
            services.map((service, i) => (
              <TiltCard key={service._id || service.slug} service={service} index={i} />
            ))
          )}

          {/* End card */}
          <div className="flex-shrink-0 w-[280px] md:w-[340px] h-[380px] md:h-[420px] flex flex-col items-center justify-center border border-tech/30 bg-void/5 mr-12">
            <span className="font-display text-3xl md:text-4xl font-black text-void/10 mb-4">
              {services.length > 0 ? `${services.length}+` : '14+'}
            </span>
            <span className="font-tech text-xs tracking-[0.3em] uppercase text-tech/50 mb-6">
              Services Available
            </span>
            <Link
              href="/services"
              className="liquid-fill-btn px-6 py-3 rounded-pill border border-void/30 text-void font-tech text-xs tracking-[0.15em] uppercase"
              data-cursor-hover
            >
              View All
            </Link>
          </div>
        </div>
      </div>

      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#1A1A1A 1px, transparent 1px), linear-gradient(90deg, #1A1A1A 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
    </section>
  );
}
