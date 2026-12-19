"use client";

import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import { Network, ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface SitemapSection {
  title: string;
  links: { name: string; href: string; desc: string }[];
}

const SITEMAP_SECTIONS: SitemapSection[] = [
  {
    title: 'Core Studio Experiences',
    links: [
      { name: 'Homepage & Reel Showcase', href: '/', desc: 'Primary landing hub, 3D cylindrical reel carousel, and studio manifesto.' },
      { name: '3D Configurator Studio', href: '/configurator', desc: 'Real-time WebGL hypercar visualizer with paint finishes, rim styles, and caliper colors.' },
      { name: 'Studio Services Overview', href: '/services', desc: 'Deep dive into hydro dipping, 9H ceramic coatings, PPF wraps, and custom paint.' },
      { name: 'Transformation Gallery & Reels', href: '/gallery', desc: 'Visual portfolio featuring vertical 9:16 reels, transformation stills, and project logs.' },
      { name: 'About The Studio', href: '/about', desc: 'Philosophy, founder story, cleanroom standards, and precision tooling.' },
    ],
  },
  {
    title: 'Specialized Service Anchors',
    links: [
      { name: 'Precision Hydro Dipping', href: '/services#hydro-dipping', desc: 'Immersion water transfer printing with 2K high-solid automotive clear sealing.' },
      { name: 'Graphene & 9H Ceramic Matrix', href: '/services#ceramic-coating', desc: '115° contact angle hydrophobic glass shield with 5-year warranty protection.' },
      { name: 'Self-Healing PPF Armor', href: '/services#ppf', desc: '8.5-mil aliphatic polyurethane stone chip and scratch defense.' },
      { name: 'Bespoke Custom Paint', href: '/services#custom-paint', desc: 'Liquid metallics, candy pearls, and factory OEM spectrophotometer color matching.' },
      { name: 'Concourse Detailing & Correction', href: '/services#detailing', desc: 'Rotary multi-stage defect elimination and interior steam sterilization.' },
      { name: 'Wheel & Caliper Refurbishment', href: '/services#alloy-caliper', desc: 'Electrostatic powder coating, diamond cutting, and 1200°F caliper ceramic.' },
    ],
  },
  {
    title: 'Support & Concierge',
    links: [
      { name: 'Contact & Booking Concierge', href: '/contact', desc: 'Direct studio intake form, instant WhatsApp link, phone, and hours.' },
      { name: 'Frequently Asked Questions (FAQs)', href: '/faqs', desc: 'Detailed answers on curing times, maintenance washes, and durability.' },
      { name: 'Studio Headquarters & Directions', href: '/location', desc: 'Cleanroom bay address, Google Maps routing, and client amenities.' },
      { name: 'Client Testimonials', href: '/testimonials', desc: 'Verified supercar owner reviews and long-term durability feedback.' },
      { name: 'Careers & Cleanroom Guild', href: '/careers', desc: 'Open installer and technician positions within our cleanroom facility.' },
      { name: 'The Hydro Journal & Blog', href: '/blog', desc: 'Technical automotive surface chemistry and detailing analysis.' },
    ],
  },
  {
    title: 'Governance & Warranties',
    links: [
      { name: 'Official Warranty Policy', href: '/warranty', desc: 'Coating and PPF terms, maintenance conditions, and claims procedure.' },
      { name: 'Privacy Policy', href: '/privacy', desc: 'Data protection, 3D configurator spec handling, and client photography rights.' },
      { name: 'Terms of Service', href: '/terms', desc: 'Intake vehicle condition reports, quotation validity, and liability limits.' },
    ],
  },
];

export default function SitemapPage() {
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
              <Network className="w-4 h-4 text-acid" />
              <span className="font-tech text-xs tracking-[0.3em] text-acid uppercase font-semibold">
                Complete Architecture Map
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-black text-clinical tracking-tight uppercase">
              STUDIO <span className="text-gradient">SITEMAP</span>
            </h1>
            <p className="font-body text-base text-clinical/60 mt-3 max-w-xl">
              An index of all digital endpoints, service specs, interactive studios, and legal governance across the Hydro Concept platform.
            </p>
          </div>

          {/* Sections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SITEMAP_SECTIONS.map((sec) => (
              <div
                key={sec.title}
                className="p-6 sm:p-8 rounded-3xl bg-tech/20 border border-clinical/15 backdrop-blur-xl space-y-4"
              >
                <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wider pb-3 border-b border-clinical/10">
                  {sec.title}
                </h2>

                <div className="space-y-3">
                  {sec.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="group p-3 rounded-xl bg-void/50 border border-clinical/10 hover:border-acid/50 transition-all flex items-start justify-between gap-3 block"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-acid/40 group-hover:bg-acid transition-colors" />
                          <span className="font-display text-xs font-bold text-clinical group-hover:text-acid transition-colors uppercase">
                            {link.name}
                          </span>
                        </div>
                        <p className="font-body text-xs text-clinical/50 mt-1 pl-3.5 leading-relaxed">
                          {link.desc}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-clinical/30 group-hover:text-acid group-hover:translate-x-1 transition-all shrink-0 mt-0.5" />
                    </Link>
                  ))}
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
