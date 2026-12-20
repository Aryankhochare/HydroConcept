"use client";

import { usePathname } from 'next/navigation';
import { CONTACT_WHATSAPP_URL } from '@/lib/leads';

const PREFILLED_URL = `${CONTACT_WHATSAPP_URL}?text=${encodeURIComponent(
  'Hello HYDRO CONCEPT, I would like to inquire about your automotive styling & protection services.'
)}`;

export default function FloatingWhatsApp() {
  const pathname = usePathname();

  // Keep Sanity Studio and the full-screen 3D Configurator unobstructed
  if (pathname?.startsWith('/studio') || pathname?.startsWith('/configurator')) {
    return null;
  }

  return (
    <a
      href={PREFILLED_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with HYDRO CONCEPT on WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[90] flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-acid rounded-full"
    >
      {/* Desktop hover pill */}
      <span className="hidden md:inline-block opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 px-3.5 py-1.5 rounded-full bg-void/90 backdrop-blur-md border border-[#25D366]/40 text-clinical font-tech text-[11px] tracking-[0.12em] uppercase shadow-xl whitespace-nowrap">
        Chat on WhatsApp
      </span>

      {/* Floating button with subtle pulse ring */}
      <span className="relative flex items-center justify-center w-[52px] h-[52px] sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-void shadow-[0_6px_24px_rgba(37,211,102,0.45)] group-hover:scale-110 group-active:scale-95 transition-transform duration-300">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping [animation-duration:2.6s]"
        />
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          className="relative z-10 text-void"
          aria-hidden="true"
        >
          <path
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
            fill="currentColor"
          />
        </svg>
      </span>
    </a>
  );
}
