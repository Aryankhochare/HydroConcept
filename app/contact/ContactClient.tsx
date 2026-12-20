"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import { useSiteSettings } from '@/components/SanitySiteProvider';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  CONTACT_WHATSAPP_URL,
  submitBookingLead,
  type LeadSubmitResult,
} from '@/lib/leads';
import {
  MapPin,
  ExternalLink,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Send,
} from 'lucide-react';

const services = [
  'Hydro Dipping',
  'Ceramic Coating',
  'Paint Protection Film',
  'Car Painting',
  'Bike Painting',
  'Alloy Restoration',
  'Helmet Customisation',
  'Car Detailing',
  'Interior Detailing',
  'Other',
];

export default function ContactPage() {
  const router = useRouter();
  const { settings } = useSiteSettings();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<LeadSubmitResult | null>(null);
  const [savedSpec, setSavedSpec] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const spec = sessionStorage.getItem('hydro_custom_spec');
      if (spec) {
        setSavedSpec(spec);
        setFormData((prev) => ({
          ...prev,
          service: 'Car Painting',
          message: prev.message ? prev.message : `Custom 3D Spec:\n${spec}`,
        }));
        sessionStorage.removeItem('hydro_custom_spec');
      }
    }
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      if (id === 'about') router.push('/about');
      else if (id === 'services') router.push('/services');
      else if (id === 'gallery') router.push('/gallery');
      else if (id === 'configurator') router.push('/configurator');
      else if (id === 'contact') window.scrollTo({ top: 0, behavior: 'smooth' });
      else if (id === 'hero') router.push('/');
      else router.push(`/#${id}`);
    },
    [router]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const result = await submitBookingLead(formData, 'Contact Page Form');
    setSubmitResult(result);
    setSubmitted(true);
    setSubmitting(false);
    if (result.emailSent) {
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-void text-clinical flex flex-col">
      <Navigation onNavigate={handleNavigate} />

      <main className="flex-1 w-full pb-16 md:pb-20 pt-[4.5rem] lg:pt-20">
        {/* Hero Entrance Photo Banner */}
        <section className="relative w-full h-[50vh] min-h-[360px] sm:h-[56vh] sm:min-h-[420px] md:h-[62vh] md:min-h-[480px] max-h-[640px] overflow-hidden flex items-end justify-center">
          {/* Desktop: Landscape entrance photo anchored to top so main board is completely visible */}
          {settings?.workshopLandscapeUrl && (
            <img
              src={settings.workshopLandscapeUrl}
              alt="HYDRO CONCEPT Studio Entrance"
              className="hidden md:block absolute inset-0 w-full h-full object-cover object-top"
            />
          )}
          {/* Mobile: 9:16 Portrait entrance photo positioned to show main board clearly */}
          {settings?.workshopPortraitUrl && (
            <img
              src={settings.workshopPortraitUrl}
              alt="HYDRO CONCEPT Studio Entrance"
              className="block md:hidden absolute inset-0 w-full h-full object-cover object-[50%_24%]"
            />
          )}

          {/* Subtle top edge fade & smooth bottom blend into void */}
          <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-void/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/35 to-transparent" />

          {/* Centered Title Overlay */}
          <div className="relative z-10 text-center px-4 sm:px-6 pb-5 sm:pb-7">
            <div className="inline-flex items-center justify-center px-4 sm:px-5 py-1 rounded-full border border-acid/45 bg-void/75 backdrop-blur-md mb-2.5 sm:mb-3 shadow-[0_0_20px_rgba(200,255,46,0.12)]">
              <span className="font-tech text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.35em] uppercase text-acid font-semibold">
                Get In Touch
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase italic leading-none">
              <span className="text-clinical">CONTACT </span>
              <span className="text-acid">US</span>
            </h1>
            <p className="font-tech text-[9px] sm:text-xs tracking-[0.2em] sm:tracking-[0.38em] uppercase text-clinical/80 mt-2">
              Let&apos;s Bring Your Ride Back to Life
            </p>
          </div>
        </section>

        {/* Contact Cards, Workshop Map & Consultation Form */}
        <section className="relative z-10 w-full px-6 md:px-12 space-y-5 mt-1">
          {/* Top 3 Quick Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
            <a
              href={CONTACT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl border border-acid/25 bg-tech/20 backdrop-blur-xl hover:border-acid/60 hover:bg-tech/30 transition-all duration-300 group shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
              data-cursor-hover
            >
              <div className="w-11 h-11 rounded-xl border border-acid/30 bg-acid/10 flex items-center justify-center group-hover:bg-acid/20 transition-colors shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-acid">
                  <path
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div>
                <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-acid/75 block mb-0.5">
                  WhatsApp
                </span>
                <span className="font-body text-sm font-medium text-clinical group-hover:text-acid transition-colors">
                  {CONTACT_PHONE_DISPLAY}
                </span>
              </div>
            </a>

            <a
              href={`tel:${CONTACT_PHONE_E164}`}
              className="flex items-center gap-4 p-5 rounded-2xl border border-acid/25 bg-tech/20 backdrop-blur-xl hover:border-acid/60 hover:bg-tech/30 transition-all duration-300 group shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
              data-cursor-hover
            >
              <div className="w-11 h-11 rounded-xl border border-acid/30 bg-acid/10 flex items-center justify-center group-hover:bg-acid/20 transition-colors shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-acid">
                  <path
                    d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-acid/75 block mb-0.5">
                  Phone
                </span>
                <span className="font-body text-sm font-medium text-clinical group-hover:text-acid transition-colors">
                  {CONTACT_PHONE_DISPLAY}
                </span>
              </div>
            </a>

            <a
              href="https://www.instagram.com/hydro_concept_/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl border border-acid/25 bg-tech/20 backdrop-blur-xl hover:border-acid/60 hover:bg-tech/30 transition-all duration-300 group shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
              data-cursor-hover
            >
              <div className="w-11 h-11 rounded-xl border border-acid/30 bg-acid/10 flex items-center justify-center group-hover:bg-acid/20 transition-colors shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-acid">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </div>
              <div>
                <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-acid/75 block mb-0.5">
                  Instagram
                </span>
                <span className="font-body text-sm font-medium text-clinical group-hover:text-acid transition-colors">
                  @hydro_concept_
                </span>
              </div>
            </a>
          </div>

          {/* Wide Workshop Location + Map Card */}
          <div className="rounded-2xl border border-white/15 bg-tech/20 backdrop-blur-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
            <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-full border border-acid/35 bg-acid/10 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-acid" />
                  </div>
                  <span className="font-tech text-[10px] tracking-[0.3em] uppercase text-acid">
                    Our Workshop Location
                  </span>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-bold text-clinical mb-2.5">
                  HYDRO CONCEPT Studio
                </h2>

                <div className="flex items-start gap-2.5 text-clinical/70">
                  <MapPin className="w-4 h-4 text-acid/70 shrink-0 mt-1" />
                  <p className="font-body text-sm leading-relaxed">
                    kalyan Shil Road, Katai Naka rd<br />
                    beside Vijay Sagar Hotel,<br />
                    Dombivli, Maharashtra 421204
                  </p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Hydro+Concept+Studio+Kalyan+Shil+Road+Katai+Naka+Dombivli+Maharashtra+421204"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl border border-acid/45 text-acid font-tech text-[11px] tracking-[0.2em] uppercase hover:bg-acid hover:text-void transition-all duration-300 w-fit"
                data-cursor-hover
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="lg:col-span-7 relative min-h-[220px] sm:min-h-[260px] bg-void/80 border-t lg:border-t-0 lg:border-l border-white/10">
              <iframe
                src="https://maps.google.com/maps?q=Hydro%20Concept%20Studio%20Kalyan%20Shil%20Road%20Katai%20Naka%20Dombivli%20Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="HYDRO CONCEPT Studio Map"
                className="w-full h-full min-h-[220px] sm:min-h-[260px] opacity-85 hover:opacity-100 transition-opacity duration-300 grayscale invert contrast-[1.2]"
              />
              <div className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-void/50 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Consultation Form Section (matching ContactSection) */}
          <div className="pt-6 md:pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-5 space-y-3 pt-1">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-acid" />
                <span className="font-tech text-[10px] tracking-[0.3em] uppercase text-acid">
                  Book a Consultation
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-clinical leading-tight">
                We&apos;d Love to Hear From <span className="text-acid italic">You</span>
              </h2>

              <p className="font-body text-sm text-clinical/60 leading-relaxed max-w-sm">
                Have a question, need a quote, or want to book a service? Fill out your consultation request and our studio team will get back to you within 24 hours.
              </p>

              {savedSpec && (
                <div className="p-3.5 rounded-xl bg-acid/10 border border-acid/30 text-xs font-tech flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-acid shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-acid uppercase block">Custom 3D Spec Attached:</span>
                    <span className="text-clinical/80 font-mono text-[11px]">{savedSpec}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-white/15 bg-tech/20 backdrop-blur-xl p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.55)]"
              >
                <h3 className="font-display text-lg sm:text-xl font-bold text-clinical mb-4">
                  Book a Consultation
                </h3>

                {submitted && submitResult ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-14 h-14 rounded-full border-2 border-acid flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6 text-acid" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg text-acid mb-1.5">
                        {submitResult.emailSent ? 'Request Sent!' : 'Almost Done!'}
                      </h4>
                      <p className="font-body text-sm text-clinical/75 leading-relaxed max-w-md mx-auto">
                        {submitResult.emailSent
                          ? 'Your booking request was emailed to our studio team. Tap below to also send it directly on WhatsApp for faster response.'
                          : submitResult.error
                          ? `${submitResult.error} Tap below to send your booking directly on WhatsApp.`
                          : 'Tap below to send your booking details directly to our studio on WhatsApp.'}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                      <a
                        href={submitResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-6 py-3 rounded-xl bg-acid text-void font-tech text-xs font-bold tracking-[0.15em] uppercase hover:bg-acid/90 transition-all shadow-neon"
                      >
                        Send on WhatsApp →
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setSubmitResult(null);
                        }}
                        className="w-full sm:w-auto px-5 py-3 rounded-xl border border-white/15 text-clinical/75 hover:text-acid hover:border-acid/40 font-tech text-xs tracking-[0.15em] uppercase transition-all"
                      >
                        New Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/55 block mb-1.5">
                          Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full bg-void/60 border border-white/10 rounded-xl px-4 py-2.5 text-clinical text-base md:text-sm placeholder:text-clinical/40 focus:border-acid outline-none transition-colors duration-300"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/55 block mb-1.5">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full bg-void/60 border border-white/10 rounded-xl px-4 py-2.5 text-clinical text-base md:text-sm placeholder:text-clinical/40 focus:border-acid outline-none transition-colors duration-300"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/55 block mb-1.5">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full bg-void/60 border border-white/10 rounded-xl px-4 py-2.5 text-clinical text-base md:text-sm placeholder:text-clinical/40 focus:border-acid outline-none transition-colors duration-300"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/55 block mb-1.5">
                          Service Required
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full bg-void/60 border border-white/10 rounded-xl px-4 py-2.5 text-clinical text-base md:text-sm focus:border-acid outline-none transition-colors duration-300 appearance-none cursor-pointer"
                        >
                          <option value="" className="bg-void">
                            Select a service
                          </option>
                          {services.map((s) => (
                            <option key={s} value={s} className="bg-void">
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/55 block mb-1.5">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        className="w-full bg-void/60 border border-white/10 rounded-xl px-4 py-2.5 text-clinical text-base md:text-sm placeholder:text-clinical/40 focus:border-acid outline-none transition-colors duration-300 resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 rounded-xl bg-acid text-void font-tech text-xs font-bold tracking-[0.2em] uppercase hover:bg-acid/90 transition-all duration-300 shadow-neon flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      data-cursor-hover
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? 'Sending Request...' : 'Submit Request'}</span>
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
