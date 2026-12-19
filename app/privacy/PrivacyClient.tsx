"use client";

import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import { Shield, Lock, Eye, FileCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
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
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-4 h-4 text-acid" />
              <span className="font-tech text-xs tracking-[0.3em] text-acid uppercase font-semibold">
                Privacy & Data Governance
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-clinical tracking-tight uppercase">
              PRIVACY <span className="text-gradient">POLICY</span>
            </h1>
            <p className="font-tech text-xs text-clinical/50 mt-2">
              Last Updated: November 2026 • Hydro Concept Automotive Studio
            </p>
          </div>

          <div className="space-y-8 bg-void/60 border border-clinical/15 rounded-3xl p-6 sm:p-10 text-sm leading-relaxed text-clinical/70">
            <div>
              <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wider mb-2">
                1. Overview & Commitment
              </h2>
              <p className="text-xs text-clinical/60">
                Hydro Concept ("we", "us", "our") respects the privacy of our automotive clients and website visitors. This Privacy Policy outlines what information we collect when you visit our website, design custom vehicles in our 3D Studio, schedule service sessions, or contact our team, and how that information is safeguarded.
              </p>
            </div>

            <div className="border-t border-clinical/10 pt-6">
              <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wider mb-2">
                2. Information We Collect
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-clinical/60">
                <li><strong className="text-clinical/90">Contact & Booking Information:</strong> Full name, phone number, email address, preferred studio appointment date, and city.</li>
                <li><strong className="text-clinical/90">Vehicle Data:</strong> Make, model, year, VIN (for warranty registration), current paint finish, and customized 3D specifications generated in our studio configurator.</li>
                <li><strong className="text-clinical/90">Browsing & Device Diagnostics:</strong> Anonymized telemetry such as IP address, browser type, device specifications, and interaction with 3D WebGL assets to optimize frame rates.</li>
              </ul>
            </div>

            <div className="border-t border-clinical/10 pt-6">
              <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wider mb-2">
                3. How We Use Your Information
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-clinical/60">
                <li>To generate accurate material estimates, booking confirmations, and vehicle transformation quotes.</li>
                <li>To register manufacturer and studio warranties for ceramic coatings and paint protection films.</li>
                <li>To communicate project status, progress photos, and pickup notifications during multi-day studio jobs.</li>
                <li>We do <strong className="text-acid">NOT</strong> sell, trade, or rent client personal data or vehicle ownership records to third-party brokers or advertisers.</li>
              </ul>
            </div>

            <div className="border-t border-clinical/10 pt-6">
              <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wider mb-2">
                4. Data Security & Storage
              </h2>
              <p className="text-xs text-clinical/60">
                All digital communications use SSL/TLS 256-bit encryption. Booking specifications and vehicle photographs taken during condition intake checks are stored on secure access-controlled servers. You may request deletion or export of your personal contact records at any time by emailing <span className="text-acid font-tech">privacy@hydroconcept.com</span>.
              </p>
            </div>

            <div className="border-t border-clinical/10 pt-6">
              <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wider mb-2">
                5. Media & Vehicle Photography Rights
              </h2>
              <p className="text-xs text-clinical/60">
                We take pride in photographing and filming our studio transformations for our gallery and reels. License plates and personal identifiers are digitally blurred or masked prior to public broadcast unless explicit written authorization is granted by the owner. Clients may opt out of social media or portfolio publication upon vehicle check-in.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
