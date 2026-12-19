"use client";

import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import { Star, Quote, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface ReviewItem {
  id: string;
  name: string;
  vehicle: string;
  service: string;
  rating: number;
  review: string;
  date: string;
  location: string;
}

const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'r-1',
    name: 'Kabir Singhania',
    vehicle: 'Porsche 911 GT3 RS (992)',
    service: 'Full Body Self-Healing Stealth PPF + Graphene Ceramic',
    rating: 5,
    review: 'The precision on wrapped edges is unmatched. Even around the rear wing stanchions and aggressive front aero splitters, zero seams or relief cuts are visible. The hydrophobic slickness after 6 months of weekend canyon runs is still as sharp as day one.',
    date: 'October 2026',
    location: 'Delhi NCR',
  },
  {
    id: 'r-2',
    name: 'Vikramaditya Mehta',
    vehicle: 'Lamborghini Aventador SV',
    service: 'Forged Carbon Hydro Dipping + 9H Ceramic Matrix',
    rating: 5,
    review: 'Had the rear engine louvers and mirror housings hydro-dipped in forged carbon. The 3D optical depth beneath their 2K clearcoat rivals factory OEM pre-preg autoclave carbon fiber. Truly a jeweler-grade level of automotive craftsmanship.',
    date: 'September 2026',
    location: 'Mumbai',
  },
  {
    id: 'r-3',
    name: 'Rohan Mehra',
    vehicle: 'Toyota Fortuner Sigma 4',
    service: 'Stealth Matte PPF Conversion & Caliper Refinish',
    rating: 5,
    review: 'Converted my daily Fortuner from standard gloss to an imposing satin stealth finish. Highway rock chips literally vanish in the afternoon sun thanks to the self-healing film. The acid green brake calipers add the exact pop of contrast I envisioned.',
    date: 'August 2026',
    location: 'Bengaluru',
  },
  {
    id: 'r-4',
    name: 'Dr. Arjun Desai',
    vehicle: 'Mercedes-AMG E63s',
    service: '3-Stage Paint Correction & Interior Steam Sterilization',
    rating: 5,
    review: 'Bought the car pre-owned with heavy dealer wash swirl marks all over the obsidian black paint. Hydro Concept measured paint depth panel by panel and eliminated 95% of defects without burning the clearcoat. Worth every single rupee.',
    date: 'November 2026',
    location: 'Hyderabad',
  },
];

export default function TestimonialsPage() {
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
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-acid animate-pulse shadow-neon-sm" />
              <span className="font-tech text-xs tracking-[0.3em] text-acid uppercase font-semibold">
                Client Testimonials & Feedback
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-black text-clinical tracking-tight uppercase">
              OWNER <span className="text-gradient">EXPERIENCES</span>
            </h1>
            <p className="font-body text-base text-clinical/60 mt-3 max-w-xl">
              Authentic feedback from supercar collectors, trackday drivers, and performance vehicle owners who trust our studio cleanroom.
            </p>
          </div>

          {/* Rating Summary Bar */}
          <div className="p-6 rounded-2xl bg-tech/20 border border-clinical/15 backdrop-blur-xl mb-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="font-display text-4xl font-black text-acid">5.0</div>
              <div>
                <div className="flex items-center gap-1 text-acid">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-tech text-xs text-clinical/50 mt-1 block uppercase">
                  Based on 180+ Studio Builds & Restorations
                </span>
              </div>
            </div>

            <Link
              href="/configurator"
              className="liquid-fill-btn px-6 py-2.5 rounded-xl bg-acid text-void font-display text-xs font-bold tracking-wider uppercase shadow-neon flex items-center gap-2 cursor-pointer"
            >
              <span>Build Your Specification</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVIEWS_DATA.map((review) => (
              <div
                key={review.id}
                className="p-6 sm:p-8 rounded-3xl bg-void/70 border border-clinical/15 backdrop-blur-xl shadow-xl flex flex-col justify-between space-y-4 hover:border-acid/40 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-acid">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="font-tech text-[10px] text-clinical/40 uppercase">
                      {review.date}
                    </span>
                  </div>

                  <p className="font-body text-sm text-clinical/80 leading-relaxed italic">
                    "{review.review}"
                  </p>
                </div>

                <div className="pt-4 border-t border-clinical/10 flex items-center justify-between">
                  <div>
                    <h4 className="font-display text-sm font-bold text-clinical uppercase">
                      {review.name}
                    </h4>
                    <span className="font-tech text-xs text-acid font-semibold block">
                      {review.vehicle}
                    </span>
                    <span className="font-tech text-[10px] text-clinical/40 uppercase mt-0.5 block">
                      {review.service} • {review.location}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-acid font-tech text-[10px] px-2 py-1 rounded-full bg-acid/10 border border-acid/20">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified</span>
                  </div>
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
