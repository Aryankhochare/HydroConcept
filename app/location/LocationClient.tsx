"use client";

import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import { useSiteSettings } from '@/components/SanitySiteProvider';
import { MapPin, Navigation as NavIcon, Clock, Phone, ShieldCheck, Car, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function LocationPage() {
  const router = useRouter();
  const { settings } = useSiteSettings();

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
        <div className="w-full px-6 md:px-12">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-acid" />
              <span className="font-tech text-xs tracking-[0.3em] text-acid uppercase font-semibold">
                Studio Facility & Directions
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-black text-clinical tracking-tight uppercase">
              STUDIO <span className="text-gradient">LOCATION</span>
            </h1>
            <p className="font-body text-base text-clinical/60 mt-3 max-w-xl">
              Engineered from the ground up as a dedicated automotive cleanroom. Equipped with sealed negative-pressure wash bays, multi-spectrum inspection tunnels, and climate-controlled curing rooms.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            {/* Facility Specs Card */}
            <div className="lg:col-span-7 bg-tech/20 border border-clinical/15 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl space-y-6">
              <div>
                <span className="font-tech text-xs text-acid uppercase tracking-wider block mb-1">
                  Primary Address
                </span>
                <h2 className="font-display text-2xl font-bold text-clinical uppercase">
                  Hydro Concept Performance Studio
                </h2>
                <p className="font-body text-sm text-clinical/70 mt-1 leading-relaxed">
                  Kalyan Shil Road, Katai Naka Rd, beside Vijay Sagar Hotel<br />
                  Dombivli, Maharashtra 421204, India
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-clinical/10">
                <div className="p-4 rounded-xl bg-void/60 border border-clinical/10">
                  <span className="font-tech text-[10px] uppercase tracking-wider text-clinical/40 block mb-1">
                    Operating Hours
                  </span>
                  <p className="font-display text-xs sm:text-sm font-bold text-clinical">
                    Mon – Sat: 9:00 AM – 7:30 PM
                  </p>
                  <span className="font-tech text-[10px] text-acid mt-1 block">
                    Sunday: Private Client Appointments
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-void/60 border border-clinical/10">
                  <span className="font-tech text-[10px] uppercase tracking-wider text-clinical/40 block mb-1">
                    Direct Contact
                  </span>
                  <p className="font-display text-xs sm:text-sm font-bold text-clinical">
                    +91 99878 78093
                  </p>
                  <span className="font-tech text-[10px] text-clinical/50 mt-1 block">
                    hydroconceptindia@gmail.com
                  </span>
                </div>
              </div>

              {/* Cleanroom Amenities */}
              <div className="pt-4 border-t border-clinical/10">
                <h3 className="font-display text-xs font-bold text-clinical uppercase tracking-wider mb-3">
                  Facility Architecture &amp; Client Amenities
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-body text-clinical/70">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-acid" />
                    <span>HEPA Air Filtration & Dust Isolation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-acid" />
                    <span>5000K Multi-Spectrum Inspection Lighting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-acid" />
                    <span>Private VIP Client Lounge & High-Speed WiFi</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-acid" />
                    <span>24/7 Monitored Secure Supercar Bays</span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Hydro+Concept+Studio+Kalyan+Shil+Road+Katai+Naka+Dombivli+Maharashtra+421204"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-fill-btn px-6 py-3 rounded-xl bg-acid text-void font-display text-xs font-bold tracking-[0.15em] uppercase hover:bg-acid/90 transition-all shadow-neon flex items-center gap-2"
                >
                  <NavIcon className="w-4 h-4" />
                  <span>Open In Google Maps</span>
                </a>
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-xl border border-clinical/20 bg-void/60 text-clinical font-tech text-xs tracking-wider uppercase hover:border-acid hover:text-acid transition-colors"
                >
                  Schedule Studio Drop-Off
                </Link>
              </div>
            </div>

            {/* Visual Studio Representation */}
            <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-clinical/20 shadow-2xl min-h-[340px] sm:min-h-[380px] bg-void flex flex-col justify-between p-6">
              {settings?.studioFacilityUrl ? (
                <img
                  src={settings.studioFacilityUrl}
                  alt="Hydro Concept Cleanroom Facility"
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
              ) : (
                <div className="absolute inset-0">
                  <iframe
                    src="https://maps.google.com/maps?q=Hydro%20Concept%20Studio%20Kalyan%20Shil%20Road%20Katai%20Naka%20Dombivli%20Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    title="Hydro Concept Studio Location Map"
                    className="opacity-75 grayscale invert contrast-[1.15]"
                  />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-void/30 pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-void/80 backdrop-blur-md border border-acid/40 text-acid font-tech text-[10px] tracking-wider uppercase">
                  Verified Cleanroom Bay
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-acid animate-pulse shadow-neon-sm" />
              </div>

              <div className="relative z-10 p-4 rounded-2xl bg-void/90 backdrop-blur-md border border-clinical/15 space-y-1">
                <span className="font-tech text-[10px] text-acid uppercase tracking-wider font-semibold">
                  Client Vehicle Drop-Off Protocol
                </span>
                <p className="font-body text-xs text-clinical/70 leading-relaxed">
                  Covered flatbed transport available upon request for low-clearance supercars and exotic track vehicles.
                </p>
              </div>
            </div>
          </div>

          {/* Local SEO & Cleanroom Intake Details */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
            <div className="p-6 sm:p-8 rounded-3xl bg-tech/15 border border-clinical/15 space-y-4 geo-answer-block">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-clinical uppercase">
                Which Cities Does HYDRO CONCEPT Dombivli Serve?
              </h2>
              <p className="font-body text-sm text-clinical/75 leading-relaxed">
                Positioned along Kalyan Shil Road at Katai Naka Rd beside Vijay Sagar Hotel in Dombivli (Maharashtra 421204), HYDRO CONCEPT offers fast arterial access for vehicle owners across Dombivli, Kalyan, Thane, Navi Mumbai, Vashi, Kharghar, and Greater Mumbai. Rather than operating in open roadside bays exposed to humidity and dust, our purpose-built cleanroom isolates every vehicle inside positive-pressure wash, correction, PPF, and downdraft paint bays.
              </p>
              <p className="font-body text-sm text-clinical/65 leading-relaxed">
                For exotic sports cars, track motorcycles, and collector vehicles across the Mumbai Metropolitan Region, private enclosed flatbed pickup and delivery can be arranged directly through our WhatsApp studio concierge at +91 99878 78093.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-tech/15 border border-clinical/15 space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-clinical uppercase">
                What Happens During Vehicle Intake at Our Cleanroom?
              </h2>
              <p className="font-body text-sm text-clinical/75 leading-relaxed">
                Every studio appointment begins with a documented 360-degree visual inspection under calibrated 5000K multi-spectrum lighting and ultrasonic clearcoat depth measurements across all body panels. This pre-service scan identifies factory paint tolerances, prior panel repaints, and stone impact zones before any rotary compounding, ceramic bonding, or PPF plotting starts.
              </p>
              <ul className="space-y-2 text-xs font-body text-clinical/70">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-acid mt-1.5 shrink-0" />
                  <span>Step 1: Digital ultrasonic paint depth scan and intake condition sign-off.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-acid mt-1.5 shrink-0" />
                  <span>Step 2: Chemical iron decontamination, pH-neutral foam wash, and isolated drying.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-acid mt-1.5 shrink-0" />
                  <span>Step 3: Cleanroom execution (hydro dipping, PPF wrapping, or 9H ceramic IR curing) and final quality handoff.</span>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
