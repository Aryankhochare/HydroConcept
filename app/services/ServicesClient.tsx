"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import {
  Sparkles,
  Shield,
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
} from 'lucide-react';
import Link from 'next/link';
import { getServices, ServiceItemData } from '@/sanity/lib/fetchers';
import { FALLBACK_SERVICES } from '@/lib/studio-fallbacks';

const INITIAL_SERVICES = FALLBACK_SERVICES.filter((s) => s.showOnServicesPage !== false);

export default function ServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState<ServiceItemData[]>(INITIAL_SERVICES);
  const [selectedService, setSelectedService] = useState<string>(
    INITIAL_SERVICES[0]?.slug || INITIAL_SERVICES[0]?._id || ''
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const data = await getServices();
      if (!cancelled) {
        const filtered = data.filter((s) => s.showOnServicesPage !== false);
        const list = filtered.length > 0 ? filtered : data;
        setServices(list);
        if (list.length > 0) {
          setSelectedService(list[0].slug || list[0]._id);
        }
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      if (id === 'services') return;
      if (id === 'about') {
        router.push('/about');
        return;
      }
      if (id === 'configurator') {
        router.push('/configurator');
        return;
      }
      if (id === 'gallery' || id === 'transformations') {
        router.push('/gallery');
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

  const activeData =
    services.find((s) => (s.slug || s._id) === selectedService) || services[0];

  return (
    <div className="min-h-screen bg-void text-clinical flex flex-col">
      <Navigation onNavigate={handleNavigate} />

      <main className="flex-1 w-full pt-28 pb-20">
        {/* Services Page Hero */}
        <div className="w-full px-6 md:px-12 mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-acid animate-pulse shadow-neon-sm" />
            <span className="font-tech text-xs tracking-[0.3em] text-acid uppercase font-semibold">
              Hydro Concept Automotive Architecture
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black text-clinical tracking-tight uppercase max-w-4xl">
            PRECISION <span className="text-gradient">STUDIO SERVICES</span>
          </h1>
          <p className="font-body text-base md:text-lg text-clinical/60 mt-4 max-w-2xl leading-relaxed">
            Engineered surface transformations calibrated for hypercars, sports sedans, and luxury SUVs. Validated chemistry, certified technicians, and cleanroom installations.
          </p>
        </div>

        {loading ? (
          <div className="w-full px-6 md:px-12">
            <div className="h-[420px] rounded-3xl border border-clinical/10 bg-tech/15 animate-pulse" />
          </div>
        ) : !activeData ? (
          <div className="w-full px-6 md:px-12">
            <div className="p-12 rounded-3xl border border-clinical/15 bg-tech/15 text-center">
              <p className="font-tech text-xs uppercase tracking-[0.2em] text-clinical/50">
                No services found in Sanity Studio yet. Open /studio or run sanity:seed to populate services.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Interactive Services Tab Bar */}
            <div className="w-full px-6 md:px-12 mb-12">
              <div className="flex flex-wrap items-center gap-2.5">
                {services.map((service) => {
                  const key = service.slug || service._id;
                  const isSelected = selectedService === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedService(key)}
                      className={`px-5 py-3 rounded-2xl border text-left sm:whitespace-nowrap transition-all duration-300 cursor-pointer flex items-center gap-3 ${
                        isSelected
                          ? 'border-acid bg-acid/15 text-acid shadow-neon-sm'
                          : 'border-clinical/15 bg-tech/30 text-clinical/70 hover:border-acid/40 hover:text-clinical'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full transition-all ${
                          isSelected ? 'bg-acid shadow-neon-sm animate-pulse' : 'bg-clinical/20'
                        }`}
                      />
                      <div>
                        <span className="font-display text-xs font-bold tracking-wider uppercase block">
                          {service.name}
                        </span>
                        {service.category && (
                          <span className="font-tech text-[9px] uppercase tracking-wider text-clinical/40 block">
                            {service.category}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Service Showcase Card */}
            <div className="w-full px-6 md:px-12">
              <div className="bg-tech/20 border border-clinical/15 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl p-6 sm:p-10">
                {/* Header / Hero Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
                  <div className="lg:col-span-7 space-y-4">
                    {activeData.category && (
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-acid/10 border border-acid/20 text-acid font-tech text-xs tracking-wider uppercase">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{activeData.category}</span>
                      </div>
                    )}
                    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-clinical tracking-tight uppercase">
                      {activeData.name}
                    </h2>
                    {activeData.tagline && (
                      <p className="font-body text-base text-clinical/70 leading-relaxed max-w-xl">
                        {activeData.tagline}
                      </p>
                    )}

                    {/* Technical Specs Pill Grid */}
                    {activeData.specs && activeData.specs.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-clinical/10">
                        {activeData.specs.map((spec) => (
                          <div key={spec.label} className="p-3 rounded-xl bg-void/60 border border-clinical/10">
                            <span className="font-tech text-[10px] uppercase tracking-wider text-clinical/40 block mb-1">
                              {spec.label}
                            </span>
                            <span className="font-display text-xs sm:text-sm font-bold text-acid block">
                              {spec.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* CTAs */}
                    <div className="pt-4 flex flex-wrap items-center gap-4">
                      <Link
                        href="/configurator"
                        className="liquid-fill-btn px-6 py-3 rounded-xl bg-acid text-void font-display text-xs font-bold tracking-[0.15em] uppercase hover:bg-acid/90 transition-all shadow-neon flex items-center gap-2 cursor-pointer"
                      >
                        <span>Configure In 3D Studio</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/contact"
                        className="px-6 py-3 rounded-xl border border-clinical/20 bg-void/60 text-clinical font-tech text-xs tracking-wider uppercase hover:border-acid hover:text-acid transition-colors cursor-pointer"
                      >
                        Inquire For Your Vehicle
                      </Link>
                    </div>
                  </div>

                  {/* Service Visual Preview */}
                  <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-clinical/20 shadow-2xl bg-void">
                    {activeData.showcaseVideoUrl ? (
                      <video
                        src={activeData.showcaseVideoUrl}
                        poster={activeData.heroImageUrl}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover object-center"
                      />
                    ) : activeData.heroImageUrl ? (
                      <img
                        src={activeData.heroImageUrl}
                        alt={activeData.name}
                        className="w-full h-full object-cover object-center"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-xs font-tech text-clinical/70">
                      <span className="uppercase text-acid">Verified Studio Spec</span>
                      <span>Hydro Concept Cleanroom</span>
                    </div>
                  </div>
                </div>

                {/* Features & 4-Step Process Grid */}
                {(activeData.features?.length || activeData.process?.length) ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-10 border-t border-clinical/10">
                    {activeData.features && activeData.features.length > 0 && (
                      <div>
                        <h3 className="font-display text-lg font-bold text-clinical tracking-wider uppercase mb-4 flex items-center gap-2">
                          <Shield className="w-4 h-4 text-acid" />
                          <span>Engineering Highlights</span>
                        </h3>
                        <ul className="space-y-3">
                          {activeData.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle2 className="w-4 h-4 text-acid shrink-0 mt-0.5" />
                              <span className="font-body text-sm text-clinical/70 leading-relaxed">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>

                        {activeData.recommendedVehicles && (
                          <div className="mt-6 p-4 rounded-xl bg-void/60 border border-clinical/10">
                            <span className="font-tech text-[10px] tracking-wider uppercase text-acid block mb-1">
                              Ideal Applications:
                            </span>
                            <p className="font-body text-xs text-clinical/60">
                              {activeData.recommendedVehicles}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {activeData.process && activeData.process.length > 0 && (
                      <div>
                        <h3 className="font-display text-lg font-bold text-clinical tracking-wider uppercase mb-4 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-acid" />
                          <span>Execution Protocol</span>
                        </h3>
                        <div className="space-y-3">
                          {activeData.process.map((p) => (
                            <div key={p.step} className="p-3.5 rounded-xl bg-void/60 border border-clinical/10 flex items-start gap-3.5">
                              <span className="font-display text-sm font-bold text-acid shrink-0 px-2 py-1 rounded bg-acid/10 border border-acid/20">
                                {p.step}
                              </span>
                              <div>
                                <h4 className="font-display text-xs font-bold text-clinical uppercase tracking-wide">
                                  {p.title}
                                </h4>
                                <p className="font-body text-xs text-clinical/60 mt-0.5 leading-relaxed">
                                  {p.desc}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          </>
        )}

        {/* Complete Studio Service Directory & Protection Comparison (SSR / GEO Indexable) */}
        <section className="w-full px-6 md:px-12 mt-16 space-y-12">
          <div className="p-6 sm:p-8 rounded-3xl bg-tech/15 border border-clinical/15 space-y-4 geo-answer-block">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-clinical uppercase tracking-tight">
              What Automotive Protection &amp; Styling Services Does HYDRO CONCEPT Provide?
            </h2>
            <p className="font-body text-sm sm:text-base text-clinical/75 leading-relaxed">
              HYDRO CONCEPT operates a climate-controlled automotive cleanroom studio in Dombivli, Maharashtra, serving performance car, SUV, and superbike owners across Mumbai, Thane, Kalyan, and Navi Mumbai. Our facility integrates six specialized surface disciplines: precision water transfer hydro dipping sealed with 2K automotive urethane, 9H graphene and nano-ceramic coatings rated at a 115-degree water contact angle, 8.5-mil aliphatic self-healing Paint Protection Film (PPF), multi-stage ultrasonic paint correction, bespoke downdraft custom paintwork, and CNC diamond-cut alloy wheel with 1200°F brake caliper refurbishment. Every intake begins with a 360-degree digital paint depth audit so coatings and films bond safely to factory clearcoats without solvent swell or dust contamination.
            </p>
          </div>

          {/* All Services Anchored Index */}
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-clinical uppercase tracking-wider">
              Complete Cleanroom Service Specifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((svc) => (
                <article
                  key={svc._id}
                  id={svc.slug}
                  className="p-6 rounded-2xl bg-tech/20 border border-clinical/15 flex flex-col justify-between space-y-4 scroll-mt-28"
                >
                  <div className="space-y-2">
                    <span className="font-tech text-[10px] tracking-[0.2em] uppercase text-acid block">
                      {svc.code || svc.category}
                    </span>
                    <h3 className="font-display text-lg font-bold text-clinical uppercase">
                      {svc.name}
                    </h3>
                    {svc.tagline && (
                      <p className="font-body text-xs text-clinical/70 leading-relaxed">
                        {svc.tagline}
                      </p>
                    )}
                    {svc.features && svc.features.length > 0 && (
                      <ul className="space-y-1.5 pt-2">
                        {svc.features.slice(0, 2).map((feat) => (
                          <li key={feat} className="font-body text-xs text-clinical/60 leading-relaxed flex items-start gap-2">
                            <span className="text-acid">•</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="pt-3 border-t border-clinical/10 flex items-center justify-between text-xs font-tech">
                    <span className="text-clinical/50">{svc.specs?.[0]?.value || 'Cleanroom Spec'}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedService(svc.slug || svc._id);
                        window.scrollTo({ top: 240, behavior: 'smooth' });
                      }}
                      className="text-acid uppercase tracking-wider hover:underline cursor-pointer"
                    >
                      Inspect Specs →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Service Comparison Matrix */}
          <div className="rounded-3xl border border-clinical/15 bg-tech/15 p-5 sm:p-8">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-clinical uppercase tracking-wider mb-1.5">
              PPF vs. 9H Ceramic Coating vs. Hydro Dipping Comparison
            </h2>
            <p className="md:hidden font-tech text-[10px] tracking-[0.15em] uppercase text-acid/70 mb-4">
              Swipe horizontally to compare specs →
            </p>
            <div className="overflow-x-auto scrollbar-none mt-2 md:mt-4">
              <table className="w-full min-w-[560px] text-left border-collapse text-xs sm:text-sm font-body">
              <thead>
                <tr className="border-b border-clinical/15 text-acid font-tech uppercase tracking-wider text-[11px]">
                  <th className="py-3 pr-4">Treatment</th>
                  <th className="py-3 pr-4">Primary Protection / Goal</th>
                  <th className="py-3 pr-4">Thickness / Rating</th>
                  <th className="py-3 pr-4">Studio Turnaround</th>
                  <th className="py-3">Warranty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-clinical/10 text-clinical/75">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-clinical">Self-Healing PPF</td>
                  <td className="py-3 pr-4">Physical stone chips, gravel impact &amp; swirl self-healing</td>
                  <td className="py-3 pr-4">8.5 Mil (215 Microns), 32 MPa</td>
                  <td className="py-3 pr-4">2 – 5 Days</td>
                  <td className="py-3">Up to 10 Years</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-clinical">9H Graphene Ceramic</td>
                  <td className="py-3 pr-4">115° hydrophobic gloss, UV &amp; chemical stain resistance</td>
                  <td className="py-3 pr-4">9H Hardness, 3 – 5 Microns/layer</td>
                  <td className="py-3 pr-4">2 – 3 Days</td>
                  <td className="py-3">Up to 5 Years</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-clinical">Precision Hydro Dipping</td>
                  <td className="py-3 pr-4">3D carbon, forged &amp; custom graphics on complex parts</td>
                  <td className="py-3 pr-4">2K Urethane Clear, up to 300°F</td>
                  <td className="py-3 pr-4">3 – 4 Business Days</td>
                  <td className="py-3">2 Years Limited</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-clinical">Concours Detailing</td>
                  <td className="py-3 pr-4">85% – 98% swirl elimination &amp; steam interior care</td>
                  <td className="py-3 pr-4">Ultrasonic gauge verified</td>
                  <td className="py-3 pr-4">1 – 2 Days</td>
                  <td className="py-3">Inspection Certified</td>
                </tr>
              </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Legal & Workmanship Commitment Banner */}
        <div className="w-full px-6 md:px-12 mt-16">
          <div className="p-6 rounded-2xl bg-tech/10 border border-clinical/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-acid shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display text-sm font-bold text-clinical uppercase tracking-wider">
                  Verified Chemical Formulations &amp; Certified Warranty
                </h2>
                <p className="font-body text-xs text-clinical/50 mt-1 max-w-2xl leading-relaxed">
                  All treatments comply with international ASTM surface testing standards. Work performed strictly within certified paint booths and climate-controlled cleanrooms. Warranty terms and maintenance guidelines provided in writing upon vehicle handoff.
                </p>
              </div>
            </div>
            <Link
              href="/warranty"
              className="font-tech text-xs tracking-wider text-acid hover:underline uppercase whitespace-nowrap"
            >
              Read Warranty Policy →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
