"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  getTeamMembers,
  getGalleryItems,
  TeamMemberData,
  GalleryItemData,
} from '@/sanity/lib/fetchers';
import {
  FALLBACK_TEAM_MEMBERS,
  FALLBACK_GALLERY_ITEMS,
} from '@/lib/studio-fallbacks';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '500+', label: 'Vehicles Transformed' },
  { value: '12', label: 'Expert Technicians' },
  { value: '8', label: 'Years Experience' },
  { value: '100%', label: 'Satisfaction Rate' },
];

export default function AboutSection() {
  const [team, setTeam] = useState<TeamMemberData[]>(FALLBACK_TEAM_MEMBERS);
  const [works, setWorks] = useState<GalleryItemData[]>(() => {
    const aboutWorks = FALLBACK_GALLERY_ITEMS.filter((item) => item.featuredInAbout);
    return aboutWorks.length > 0 ? aboutWorks : FALLBACK_GALLERY_ITEMS.slice(0, 6);
  });
  const [loading, setLoading] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const racerRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const [teamData, galleryData] = await Promise.all([
        getTeamMembers(),
        getGalleryItems(),
      ]);
      if (!cancelled) {
        setTeam(teamData);
        const aboutWorks = galleryData.filter((item) => item.featuredInAbout);
        setWorks(aboutWorks.length > 0 ? aboutWorks : galleryData.slice(0, 6));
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

      if (racerRef.current) {
        gsap.fromTo(
          racerRef.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: racerRef.current,
              start: 'top 80%',
            },
          }
        );
      }

      if (teamRef.current) {
        gsap.fromTo(
          teamRef.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: teamRef.current,
              start: 'top 80%',
            },
          }
        );
      }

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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (loading || !galleryRef.current || galleryRef.current.children.length === 0) return;
    const ctx = gsap.context(() => {
      if (galleryRef.current) {
        gsap.fromTo(
          galleryRef.current.children,
          { opacity: 0, scale: 0.96, y: 35 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: galleryRef.current,
              start: 'top 85%',
            },
          }
        );
      }
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, [loading, works]);

  const founder = team.find((m) => m.isFounder) || team[0];
  const partners = team.filter((m) => m._id !== founder?._id);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-12 md:py-20 bg-void overflow-hidden border-t border-tech/30"
    >
      {/* Header */}
      <div ref={headerRef} className="px-6 md:px-12 mb-12 md:mb-14 opacity-0 text-center md:text-left">
        <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid/50 block mb-3">
          Behind the Craft
        </span>
        <h1 className="font-display text-4xl md:text-6xl font-black text-clinical tracking-tight">
          ABOUT THE STUDIO
        </h1>
      </div>

      {/* 1. Racer Founder Section */}
      {founder && (
        <div ref={racerRef} className="px-6 md:px-12 mb-16 md:mb-20">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            {/* Racer Photo */}
            <div className="w-full lg:w-5/12">
              <div className="relative group">
                <div className="aspect-[4/5] overflow-hidden border border-acid/30 bg-void/90 relative">
                  {founder.photoUrl && (
                    <img
                      src={founder.photoUrl}
                      alt={`${founder.name} - ${founder.role}`}
                      className="w-full h-full object-cover grayscale contrast-[1.1] brightness-[0.95] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent pointer-events-none" />
                  {founder.badge && (
                    <div className="absolute top-4 left-4 bg-void/80 border border-acid/40 px-3 py-1 font-tech text-[9px] tracking-[0.2em] text-acid">
                      {founder.badge}
                    </div>
                  )}
                </div>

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
              <h2 className="font-display text-3xl md:text-5xl font-black text-clinical tracking-tight mb-8">
                TRACK-BRED
                <br />
                <span className="text-acid">SURFACE</span> ENGINEERING
              </h2>

              <div className="space-y-6 text-clinical/70 text-sm md:text-base leading-relaxed">
                {(founder.bio || '')
                  .split('\n\n')
                  .filter(Boolean)
                  .map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}

                {founder.quote && (
                  <div className="border-l border-acid pl-6 my-8 py-2 bg-void/30 backdrop-blur-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-acid/25 to-transparent" />
                    <p className="italic text-clinical/90 font-display text-base md:text-lg mb-2">
                      &ldquo;{founder.quote}&rdquo;
                    </p>
                    <span className="font-tech text-[10px] tracking-[0.2em] text-acid uppercase block">
                      — {founder.name}, {founder.role}
                    </span>
                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-acid/25 to-transparent" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Co-Founders & Business Partners Section */}
      {partners.length > 0 && (
        <div ref={teamRef} className="px-6 md:px-12 mb-16 md:mb-20">
          <div className="mb-12 text-center lg:text-left">
            <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid block mb-3">
              01b // The Leadership Team
            </span>
            <h2 className="font-display text-2xl md:text-4xl font-black text-clinical tracking-tight">
              BUSINESS PARTNERS &amp; CO-FOUNDERS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {partners.map((partner) => (
              <div
                key={partner._id || partner.name}
                className="flex flex-col sm:flex-row gap-6 items-center p-6 border border-tech/30 bg-void/50 backdrop-blur-sm relative group hover:border-acid/30 transition-all duration-500"
              >
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-acid/0 group-hover:border-acid/30 transition-all duration-500" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-acid/0 group-hover:border-acid/30 transition-all duration-500" />

                <div className="w-36 h-36 flex-shrink-0 overflow-hidden border border-tech/30 relative bg-tech/20">
                  {partner.photoUrl && (
                    <img
                      src={partner.photoUrl}
                      alt={`${partner.name} - ${partner.role}`}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  )}
                </div>

                <div className="text-center sm:text-left">
                  <span className="font-tech text-[9px] tracking-[0.2em] text-acid uppercase block mb-1">
                    {partner.role}
                  </span>
                  <h3 className="font-display text-xl font-bold text-clinical mb-3 group-hover:text-acid transition-colors duration-300">
                    {partner.name}
                  </h3>
                  <p className="text-xs text-clinical/60 leading-relaxed">
                    {partner.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Stats HUD Panel */}
      <div className="px-6 md:px-12 mb-16 md:mb-20">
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
      <div className="mb-16 md:mb-20">
        <div className="px-6 md:px-12 mb-12">
          <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid block mb-3">
            02 // Proving Grounds
          </span>
          <h2 className="font-display text-2xl md:text-4xl font-black text-clinical tracking-tight">
            TRANSFORMATION ARCHIVES
          </h2>
        </div>

        <div
          ref={galleryRef}
          className="px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {works.map((work) => (
            <div
              key={work._id || work.title}
              className="relative group overflow-hidden border border-tech/30 bg-void aspect-[4/3]"
              data-cursor-hover
            >
              {work.videoUrl && !work.coverImageUrl ? (
                <video
                  src={work.videoUrl}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : work.coverImageUrl ? (
                <img
                  src={work.coverImageUrl}
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : null}

              <div className="absolute inset-0 bg-void/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-6 z-10 border-t border-acid/20">
                <span className="font-tech text-[8px] tracking-[0.2em] text-acid">
                  PROJECT SPECIFICATION // DATA
                </span>

                <div>
                  <h3 className="font-display text-lg font-black text-clinical tracking-tight mb-1 group-hover:text-acid transition-colors duration-300">
                    {work.title}
                  </h3>
                  <span className="font-tech text-[9px] tracking-[0.2em] text-clinical/50 uppercase">
                    {work.tag || work.categoryLabel || work.vehicle}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-acid font-tech text-[9px] tracking-[0.2em] uppercase">
                  <span>Inspection Ready</span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                </div>
              </div>

              <div className="absolute top-3 left-3 w-3 h-3 border-l border-t border-acid/0 group-hover:border-acid/30 transition-all duration-500 z-20" />
              <div className="absolute top-3 right-3 w-3 h-3 border-r border-t border-acid/0 group-hover:border-acid/30 transition-all duration-500 z-20" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-l border-b border-acid/0 group-hover:border-acid/30 transition-all duration-500 z-20" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-r border-b border-acid/0 group-hover:border-acid/30 transition-all duration-500 z-20" />
            </div>
          ))}
        </div>
      </div>

      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(#FAFAFA 1px, transparent 1px), linear-gradient(90deg, #FAFAFA 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
    </section>
  );
}
