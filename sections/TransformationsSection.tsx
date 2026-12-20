"use client";
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getGalleryItems, GalleryItemData } from '@/sanity/lib/fetchers';
import { FALLBACK_GALLERY_ITEMS } from '@/lib/studio-fallbacks';

gsap.registerPlugin(ScrollTrigger);

export default function TransformationsSection() {
  const [transformations, setTransformations] = useState<GalleryItemData[]>(() => {
    const featured = FALLBACK_GALLERY_ITEMS.filter((item) => item.featuredOnHome);
    return featured.length > 0 ? featured : FALLBACK_GALLERY_ITEMS.slice(0, 3);
  });
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const items = await getGalleryItems();
      if (!cancelled) {
        const featured = items.filter((item) => item.featuredOnHome);
        setTransformations(featured.length > 0 ? featured : items.slice(0, 3));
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

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (transformations.length === 0) return;

    const ctx = gsap.context(() => {
      cardsRef.current.slice(0, transformations.length).forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
            },
            delay: i * 0.1,
          }
        );
      });
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, [transformations]);

  return (
    <section
      id="transformations"
      ref={sectionRef}
      className="relative w-full pt-12 md:pt-16 pb-8 md:pb-10 bg-void overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-acid/5 blur-[200px] pointer-events-none" />

      {/* Header */}
      <div ref={headerRef} className="px-6 md:px-12 mb-10 md:mb-12 opacity-0">
        <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid/50 block mb-3">
          Portfolio
        </span>
        <h2 className="font-display text-[28px] sm:text-5xl md:text-6xl lg:text-7xl font-black text-clinical tracking-tight leading-[1.02]">
          FEATURED
          <br />
          <span className="text-gradient">TRANSFORMATIONS</span>
        </h2>
      </div>

      {/* Cards */}
      <div className="px-6 md:px-12 space-y-12 md:space-y-16">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="w-full h-[320px] border border-tech/30 bg-tech/10 animate-pulse"
            />
          ))
        ) : transformations.length === 0 ? (
          <div className="border border-tech/30 bg-tech/10 p-10 text-center">
            <p className="font-tech text-xs tracking-[0.2em] uppercase text-clinical/50">
              Featured transformations will appear here once uploaded in Sanity Studio.
            </p>
          </div>
        ) : (
          transformations.map((item, i) => (
            <div
              key={item._id || item.title}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              className={`flex flex-col ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center group`}
            >
              {/* Media */}
              <div className="w-full md:w-3/5 relative overflow-hidden">
                <div className="aspect-[16/9] overflow-hidden border border-tech/30 bg-tech/20 relative">
                  {item.videoUrl ? (
                    <video
                      src={item.videoUrl}
                      poster={item.coverImageUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : item.coverImageUrl ? (
                    <img
                      src={item.coverImageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />
                </div>

                {/* Corner accents */}
                <div className="absolute top-3 left-3 w-8 h-8 border-l border-t border-acid/30" />
                <div className="absolute bottom-3 right-3 w-8 h-8 border-r border-b border-acid/30" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-acid/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Content */}
              <div className="w-full md:w-2/5">
                <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-acid/60 block mb-3">
                  {item.tag || item.categoryLabel || item.vehicle}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-clinical mb-4 group-hover:text-acid transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-clinical/50 leading-relaxed mb-6">
                  {item.description}
                </p>
                <Link
                  href="/gallery"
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
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Glow line */}
      <div className="mt-12 md:mt-14 px-6 md:px-12">
        <div className="glow-line" />
      </div>
    </section>
  );
}
