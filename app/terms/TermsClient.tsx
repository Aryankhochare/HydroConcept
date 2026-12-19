"use client";

import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import { FileText, ShieldAlert, CheckCircle, Scale } from 'lucide-react';

export default function TermsOfServicePage() {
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
              <Scale className="w-4 h-4 text-acid" />
              <span className="font-tech text-xs tracking-[0.3em] text-acid uppercase font-semibold">
                Studio Agreement
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-clinical tracking-tight uppercase">
              TERMS OF <span className="text-gradient">SERVICE</span>
            </h1>
            <p className="font-tech text-xs text-clinical/50 mt-2">
              Standard Client Terms & Studio Operating Conditions • Hydro Concept
            </p>
          </div>

          <div className="space-y-8 bg-void/60 border border-clinical/15 rounded-3xl p-6 sm:p-10 text-sm leading-relaxed text-clinical/70">
            <div>
              <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wider mb-2">
                1. Vehicle Intake & Condition Report
              </h2>
              <p className="text-xs text-clinical/60">
                Prior to commencing any chemical treatment, hydro dipping, or paint correction, our master technicians perform a 360° digital photographic inspection with digital ultrasonic paint depth meters. Any pre-existing rock chips, clearcoat thinness (&lt; 85 microns), scratch defects through the primer, or bodywork misalignments will be documented in writing on the Vehicle Intake Form signed by both parties.
              </p>
            </div>

            <div className="border-t border-clinical/10 pt-6">
              <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wider mb-2">
                2. Quotations, Booking Deposits & Payment
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-clinical/60">
                <li>Formal quotations are valid for 30 calendar days from the date of issue.</li>
                <li>Custom material allocations (specialty hydro films, pre-cut PPF kits, bespoke paint pigments) require an advance booking deposit of 30% to 50% to reserve cleanroom bay time.</li>
                <li>Balance is payable upon final studio inspection and sign-off prior to vehicle release.</li>
              </ul>
            </div>

            <div className="border-t border-clinical/10 pt-6">
              <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wider mb-2">
                3. Substrate Integrity & Technical Disclaimers
              </h2>
              <p className="text-xs text-clinical/60">
                While Hydro Concept exercises the highest standard of craftsmanship using world-class equipment:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-clinical/60 mt-2">
                <li>We do not take responsibility for pre-existing non-OEM repainted panels that blister due to poor prior body shop bond quality or lack of clearcoat adhesion.</li>
                <li>Paint correction removes micro-scratches within safe factory clear coat tolerances. Scratches that have penetrated entirely into the primer or bare metal cannot be safely polished out without risking clearcoat strike-through, and will be identified to the owner for touch-up or respray options.</li>
              </ul>
            </div>

            <div className="border-t border-clinical/10 pt-6">
              <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wider mb-2">
                4. Vehicle Pickup & Storage
              </h2>
              <p className="text-xs text-clinical/60">
                Vehicles must be collected within 48 hours of notification of job completion. Vehicles remaining in our secure, camera-monitored facility beyond 48 hours without prior arrangement may be subject to a nominal secure storage charge of $40 per calendar day.
              </p>
            </div>

            <div className="border-t border-clinical/10 pt-6">
              <h2 className="font-display text-lg font-bold text-clinical uppercase tracking-wider mb-2">
                5. Limitation of Liability & Governing Law
              </h2>
              <p className="text-xs text-clinical/60">
                Hydro Concept maintains comprehensive commercial garage-keeper and studio liability insurance covering vehicles while on premises. Our maximum liability for any certified workmanship claim shall not exceed the total amount invoiced and paid for the specific service rendered. These terms are governed under prevailing commercial contract laws.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
