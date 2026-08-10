"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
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
      className="relative w-full py-24 md:py-40 bg-void overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-acid/5 blur-[200px] pointer-events-none" />

      <div className="px-6 md:px-12">
        {/* Header */}
        <div className="mb-16">
          <span className="font-tech text-[10px] tracking-[0.4em] uppercase text-acid/50 block mb-3">
            Get In Touch
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-black text-clinical tracking-tight">
            START YOUR
            <br />
            <span className="text-gradient">TRANSFORMATION</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Contact Info */}
          <div ref={infoRef} className="w-full lg:w-2/5 opacity-0 space-y-8">
            {/* Quick contact cards */}
            <div className="space-y-4">
              <a
                href="https://wa.me/918356906948"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 glass-panel hover:border-acid/30 transition-all duration-300 group"
                data-cursor-hover
              >
                <div className="w-12 h-12 rounded-full border border-acid/30 flex items-center justify-center group-hover:bg-acid/10 transition-colors duration-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-acid">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
                  </svg>
                </div>
                <div>
                  <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/40 block mb-1">
                    WhatsApp
                  </span>
                  <span className="font-body text-sm text-clinical group-hover:text-acid transition-colors duration-300">
                    +91 8356906948
                  </span>
                </div>
              </a>

              <a
                href="tel:+919999999999"
                className="flex items-center gap-4 p-5 glass-panel hover:border-acid/30 transition-all duration-300 group"
                data-cursor-hover
              >
                <div className="w-12 h-12 rounded-full border border-acid/30 flex items-center justify-center group-hover:bg-acid/10 transition-colors duration-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-acid">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/40 block mb-1">
                    Phone
                  </span>
                  <span className="font-body text-sm text-clinical group-hover:text-acid transition-colors duration-300">
                    +91 99999 99999
                  </span>
                </div>
              </a>

              <a
                href="https://www.instagram.com/hydro_concept_/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 glass-panel hover:border-acid/30 transition-all duration-300 group"
                data-cursor-hover
              >
                <div className="w-12 h-12 rounded-full border border-acid/30 flex items-center justify-center group-hover:bg-acid/10 transition-colors duration-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-acid">
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                  </svg>
                </div>
                <div>
                  <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/40 block mb-1">
                    Instagram
                  </span>
                  <span className="font-body text-sm text-clinical group-hover:text-acid transition-colors duration-300">
                    @hydro_concept_
                  </span>
                </div>
              </a>
            </div>

            {/* Address */}
            <div className="glass-panel p-6">
              <span className="font-tech text-[9px] tracking-[0.3em] uppercase text-acid/60 block mb-3">
                Workshop Location
              </span>
              <p className="font-body text-sm text-clinical/70 leading-relaxed">
                HYDRO CONCEPT Studio<br />
                kalyan Shil Road, Katai Naka rd<br />
                beside Vijay Sagar Hotel,<br />
                Dombivli, Maharashtra 421204
              </p>
              <div className="mt-4 aspect-video bg-white border border-white overflow-hidden relative">
                <iframe
                  src="https://maps.google.com/maps?q=Hydro%20Concept%20Studio%20Kalyan%20Shil%20Road%20Katai%20Naka%20Dombivli%20Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  title="Google Maps Location"
                  className="opacity-80 hover:opacity-100 transition-opacity duration-300 grayscale invert contrast-[1.2]"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="w-full lg:w-3/5 opacity-0"
          >
            <div className="glass-panel p-8 md:p-12">
              <h3 className="font-display text-2xl font-bold text-clinical mb-8">
                Book a Consultation
              </h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full border-2 border-acid flex items-center justify-center mx-auto mb-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-acid">
                      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h4 className="font-display text-xl text-acid mb-2">Message Sent!</h4>
                  <p className="font-body text-sm text-clinical/60">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/40 block mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border-b border-tech/40 py-3 text-clinical text-sm focus:border-acid outline-none transition-colors duration-300"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/40 block mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border-b border-tech/40 py-3 text-clinical text-sm focus:border-acid outline-none transition-colors duration-300"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/40 block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-tech/40 py-3 text-clinical text-sm focus:border-acid outline-none transition-colors duration-300"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/40 block mb-2">
                      Service Required
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-tech/40 py-3 text-clinical text-sm focus:border-acid outline-none transition-colors duration-300 appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-void">Select a service</option>
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-void">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-tech text-[9px] tracking-[0.3em] uppercase text-clinical/40 block mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full bg-transparent border-b border-tech/40 py-3 text-clinical text-sm focus:border-acid outline-none transition-colors duration-300 resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="liquid-fill-btn w-full py-4 rounded-pill border border-acid/50 text-acid font-tech text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-neon mt-4"
                    data-cursor-hover
                  >
                    Submit Request
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}