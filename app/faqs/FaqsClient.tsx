"use client";

import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import { HelpCircle, ChevronDown, Sparkles, Shield, Wrench, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface FAQItem {
  q: string;
  a: string;
  category: 'ceramic' | 'hydro' | 'ppf' | 'general';
}

const FAQ_DATA: FAQItem[] = [
  {
    category: 'hydro',
    q: 'What exactly is Hydro Dipping, and how durable is it on automotive parts?',
    a: 'Hydro Dipping (also known as Water Transfer Printing or Immersion Printing) transfers high-definition graphics (such as forged carbon fiber, marble, or chameleon weaves) onto 3D objects using water surface tension. Because the printed ink layer is sealed beneath multiple coats of 2K automotive-grade clearcoat and baked in our heated booths, the finished part possesses identical UV, scratch, and chemical resistance to factory OEM vehicle paint. It will not fade, crack, or peel under normal conditions.',
  },
  {
    category: 'hydro',
    q: 'Can hydro-dipped parts withstand extreme engine bay or brake heat?',
    a: 'Yes. For engine covers, intake manifolds, and radiator shrouds, we use specialized high-temperature adhesion promoters and heat-tolerant polyurethane topcoats rated up to 300°F (150°C). For brake calipers, we use dedicated thermal ceramic enamels rated up to 1200°F.',
  },
  {
    category: 'ceramic',
    q: 'What is the main difference between Ceramic Coating and Paint Protection Film (PPF)?',
    a: 'PPF is a physical, 8.5-mil thick polyurethane barrier designed to absorb high-velocity stone impacts, highway rock chips, and light scrapes with heat-activated self-healing. Ceramic coating is a liquid nano-silica (SiO2/graphene) polymer that bonds covalently to your clearcoat at a microscopic level, creating an ultra-hydrophobic, glass-like surface that prevents chemical stains, oxidation, and bird dropping damage while providing extreme gloss. For the ultimate defense, we recommend PPF on high-impact zones (bumper, hood, mirrors) followed by ceramic coating over the entire vehicle.',
  },
  {
    category: 'ceramic',
    q: 'How long does a Ceramic Coating take to cure, and how should I wash my car afterward?',
    a: 'After infrared baking in our studio, the coating is 90% cured upon delivery. However, full chemical cross-linking takes approximately 7 days. During this initial 7-day period, avoid high-pressure water jets and aggressive detergents. Once fully cured, washing is effortless using a pH-neutral shampoo and the two-bucket microfiber method. Never use automatic brush car washes, which scratch the surface.',
  },
  {
    category: 'ppf',
    q: 'Does Paint Protection Film self-heal by itself?',
    a: 'Yes. Our premium aliphatic polyurethane films feature an elastomeric top layer. When exposed to heat (either warm sunlight, hot water, or an engine hood at operating temperature), minor swirls and wash scratches naturally re-align and disappear within minutes, restoring a mirror-smooth reflection.',
  },
  {
    category: 'general',
    q: 'How long does a complete studio transformation job take?',
    a: 'Studio turnaround varies by scope: Paint Correction & Ceramic Coating takes 2 to 3 days; Full Front PPF takes 2 days; Full Body Stealth PPF Wrap takes 4 to 5 days; Custom Hydro Dipping of components typically takes 3 to 4 business days including surface leveling, basecoat, dipping, and multi-stage 2K clearcoat curing.',
  },
  {
    category: 'general',
    q: 'Why does Hydro Concept operate out of a dedicated cleanroom facility rather than mobile detailing?',
    a: 'True ceramic bonding, flawless hydro dipping, and bubble-free PPF installations require strict humidity control, positive-pressure air filtration, and dust-free environments. Environmental dust, wind, and direct sunlight outside severely compromise coating longevity and create paint imperfections.',
  },
  {
    category: 'general',
    q: 'Where is Hydro Concept Studio located and which cities do you serve?',
    a: 'HYDRO CONCEPT Studio is located on Kalyan Shil Road, Katai Naka Rd, beside Vijay Sagar Hotel in Dombivli, Maharashtra 421204. Clients routinely visit us from Dombivli, Kalyan, Thane, Navi Mumbai, and Greater Mumbai, and we also coordinate enclosed flatbed transport for low-clearance supercars and track vehicles.',
  },
  {
    category: 'ppf',
    q: 'Can Paint Protection Film (PPF) be safely removed later without damaging OEM factory paint?',
    a: 'Yes. Our aliphatic polyurethane films use optically clear, pressure-sensitive acrylic adhesives engineered to bond securely without etching factory clearcoats. When professionally heated and steamed at low peel angles inside our studio, PPF lifts cleanly even years later, preserving untouched original OEM paint underneath.',
  },
  {
    category: 'ceramic',
    q: 'What is covered under the Hydro Concept warranty for PPF, ceramic coating, and hydro dipping?',
    a: 'Our studio backs self-healing Paint Protection Film for up to 10 years against yellowing, bubbling, cracking, and delamination; 9H and graphene ceramic coatings for up to 5 years against loss of hydrophobicity and UV oxidation; and custom hydro dipping finishes for 2 years limited against adhesion or clearcoat peeling under normal driving conditions.',
  },
];

export default function FAQPage() {
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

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

  const filteredFaqs = selectedFilter === 'all'
    ? FAQ_DATA
    : FAQ_DATA.filter((item) => item.category === selectedFilter);

  return (
    <div className="min-h-screen bg-void text-clinical flex flex-col">
      <Navigation onNavigate={handleNavigate} />

      <main className="flex-1 w-full pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="mb-10 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-acid/10 border border-acid/20 text-acid font-tech text-xs tracking-wider uppercase mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Everything You Need To Know</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-black text-clinical tracking-tight uppercase">
              FREQUENTLY ASKED <span className="text-gradient">QUESTIONS</span>
            </h1>
            <p className="font-body text-base text-clinical/60 mt-3 max-w-xl">
              Transparent answers regarding our chemical formulations, curing times, warranty requirements, and automotive transformation processes.
            </p>
          </div>

          {/* GEO Direct-Answer Summary Block */}
          <section className="mb-10 p-6 rounded-2xl bg-tech/15 border border-clinical/15 space-y-3 geo-answer-block">
            <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wide">
              Quick Guide: Choosing Hydro Dipping, 9H Ceramic Coating, or Self-Healing PPF
            </h2>
            <p className="font-body text-xs sm:text-sm text-clinical/75 leading-relaxed">
              Choose 8.5-mil self-healing Paint Protection Film (PPF) to stop highway stone chips, gravel rash, and light scratches on high-impact panels or full bodies. Choose a 9H graphene ceramic coating when you want extreme 115-degree water beading, deep mirror gloss, and resistance against bird droppings, tree sap, and UV oxidation. For engine covers, mirror caps, helmets, alloys, and interior trims, precision hydro dipping transfers carbon fiber or bespoke graphics sealed beneath baked 2K automotive urethane clearcoat. Many supercar and daily-driver owners combine front or full-body PPF with a ceramic topcoat for maximum impact and chemical defense.
            </p>
          </section>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 custom-scrollbar">
            {[
              { id: 'all', label: 'All Questions' },
              { id: 'ceramic', label: 'Ceramic Coatings' },
              { id: 'hydro', label: 'Hydro Dipping' },
              { id: 'ppf', label: 'PPF Wraps' },
              { id: 'general', label: 'Studio & Turnaround' },
            ].map((f) => {
              const active = selectedFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => {
                    setSelectedFilter(f.id);
                    setOpenIndex(null);
                  }}
                  className={`px-4 py-2 rounded-xl border text-xs font-tech tracking-wider uppercase transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-acid bg-acid/15 text-acid shadow-neon-sm font-semibold'
                      : 'border-clinical/15 bg-tech/30 text-clinical/60 hover:text-clinical hover:border-clinical/30'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-acid/60 bg-tech/30 shadow-neon-sm'
                      : 'border-clinical/15 bg-tech/15 hover:border-clinical/30'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-clinical tracking-wide">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-acid shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div
                    className={`px-5 pb-5 pt-1 text-sm font-body text-clinical/70 leading-relaxed border-t border-clinical/10 ${
                      isOpen ? 'block' : 'hidden'
                    }`}
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Comparison Table for AEO/GEO */}
          <section className="mt-12 p-6 sm:p-8 rounded-3xl bg-tech/15 border border-clinical/15 overflow-x-auto">
            <h2 className="font-display text-xl font-bold text-clinical uppercase tracking-wider mb-4">
              Protection &amp; Curing Specifications At a Glance
            </h2>
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-body">
              <thead>
                <tr className="border-b border-clinical/15 text-acid font-tech uppercase tracking-wider text-[11px]">
                  <th className="py-2.5 pr-4">Question Area</th>
                  <th className="py-2.5 pr-4">Typical Studio Time</th>
                  <th className="py-2.5 pr-4">Key Performance Spec</th>
                  <th className="py-2.5">Warranty Coverage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-clinical/10 text-clinical/75">
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-clinical">Hydro Dipping</td>
                  <td className="py-2.5 pr-4">3 – 4 Business Days</td>
                  <td className="py-2.5 pr-4">Up to 300°F (2K Clearcoat)</td>
                  <td className="py-2.5">2 Years Limited</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-clinical">9H Ceramic Coating</td>
                  <td className="py-2.5 pr-4">2 – 3 Days (7-day full cure)</td>
                  <td className="py-2.5 pr-4">115° Hydrophobic Contact Angle</td>
                  <td className="py-2.5">Up to 5 Years</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-clinical">Self-Healing PPF</td>
                  <td className="py-2.5 pr-4">2 – 5 Days</td>
                  <td className="py-2.5 pr-4">8.5 Mil (215 Microns), 32 MPa</td>
                  <td className="py-2.5">Up to 10 Years</td>
                </tr>
              </tbody>
            </table>
          </section>

          {/* Consultation CTA Banner */}
          <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-tech/20 border border-clinical/15 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-lg font-bold text-clinical uppercase">
                Still have a specific question about your build?
              </h2>
              <p className="font-body text-xs text-clinical/60 mt-1 max-w-md">
                Talk directly with our lead coating chemist and master technicians. We will review your vehicle's paint condition and tailor the right solution.
              </p>
            </div>
            <Link
              href="/contact"
              className="liquid-fill-btn px-6 py-3 rounded-xl bg-acid text-void font-display text-xs font-bold uppercase tracking-wider whitespace-nowrap shadow-neon flex items-center gap-2 cursor-pointer"
            >
              <span>Speak With A Specialist</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
