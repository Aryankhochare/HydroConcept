"use client";

import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import { Briefcase, ArrowRight, CheckCircle2, Sparkles, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';

interface JobPosition {
  id: string;
  title: string;
  department: string;
  type: string;
  experience: string;
  description: string;
  requirements: string[];
}

const OPEN_POSITIONS: JobPosition[] = [
  {
    id: 'ppf-installer',
    title: 'Senior Paint Protection Film (PPF) Master',
    department: 'Surface Protection Bay',
    type: 'Full-Time',
    experience: '3+ Years Certified Experience',
    description: 'Lead installer responsible for precision bulk and digital plot installations on high-end exotics, supercars, and luxury vehicles with wrapped edges.',
    requirements: [
      'Proven expertise in edge-tucking without disassembly of critical sensors',
      'Flawless knife-less and cleanroom squeegee techniques with zero stretch marks',
      'Certification from recognized film manufacturers (XPEL, SunTek, Stek or 3M)',
    ],
  },
  {
    id: 'paint-correction',
    title: 'Concourse Paint Correction Specialist',
    department: 'Optical Refinement Lab',
    type: 'Full-Time',
    experience: '2+ Years Rotary Experience',
    description: 'Master detailer tasked with ultrasonic clearcoat measurement, multi-stage rotary compounding, and mirror-finish jeweling before ceramic application.',
    requirements: [
      'Deep understanding of paint hardness variants across European, Japanese, and American OEMs',
      'Zero-filler compound discipline—delivering authentic defect elimination',
      'Meticulous masking and edge tape safety protocols',
    ],
  },
  {
    id: 'hydro-technician',
    title: 'Hydro Dipping Artisan & Spray Booth Tech',
    department: 'Immersion Printing Division',
    type: 'Full-Time',
    experience: '2+ Years Automotive Paint / Immersion',
    description: 'Specialist responsible for component prep, basecoat spraying, chemical film activator calibration, and immersion transfer printing on complex contours.',
    requirements: [
      'Experience handling 2K automotive primers, basecoats, and high-solid clearcoats',
      'Precise temperature and activator balance timing for zero pattern stretching',
      'Comfort working in climate-controlled downdraft spray booths',
    ],
  },
];

export default function CareersPage() {
  const router = useRouter();

  const handleNavigate = useCallback(
    (id: string) => {
      if (id === 'about') router.push('/about');
      else if (id === 'services') router.push('/services');
      else if (id === 'gallery') router.push('/gallery');
      else if (id === 'configurator') router.push('/configurator');
      else if (id === 'contact') router.push('/contact');
      else if (id === 'hero') router.push('/');
      else router.push(`/#${id}`);
    },
    [router]
  );

  return (
    <div className="min-h-screen bg-void text-clinical flex flex-col">
      <Navigation onNavigate={handleNavigate} />

      <main className="flex-1 w-full pt-28 pb-20">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <Briefcase className="w-4 h-4 text-acid" />
              <span className="font-tech text-xs tracking-[0.3em] text-acid uppercase font-semibold">
                Join The Cleanroom Guild
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-black text-clinical tracking-tight uppercase">
              CAREERS AT <span className="text-gradient">HYDRO CONCEPT</span>
            </h1>
            <p className="font-body text-base text-clinical/60 mt-3 max-w-xl">
              We are expanding our elite team of surface preservation chemists, PPF installers, and automotive artists. Work with the rarest machinery in an uncompromising cleanroom environment.
            </p>
          </div>

          {/* Studio Culture Perks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            <div className="p-5 rounded-2xl bg-tech/20 border border-clinical/15">
              <span className="font-display text-xs font-bold text-acid uppercase block mb-1">State-of-the-Art Bays</span>
              <p className="font-body text-xs text-clinical/60">Filtered air, HEPA extraction, and 5000K daylight lighting.</p>
            </div>
            <div className="p-5 rounded-2xl bg-tech/20 border border-clinical/15">
              <span className="font-display text-xs font-bold text-acid uppercase block mb-1">Elite Machinery</span>
              <p className="font-body text-xs text-clinical/60">Direct hands-on craft with modern hypercars and rare classics.</p>
            </div>
            <div className="p-5 rounded-2xl bg-tech/20 border border-clinical/15">
              <span className="font-display text-xs font-bold text-acid uppercase block mb-1">Top Tier Compensation</span>
              <p className="font-body text-xs text-clinical/60">Competitive salary, performance bonuses, and continuous tooling training.</p>
            </div>
          </div>

          {/* Job Listings */}
          <div className="space-y-6">
            {OPEN_POSITIONS.map((job) => (
              <div
                key={job.id}
                className="p-6 sm:p-8 rounded-3xl bg-tech/20 border border-clinical/15 backdrop-blur-xl hover:border-acid/50 transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="font-tech text-[10px] text-acid font-semibold uppercase tracking-wider block">
                      {job.department}
                    </span>
                    <h2 className="font-display text-xl font-bold text-clinical uppercase">
                      {job.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 font-tech text-xs text-clinical/60">
                    <span className="px-2.5 py-1 rounded-full bg-void/80 border border-clinical/15">{job.type}</span>
                    <span className="px-2.5 py-1 rounded-full bg-acid/10 border border-acid/20 text-acid">{job.experience}</span>
                  </div>
                </div>

                <p className="font-body text-sm text-clinical/70 leading-relaxed">
                  {job.description}
                </p>

                <div className="pt-2">
                  <span className="font-tech text-xs text-clinical/50 uppercase tracking-wider block mb-2">
                    Key Competencies:
                  </span>
                  <ul className="space-y-1.5">
                    {job.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-clinical/60 font-body">
                        <CheckCircle2 className="w-3.5 h-3.5 text-acid shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-clinical/10 flex items-center justify-between">
                  <span className="font-tech text-xs text-clinical/40">
                    Location: Studio Headquarters (On-Site Bay)
                  </span>
                  <a
                    href={`mailto:careers@hydroconcept.com?subject=Application:%20${encodeURIComponent(job.title)}`}
                    className="liquid-fill-btn px-5 py-2 rounded-xl bg-acid text-void font-display text-xs font-bold uppercase tracking-wider shadow-neon flex items-center gap-2 cursor-pointer"
                  >
                    <span>Apply For Position</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
