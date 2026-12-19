"use client";

import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import { ShieldCheck, AlertCircle, FileText, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function WarrantyPage() {
  const router = useRouter();

  const handleNavigate = useCallback(
    (id: string) => {
      if (id === 'about') {
        router.push('/about');
        return;
      }
      if (id === 'services') {
        router.push('/services');
        return;
      }
      if (id === 'gallery') {
        router.push('/gallery');
        return;
      }
      if (id === 'configurator') {
        router.push('/configurator');
        return;
      }
      if (id === 'contact') {
        router.push('/contact');
        return;
      }
      if (id === 'hero') {
        router.push('/');
        return;
      }
      router.push(`/#${id}`);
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
              <ShieldCheck className="w-4 h-4 text-acid" />
              <span className="font-tech text-xs tracking-[0.3em] text-acid uppercase font-semibold">
                Official Studio Policy
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-clinical tracking-tight uppercase">
              WARRANTY & <span className="text-gradient">SERVICE GUARANTEE</span>
            </h1>
            <p className="font-body text-base text-clinical/60 mt-3 max-w-2xl leading-relaxed">
              At Hydro Concept, our transformations are backed by transparent, legally sound warranty policies. Review coverage periods, maintenance obligations, and claim protocols below.
            </p>
          </div>

          {/* Warranty Tiers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-2xl bg-tech/20 border border-clinical/15 backdrop-blur-xl space-y-3">
              <span className="font-tech text-xs text-acid font-bold uppercase tracking-wider block">
                Up to 5 Years
              </span>
              <h2 className="font-display text-lg font-bold text-clinical uppercase">
                Ceramic Coating
              </h2>
              <p className="font-body text-xs text-clinical/60 leading-relaxed">
                Guarantees against chemical staining, clearcoat oxidation, loss of hydrophobicity, and environmental fading when maintained per studio guidelines.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-tech/20 border border-clinical/15 backdrop-blur-xl space-y-3">
              <span className="font-tech text-xs text-acid font-bold uppercase tracking-wider block">
                Up to 10 Years
              </span>
              <h2 className="font-display text-lg font-bold text-clinical uppercase">
                Paint Protection Film (PPF)
              </h2>
              <p className="font-body text-xs text-clinical/60 leading-relaxed">
                Guarantees against yellowing, cracking, bubbling, hazing, and delamination. Covers elastomeric heat-activated self-healing performance.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-tech/20 border border-clinical/15 backdrop-blur-xl space-y-3">
              <span className="font-tech text-xs text-acid font-bold uppercase tracking-wider block">
                2 Years Limited
              </span>
              <h2 className="font-display text-lg font-bold text-clinical uppercase">
                Hydro Dipping Finish
              </h2>
              <p className="font-body text-xs text-clinical/60 leading-relaxed">
                Covers adhesion integrity, UV clearcoat bonding, and thermal tolerance against flaking or peeling under normal automotive operating conditions.
              </p>
            </div>
          </div>

          {/* Policy Sections */}
          <div className="space-y-8 bg-void/60 border border-clinical/15 rounded-3xl p-6 sm:p-10 text-sm leading-relaxed text-clinical/70">
            <div>
              <h2 className="font-display text-xl font-bold text-clinical uppercase tracking-wider mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-acid" />
                <span>1. Maintenance & Owner Responsibilities</span>
              </h2>
              <p className="mb-2">
                To maintain active warranty coverage, the vehicle owner agrees to follow standard non-abrasive wash practices:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-clinical/60 text-xs">
                <li>Use only pH-neutral automotive shampoo and clean microfiber wash mitts (two-bucket wash method).</li>
                <li>Never run the vehicle through automated mechanical brush car washes, which cause micro-marring and physical abrasion not covered by any coating warranty.</li>
                <li>Remove harsh organic contaminants (bird droppings, tree sap, bug splatters) within 48 hours to avoid concentrated chemical etching.</li>
                <li>Attend the complimentary annual ceramic decontamination wash & top-up inspection at Hydro Concept.</li>
              </ul>
            </div>

            <div className="border-t border-clinical/10 pt-6">
              <h2 className="font-display text-xl font-bold text-clinical uppercase tracking-wider mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-acid" />
                <span>2. Exclusions & Limitations</span>
              </h2>
              <p className="mb-2">
                The warranty does not cover damage resulting from:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-clinical/60 text-xs">
                <li>Physical vehicle collisions, vandalism, stone impact exceeding the tensile strength of PPF, or deep mechanical gouges.</li>
                <li>Factory paint defects, pre-existing clearcoat failure, repaint adhesion failure from prior third-party body shops, or rust perforation from under the substrate.</li>
                <li>Use of harsh abrasive compounds, solvent thinners, battery acid, brake fluid spills, or unauthorized secondary coatings.</li>
                <li>Competitive motorsport events, track racing, off-road rollover, or extreme commercial use unless explicitly agreed in writing.</li>
              </ul>
            </div>

            <div className="border-t border-clinical/10 pt-6">
              <h2 className="font-display text-xl font-bold text-clinical uppercase tracking-wider mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-acid" />
                <span>3. Warranty Claim Process</span>
              </h2>
              <p className="text-xs text-clinical/60 mb-3">
                In the rare event of a suspected coating or film failure, submit photos and vehicle details to our studio team at <span className="text-acid font-tech">warranty@hydroconcept.com</span>. An in-person inspection will be scheduled within 5 business days. Valid warranty defects are re-prepped and re-coated at zero labor or product cost to the client.
              </p>
            </div>
          </div>

          {/* Help Box */}
          <div className="mt-12 p-6 rounded-2xl bg-tech/20 border border-clinical/15 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-acid shrink-0" />
              <div>
                <h4 className="font-display text-sm font-bold text-clinical uppercase">
                  Have questions about your vehicle's warranty status?
                </h4>
                <p className="font-body text-xs text-clinical/50">
                  Our service advisors are available for digital warranty lookup and maintenance scheduling.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="liquid-fill-btn px-5 py-2.5 rounded-xl bg-acid text-void font-display text-xs font-bold uppercase tracking-wider whitespace-nowrap shadow-neon"
            >
              Contact Service Team
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
