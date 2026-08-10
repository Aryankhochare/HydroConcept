"use client";
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Services',
      links: [
        'Hydro Dipping',
        'Ceramic Coating',
        'Paint Protection',
        'Custom Paint',
        'Car Detailing',
      ],
    },
    {
      title: 'Company',
      links: ['About Us', 'Our Work', 'Testimonials', 'Careers', 'Blog'],
    },
    {
      title: 'Support',
      links: ['Contact', 'FAQs', 'Warranty', 'Book Now', 'Location'],
    },
  ];

  return (
    <footer className="relative w-full bg-void border-t border-tech/20">
      {/* Large typography background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span
          className="absolute bottom-0 left-1/2 -translate-x-1/2 font-display text-[200px] md:text-[300px] font-black text-clinical/[0.02] whitespace-nowrap leading-none"
        >
          CONCEPT
        </span>
      </div>

      <div className="relative z-10 px-6 md:px-12 py-16 md:py-24">
        {/* Top section */}
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          {/* Logo & tagline */}
          <div className="md:w-1/3">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/logo.png"
                alt="HYDRO CONCEPT"
                className="w-12 h-12 object-contain"
              />
              <div>
                <span className="font-display text-lg font-bold tracking-[0.15em] text-clinical">
                  HYDRO
                </span>
                <span className="font-display text-lg font-light tracking-[0.15em] text-clinical/60 ml-1">
                  CONCEPT
                </span>
              </div>
            </div>
            <p className="font-body text-sm text-clinical/50 leading-relaxed mb-6 max-w-xs">
              Premium automotive transformation studio. We make machines into art.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-acid animate-pulse" />
              <span className="font-tech text-[9px] tracking-[0.2em] uppercase text-acid/60">
                Live Support Available
              </span>
            </div>
          </div>

          {/* Link columns */}
          <div className="md:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-8">
            {footerLinks.map((column) => (
              <div key={column.title}>
                <h4 className="font-tech text-[10px] tracking-[0.3em] uppercase text-acid/60 mb-4">
                  {column.title}
                </h4>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="font-body text-sm text-clinical/40 hover:text-acid transition-colors duration-300"
                        data-cursor-hover
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Neon line */}
        <div className="glow-line mb-8" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-tech text-[10px] tracking-[0.2em] uppercase text-clinical/30">
            &copy; {currentYear} HYDRO CONCEPT. All rights reserved.
          </span>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="font-tech text-[10px] tracking-[0.2em] uppercase text-clinical/30 hover:text-acid transition-colors duration-300"
              data-cursor-hover
            >
              Privacy
            </a>
            <a
              href="#"
              className="font-tech text-[10px] tracking-[0.2em] uppercase text-clinical/30 hover:text-acid transition-colors duration-300"
              data-cursor-hover
            >
              Terms
            </a>
            <a
              href="#"
              className="font-tech text-[10px] tracking-[0.2em] uppercase text-clinical/30 hover:text-acid transition-colors duration-300"
              data-cursor-hover
            >
              Sitemap
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/hydro_concept_/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-tech/30 flex items-center justify-center hover:border-acid/50 hover:bg-acid/5 transition-all duration-300"
              data-cursor-hover
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-clinical/50 hover:text-acid">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
              </svg>
            </a>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-tech/30 flex items-center justify-center hover:border-acid/50 hover:bg-acid/5 transition-all duration-300"
              data-cursor-hover
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-clinical/50 hover:text-acid">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-acid/20 to-transparent" />
    </footer>
  );
}