"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSiteSettings } from '@/components/SanitySiteProvider';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  CONTACT_WHATSAPP_URL,
  submitBookingLead,
  type LeadSubmitResult,
} from '@/lib/leads';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const { settings } = useSiteSettings();
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<LeadSubmitResult | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedSpec = sessionStorage.getItem('hydro_custom_spec');
      if (savedSpec) {
        setFormData((prev) => ({
          ...prev,
          service: 'Car Painting',
          message: prev.message ? prev.message : `Custom 3D Spec:\n${savedSpec}`,
        }));
        sessionStorage.removeItem('hydro_custom_spec');
      }
    }
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        infoRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        formRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
          delay: 0.2,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const result = await submitBookingLead(formData, 'Homepage Contact Form');
    setSubmitResult(result);
    setSubmitted(true);
    setSubmitting(false);
    if (result.emailSent) {
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full pt-20 pb-10 md:pt-20 md:pb-12 bg-void overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-acid/5 blur-[180px] pointer-events-none" />

      <div className="relative z-10 w-full px-6 md:px-12">
        {/* Header */}
        <div className="mb-5 md:mb-6">
          <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid/60 block mb-1.5">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-clinical tracking-tight leading-[0.96]">
            START YOUR{' '}
            <span className="text-gradient">TRANSFORMATION</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-stretch">
          {/* Contact Info & Map over 9:16 workshop entrance photo */}
          <div ref={infoRef} className="w-full lg:w-[44%] opacity-0 flex">
            <div className="relative w-full overflow-hidden border border-white/15 bg-void p-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)] flex flex-col justify-between">
              {/* 9:16 Portrait workshop entrance image behind numbers and map */}
              <div className="absolute inset-0 pointer-events-none select-none">
                {settings?.workshopPortraitUrl && (
                  <img
                    src={settings.workshopPortraitUrl}
                    alt="HYDRO CONCEPT Workshop Entrance"
                    className="w-full h-full object-cover object-center opacity-60"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-void/45 via-void/25 to-void/55" />
              </div>

              <div className="relative z-10 space-y-3">
                {/* Quick contact cards */}
                <div className="space-y-2.5">
                  <a
                    href={CONTACT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 px-3.5 py-2.5 bg-void/45 backdrop-blur-sm border border-white/15 hover:border-acid/50 hover:bg-void/60 transition-all duration-300 group"
                    data-cursor-hover
                  >
                    <div className="w-9 h-9 rounded-full border border-acid/40 bg-void/50 flex items-center justify-center group-hover:bg-acid/15 transition-colors duration-300 shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-acid">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
                      </svg>
                    </div>
                    <div>
                      <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/80 block">
                        WhatsApp
                      </span>
                      <span className="font-body text-sm font-medium text-clinical group-hover:text-acid transition-colors duration-300">
                        {CONTACT_PHONE_DISPLAY}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`tel:${CONTACT_PHONE_E164}`}
                    className="flex items-center gap-3.5 px-3.5 py-2.5 bg-void/45 backdrop-blur-sm border border-white/15 hover:border-acid/50 hover:bg-void/60 transition-all duration-300 group"
                    data-cursor-hover
                  >
                    <div className="w-9 h-9 rounded-full border border-acid/40 bg-void/50 flex items-center justify-center group-hover:bg-acid/15 transition-colors duration-300 shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-acid">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/80 block">
                        Phone
                      </span>
                      <span className="font-body text-sm font-medium text-clinical group-hover:text-acid transition-colors duration-300">
                        {CONTACT_PHONE_DISPLAY}
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://www.instagram.com/hydro_concept_/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 px-3.5 py-2.5 bg-void/45 backdrop-blur-sm border border-white/15 hover:border-acid/50 hover:bg-void/60 transition-all duration-300 group"
                    data-cursor-hover
                  >
                    <div className="w-9 h-9 rounded-full border border-acid/40 bg-void/50 flex items-center justify-center group-hover:bg-acid/15 transition-colors duration-300 shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-acid">
                        <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
                        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/>
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                      </svg>
                    </div>
                    <div>
                      <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/80 block">
                        Instagram
                      </span>
                      <span className="font-body text-sm font-medium text-clinical group-hover:text-acid transition-colors duration-300">
                        @hydro_concept_
                      </span>
                    </div>
                  </a>
                </div>

                {/* Address & Map */}
                <div className="bg-void/45 backdrop-blur-sm border border-white/15 p-3.5">
                  <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-acid block mb-1.5">
                    Workshop Location
                  </span>
                  <p className="font-body text-xs text-clinical/90 leading-relaxed">
                    HYDRO CONCEPT Studio, Kalyan Shil Road, Katai Naka rd, beside Vijay Sagar Hotel, Dombivli, Maharashtra 421204
                  </p>
                  <div className="mt-2.5 h-36 sm:h-40 bg-void/80 border border-white/20 overflow-hidden relative">
                    <iframe
                      src="https://maps.google.com/maps?q=Hydro%20Concept%20Studio%20Kalyan%20Shil%20Road%20Katai%20Naka%20Dombivli%20Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={true}
                      loading="lazy"
                      title="Google Maps Location"
                      className="opacity-90 hover:opacity-100 transition-opacity duration-300 grayscale invert contrast-[1.2]"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form over landscape workshop entrance photo */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="w-full lg:w-[56%] opacity-0 flex"
          >
            <div className="relative w-full overflow-hidden border border-white/15 bg-void p-5 sm:p-6 md:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.65)] flex flex-col justify-between">
              {/* Landscape workshop entrance image behind Book a Consultation */}
              <div className="absolute inset-0 pointer-events-none select-none">
                {settings?.workshopLandscapeUrl && (
                  <img
                    src={settings.workshopLandscapeUrl}
                    alt="HYDRO CONCEPT Studio Front"
                    className="w-full h-full object-cover object-center opacity-55"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-void/55 via-void/35 to-void/65" />
              </div>

              <div className="relative z-10 h-full flex flex-col justify-between">
                <h3 className="font-display text-xl md:text-2xl font-bold text-clinical mb-4 drop-shadow-sm">
                  Book a Consultation
                </h3>

                {submitted && submitResult ? (
                  <div className="text-center py-8 bg-void/65 backdrop-blur-sm border border-acid/25 p-5 sm:p-6 my-auto space-y-4">
                    <div className="w-14 h-14 rounded-full border-2 border-acid flex items-center justify-center mx-auto">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-acid">
                        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-display text-lg text-acid mb-1.5">
                        {submitResult.emailSent ? 'Request Sent!' : 'Almost Done!'}
                      </h4>
                      <p className="font-body text-sm text-clinical/80 leading-relaxed">
                        {submitResult.emailSent
                          ? 'Your booking request was emailed to our studio team. Tap below to also send it directly on WhatsApp for faster response.'
                          : submitResult.error
                          ? `${submitResult.error} Tap below to send your booking directly on WhatsApp.`
                          : 'Tap below to send your booking details directly to our studio on WhatsApp.'}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
                      <a
                        href={submitResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-6 py-3 rounded-pill bg-acid text-void font-tech text-xs font-bold tracking-[0.15em] uppercase hover:bg-acid/90 transition-all shadow-neon"
                      >
                        Send on WhatsApp →
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setSubmitResult(null);
                        }}
                        className="w-full sm:w-auto px-5 py-3 rounded-pill border border-white/20 text-clinical/80 hover:text-acid hover:border-acid/40 font-tech text-xs tracking-[0.15em] uppercase transition-all"
                      >
                        New Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/80 block mb-1.5">
                          Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full bg-void/45 backdrop-blur-sm border-b border-white/25 px-3 py-2.5 text-clinical text-base md:text-sm placeholder:text-clinical/55 focus:border-acid focus:bg-void/65 outline-none transition-colors duration-300"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/80 block mb-1.5">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full bg-void/45 backdrop-blur-sm border-b border-white/25 px-3 py-2.5 text-clinical text-base md:text-sm placeholder:text-clinical/55 focus:border-acid focus:bg-void/65 outline-none transition-colors duration-300"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/80 block mb-1.5">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full bg-void/45 backdrop-blur-sm border-b border-white/25 px-3 py-2.5 text-clinical text-base md:text-sm placeholder:text-clinical/55 focus:border-acid focus:bg-void/65 outline-none transition-colors duration-300"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/80 block mb-1.5">
                          Service Required
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full bg-void/45 backdrop-blur-sm border-b border-white/25 px-3 py-2.5 text-clinical text-base md:text-sm focus:border-acid focus:bg-void/65 outline-none transition-colors duration-300 appearance-none cursor-pointer"
                        >
                          <option value="" className="bg-void">Select a service</option>
                          {services.map((s) => (
                            <option key={s} value={s} className="bg-void">
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/80 block mb-1.5">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        className="w-full bg-void/45 backdrop-blur-sm border-b border-white/25 px-3 py-2.5 text-clinical text-base md:text-sm placeholder:text-clinical/55 focus:border-acid focus:bg-void/65 outline-none transition-colors duration-300 resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="liquid-fill-btn w-full py-3.5 rounded-pill border border-acid/65 bg-void/55 backdrop-blur-sm text-acid font-tech text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-neon mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
                      data-cursor-hover
                    >
                      {submitting ? 'Sending Request...' : 'Submit Request'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}