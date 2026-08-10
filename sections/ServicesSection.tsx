"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ServiceCard {
  title: string;
  code: string;
  image: string;
  description: string;
}

const services: ServiceCard[] = [
  {
    title: 'Hydro Dipping',
    code: 'SYS.01',
    image: '/images/service-hydro.jpg',
    description: 'Water transfer printing for intricate patterns on any surface',
  },
  {
    title: 'Ceramic Coating',
    code: 'SYS.02',
    image: '/images/service-ceramic.jpg',
    description: 'Nano-ceramic protection with 9H hardness rating',
  },
  {
    title: 'Paint Protection',
    code: 'SYS.03',
    image: '/images/service-paint.jpg',
    description: 'Self-healing PPF for ultimate paint preservation',
  },
  {
    title: 'Alloy Restoration',
    code: 'SYS.04',
    image: '/images/service-alloy.jpg',
    description: 'Complete wheel refurbishment and powder coating',
  },
  {
    title: 'Car Detailing',
    code: 'SYS.05',
    image: '/images/service-detailing.jpg',
    description: 'Multi-stage paint correction and gloss enhancement',
  },
  {
    title: 'Bike Painting',
    code: 'SYS.06',
    image: '/images/service-bike.jpg',
    description: 'Custom motorcycle paint jobs and hydro dipping',
  },
  {
    title: 'Helmet Custom',
    code: 'SYS.07',
    image: '/images/service-helmet.jpg',
    description: 'Personalized helmet designs with premium finishes',
  },
  {
    title: 'Interior Detail',
    code: 'SYS.08',
    image: '/images/studio.jpg',
    description: 'Deep interior cleaning and leather conditioning',
  },
];

function TiltCard({ service, index }: { service: ServiceCard; index: number }) {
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
          {service.code}
        </span>
        <span className="absolute top-3 right-3 font-tech text-[9px] tracking-[0.2em] text-acid/40 z-10">
          H20.TRANSFER
        </span>

        {/* Image */}
        <div className="relative h-[240px] md:h-[280px] overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />
          
          {/* Neon border glow on hover */}
          <div className="absolute inset-0 border border-acid/0 group-hover:border-acid/40 transition-all duration-500"
            style={{
              boxShadow: 'inset 0 0 30px rgba(200, 255, 46, 0)',
            }}
          />
        </div>

        {/* Content */}
        <div className="p-5 relative">
          <h3 className="font-display text-lg font-bold tracking-wide text-clinical group-hover:text-acid transition-colors duration-300 mb-2">
            {service.title}
          </h3>
          <p className="font-body text-xs text-clinical/50 leading-relaxed">
            {service.description}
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
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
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
      // If the scroll is mostly horizontal (e.g. from trackpad horizontal swipe), let native handle it
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }

      const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
      let newScroll = targetScrollLeft + e.deltaY;
      newScroll = Math.max(0, Math.min(newScroll, maxScroll));

      // Prevent page vertical scroll and animate horizontally only if there's remaining room to scroll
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
      // Sync scroll target when user scrolls natively (e.g. trackpad, scrollbar drag)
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
      className="relative w-full min-h-screen bg-clinical overflow-hidden"
    >
      {/* Section Header */}
      <div
        ref={headerRef}
        className="absolute top-0 left-0 w-full z-20 pt-24 pb-8 px-6 md:px-12 opacity-0"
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
        className="w-full overflow-x-auto scrollbar-none h-screen flex items-center"
      >
        {/* Horizontal scrolling cards */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-6 pl-6 md:pl-12 pt-48 pb-20"
          style={{ width: 'max-content' }}
        >
          {services.map((service, i) => (
            <TiltCard key={service.code} service={service} index={i} />
          ))}
          
          {/* End card */}
          <div className="flex-shrink-0 w-[280px] md:w-[340px] h-[380px] md:h-[420px] flex flex-col items-center justify-center border border-tech/30 bg-void/5 mr-12">
            <span className="font-display text-3xl md:text-4xl font-black text-void/10 mb-4">
              14+
            </span>
            <span className="font-tech text-xs tracking-[0.3em] uppercase text-tech/50 mb-6">
              Services Available
            </span>
            <button
              className="liquid-fill-btn px-6 py-3 rounded-pill border border-void/30 text-void font-tech text-xs tracking-[0.15em] uppercase"
              data-cursor-hover
            >
              View All
            </button>
          </div>
        </div>
      </div>

      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#1A1A1A 1px, transparent 1px), linear-gradient(90deg, #1A1A1A 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
    </section>
  );
}