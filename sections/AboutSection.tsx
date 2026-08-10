"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '500+', label: 'Vehicles Transformed' },
  { value: '12', label: 'Expert Technicians' },
  { value: '8', label: 'Years Experience' },
  { value: '100%', label: 'Satisfaction Rate' },
];

const partners = [
  { name: 'Royal Enfield Custom', category: 'Factory Custom Partner' },
  { name: 'Ceramic Pro 9H', category: 'Certified Applicator' },
  { name: '3M Automotive', category: 'Authorized Installer' },
  { name: 'Motul Lubricants', category: 'Official Racing Sponsor' },
  { name: 'SATA Spray Systems', category: 'Precision Equipment' },
  { name: 'Meguiar\'s Premium', category: 'Detailing Partner' },
];

const works = [
  {
    title: 'RE GT 650 Custom Tank',
    category: 'Motorcycle Painting',
    image: '/images/service-bike.jpg',
  },
  {
    title: 'Apex Racing Helmet',
    category: 'Custom Hydro-Dipping',
    image: '/images/service-helmet.jpg',
  },
  {
    title: 'Lattice Ceramic Shield',
    category: '9H Nano Coating',
    image: '/images/service-ceramic.jpg',
  },
  {
    title: 'Hyper-Gloss PPF Wrap',
    category: 'Paint Protection',
    image: '/images/service-paint.jpg',
  },
  {
    title: 'Forged Alloy Restoration',
    category: 'Powder Coating',
    image: '/images/service-alloy.jpg',
  },
  {
    title: 'Multi-Stage Paint Correction',
    category: 'Gloss Enhancement',
    image: '/images/service-detailing.jpg',
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const racerRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const partnersRef = useRef<HTMLDivElement>(null);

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

      // Racer section animation
      gsap.fromTo(
        racerRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: racerRef.current,
            start: 'top 75%',
          },
        }
      );

      // Team section animation
      gsap.fromTo(
        teamRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: teamRef.current,
            start: 'top 75%',
          },
        }
      );

      // Stats animation
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
            },
          }
        );
      }

      // Gallery cards animation
      if (galleryRef.current) {
        gsap.fromTo(
          galleryRef.current.children,
          { opacity: 0, scale: 0.95, y: 45 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: galleryRef.current,
              start: 'top 75%',
            },
          }
        );
      }

      // Partners animation
      if (partnersRef.current) {
        gsap.fromTo(
          partnersRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: partnersRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 md:py-40 bg-void overflow-hidden border-t border-tech/30"
    >
      {/* Header */}
      <div ref={headerRef} className="px-6 md:px-12 mb-20 opacity-0 text-center md:text-left">
        <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid/50 block mb-3">
          Behind the Craft
        </span>
        <h2 className="font-display text-4xl md:text-6xl font-black text-clinical tracking-tight">
          ABOUT THE STUDIO
        </h2>
      </div>

      {/* 1. Racer Founder Section */}
      <div ref={racerRef} className="px-6 md:px-12 mb-32 opacity-0">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          {/* Racer Photo */}
          <div className="w-full lg:w-5/12">
            <div className="relative group">
              {/* Main Photo Frame */}
              <div className="aspect-[4/5] overflow-hidden border border-acid/30 bg-void/90 relative">
                <img
                  src="/images/racer-owner.png"
                  alt="Vikram Singh - Owner & Racer"
                  className="w-full h-full object-cover grayscale contrast-[1.1] brightness-[0.95] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                
                {/* Tech Scan Line Overlay */}
                <div className="scan-line" />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent pointer-events-none" />
                
                {/* Racer Plate Overlay */}
                <div className="absolute top-4 left-4 bg-void/80 border border-acid/40 px-3 py-1 font-tech text-[9px] tracking-[0.2em] text-acid">
                  PILOT #77 // RE GT CUP RACER
                </div>
              </div>

              {/* Decorative Frame Elements */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t border-l border-acid/40" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b border-r border-acid/40" />
              <div className="absolute -top-3 right-8 font-tech text-[8px] text-acid/20 tracking-[0.2em]">
                SYS.REF.077
              </div>
            </div>
          </div>

          {/* Racer Bio */}
          <div className="w-full lg:w-7/12">
            <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid block mb-4">
              01 // The Racing Pedigree
            </span>
            <h3 className="font-display text-3xl md:text-5xl font-black text-clinical tracking-tight mb-8">
              TRACK-BRED
              <br />
              <span className="text-acid">SURFACE</span> ENGINEERING
            </h3>
            
            <div className="space-y-6 text-clinical/70 text-sm md:text-base leading-relaxed">
              <p>
                Hydro Concept was founded by <strong>Vikram Singh</strong>, an active competitor in the Royal Enfield Continental GT Cup.
                When you race custom-built machines on the track at top speeds, you learn that sub-millimeter precision makes or breaks performance. You develop an obsession with aerodynamic flow, composite materials, and high-performance surface protection.
              </p>
              <p>
                This racing heritage runs directly through our detailing studio's DNA. We apply the exact same uncompromising racing standards to every project. Whether it's a self-healing PPF wrap on a supercar, a multi-stage paint correction, or custom hydro-dipping a performance helmet, we engineer perfection.
              </p>
              
              {/* Quote Block */}
              <div className="border-l border-acid pl-6 my-8 py-2 bg-void/30 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-acid/25 to-transparent" />
                <p className="italic text-clinical/90 font-display text-base md:text-lg mb-2">
                  "On the race track, there is no room for compromise. In our studio, we live by that same rule. Every vehicle is a high-performance canvas that deserves nothing less than perfection."
                </p>
                <span className="font-tech text-[10px] tracking-[0.2em] text-acid uppercase block">
                  — Vikram Singh, Founder & Pilot #77
                </span>
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-acid/25 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Co-Founders & Business Partners Section */}
      <div ref={teamRef} className="px-6 md:px-12 mb-32 opacity-0">
        <div className="mb-12 text-center lg:text-left">
          <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid block mb-3">
            01b // The Leadership Team
          </span>
          <h3 className="font-display text-2xl md:text-4xl font-black text-clinical tracking-tight">
            BUSINESS PARTNERS & CO-FOUNDERS
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Partner 1: Kabir Dev */}
          <div className="flex flex-col sm:flex-row gap-6 items-center p-6 border border-tech/30 bg-void/50 backdrop-blur-sm relative group hover:border-acid/30 transition-all duration-500">
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-acid/0 group-hover:border-acid/30 transition-all duration-500" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-acid/0 group-hover:border-acid/30 transition-all duration-500" />
            
            <div className="w-36 h-36 flex-shrink-0 overflow-hidden border border-tech/30 relative">
              <img
                src="/images/partner-kabir.png"
                alt="Kabir Dev - Co-Founder"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="scan-line opacity-50" />
            </div>
            
            <div className="text-center sm:text-left">
              <span className="font-tech text-[9px] tracking-[0.2em] text-acid uppercase block mb-1">
                Co-Founder & Technical Art Director
              </span>
              <h4 className="font-display text-xl font-bold text-clinical mb-3 group-hover:text-acid transition-colors duration-300">
                Kabir Dev
              </h4>
              <p className="text-xs text-clinical/60 leading-relaxed">
                Leads our custom painting and hydro-dipping studio. With deep expertise in automotive art and paint chemistry, he transforms visual concepts into highly-durable, show-stopping custom finishes.
              </p>
            </div>
          </div>

          {/* Partner 2: Arjun Mehta */}
          <div className="flex flex-col sm:flex-row gap-6 items-center p-6 border border-tech/30 bg-void/50 backdrop-blur-sm relative group hover:border-acid/30 transition-all duration-500">
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-acid/0 group-hover:border-acid/30 transition-all duration-500" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-acid/0 group-hover:border-acid/30 transition-all duration-500" />
            
            <div className="w-36 h-36 flex-shrink-0 overflow-hidden border border-tech/30 relative">
              <img
                src="/images/partner-arjun.png"
                alt="Arjun Mehta - Co-Founder"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="scan-line opacity-50" />
            </div>
            
            <div className="text-center sm:text-left">
              <span className="font-tech text-[9px] tracking-[0.2em] text-acid uppercase block mb-1">
                Co-Founder & Operations Director
              </span>
              <h4 className="font-display text-xl font-bold text-clinical mb-3 group-hover:text-acid transition-colors duration-300">
                Arjun Mehta
              </h4>
              <p className="text-xs text-clinical/60 leading-relaxed">
                Directs detailing operations, workflow quality, and chemical application procedures. Brings over a decade of expertise in detailing logistics, ensuring paint protection film and ceramic applications are flawless.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Stats HUD Panel */}
      <div className="px-6 md:px-12 mb-32">
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 border-y border-tech/30 py-10 gap-8 bg-void/20 backdrop-blur-sm"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center md:text-left md:pl-10 md:border-l first:border-l-0 border-tech/20 group"
            >
              <span className="font-display text-4xl md:text-5xl font-black text-clinical group-hover:text-acid transition-colors duration-500 block mb-2">
                {stat.value}
              </span>
              <span className="font-tech text-[10px] tracking-[0.2em] uppercase text-clinical/40">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Works Gallery Section */}
      <div className="mb-32">
        <div className="px-6 md:px-12 mb-12">
          <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid block mb-3">
            02 // Proving Grounds
          </span>
          <h3 className="font-display text-2xl md:text-4xl font-black text-clinical tracking-tight">
            TRANSFORMATION ARCHIVES
          </h3>
        </div>

        <div
          ref={galleryRef}
          className="px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {works.map((work) => (
            <div
              key={work.title}
              className="relative group overflow-hidden border border-tech/30 bg-void aspect-[4/3]"
              data-cursor-hover
            >
              {/* Image */}
              <img
                src={work.image}
                alt={work.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-void/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-6 z-10 border-t border-acid/20">
                <span className="font-tech text-[8px] tracking-[0.2em] text-acid">
                  PROJECT SPECIFICATION // DATA
                </span>
                
                <div>
                  <h4 className="font-display text-lg font-black text-clinical tracking-tight mb-1 group-hover:text-acid transition-colors duration-300">
                    {work.title}
                  </h4>
                  <span className="font-tech text-[9px] tracking-[0.15em] uppercase text-clinical/50">
                    {work.category}
                  </span>
                </div>
              </div>

              {/* Corner Accents */}
              <div className="absolute bottom-3 left-3 w-3 h-3 border-l border-b border-acid/0 group-hover:border-acid/30 transition-all duration-500 z-20" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-r border-b border-acid/0 group-hover:border-acid/30 transition-all duration-500 z-20" />
            </div>
          ))}
        </div>
      </div>

      {/* 5. Partners Section */}
      <div>
        <div className="px-6 md:px-12 mb-12">
          <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid block mb-3">
            03 // Credentials
          </span>
          <h3 className="font-display text-2xl md:text-4xl font-black text-clinical tracking-tight">
            TECHNICAL PARTNERS & BRANDS
          </h3>
        </div>
        
        <div
          ref={partnersRef}
          className="px-6 md:px-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="p-6 border border-tech/20 bg-void/50 backdrop-blur-sm text-center group hover:border-acid/30 transition-all duration-500 relative overflow-hidden"
              data-cursor-hover
            >
              {/* Corner indicator */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-acid/0 group-hover:border-acid/40 transition-all duration-500" />
              
              <span className="font-display text-xs md:text-sm font-black text-clinical group-hover:text-acid transition-colors duration-500 block mb-1">
                {partner.name}
              </span>
              <span className="font-tech text-[8px] tracking-[0.1em] uppercase text-clinical/40 group-hover:text-clinical/60 transition-colors duration-500 block">
                {partner.category}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(#FAFAFA 1px, transparent 1px), linear-gradient(90deg, #FAFAFA 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
    </section>
  );
}