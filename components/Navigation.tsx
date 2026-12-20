"use client";
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { useSiteSettings } from './SanitySiteProvider';

interface NavigationProps {
  onNavigate?: (id: string) => void;
}

export default function Navigation({ onNavigate }: NavigationProps) {
  const { settings } = useSiteSettings();
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
      );
    }
  }, []);

  const navLinks = [
    { label: 'Home', id: 'hero', href: '/' },
    { label: 'Services', id: 'services', href: '/services' },
    { label: 'Gallery', id: 'gallery', href: '/gallery' },
    { label: 'Technology', id: 'capabilities', href: '/#capabilities' },
    { label: 'About Us', id: 'about', href: '/about' },
    { label: 'Contact', id: 'contact', href: '/contact' },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    href: string
  ) => {
    setMobileOpen(false);
    if (onNavigate && (href.startsWith('/#') || (pathname === '/' && id === 'hero'))) {
      e.preventDefault();
      onNavigate(id);
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="fixed top-0 left-0 w-full z-[100] opacity-0 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(5, 5, 5, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(200, 255, 46, 0.08)' : '1px solid transparent',
      }}
    >
      <div className="w-full h-[4.5rem] lg:h-20 px-4 sm:px-6 lg:px-10 xl:px-12 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/"
          onClick={(e) => handleLinkClick(e, 'hero', '/')}
          className="flex items-center gap-2.5 lg:gap-3 group cursor-pointer shrink-0"
          data-cursor-hover
        >
          {settings?.brandLogoUrl ? (
            <img
              src={settings.brandLogoUrl}
              alt={settings.siteTitle || 'HYDRO CONCEPT'}
              className="w-14 h-14 lg:w-16 lg:h-16 object-contain"
            />
          ) : (
            <div className="w-11 h-11 lg:w-12 lg:h-12 rounded-xl border border-acid/40 bg-void/80 flex items-center justify-center">
              <span className="font-display text-base lg:text-lg font-black text-acid">HC</span>
            </div>
          )}
          <div className="hidden sm:block text-left whitespace-nowrap">
            <span className="font-display text-sm font-bold tracking-[0.15em] text-clinical group-hover:text-acid transition-colors duration-300">
              HYDRO
            </span>
            <span className="font-display text-sm font-light tracking-[0.15em] text-clinical/60 ml-1 group-hover:text-acid/60 transition-colors duration-300">
              CONCEPT
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.id, link.href)}
              className="relative font-tech text-xs tracking-[0.16em] xl:tracking-[0.2em] uppercase text-clinical/70 hover:text-acid transition-colors duration-300 group cursor-pointer whitespace-nowrap"
              data-cursor-hover
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-acid group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:block shrink-0">
          <Link
            href="/configurator"
            onClick={() => setMobileOpen(false)}
            className="liquid-fill-btn inline-block px-5 xl:px-6 py-2.5 rounded-pill border border-acid/40 text-acid font-tech text-xs tracking-[0.15em] uppercase transition-colors duration-300 cursor-pointer whitespace-nowrap"
            data-cursor-hover
          >
            3D Studio Build
          </Link>
        </div>

        {/* Mobile / Tablet Menu Toggle */}
        <button
          className="lg:hidden flex flex-col justify-center gap-1.5 w-10 h-10 p-2 cursor-pointer shrink-0"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-cursor-hover
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          <span
            className="w-6 h-[2px] bg-clinical transition-all duration-300 origin-center"
            style={{
              transform: mobileOpen ? 'translateY(8px) rotate(45deg)' : 'none',
            }}
          />
          <span
            className="w-6 h-[2px] bg-clinical transition-all duration-300"
            style={{
              opacity: mobileOpen ? 0 : 1,
            }}
          />
          <span
            className="w-6 h-[2px] bg-clinical transition-all duration-300 origin-center"
            style={{
              transform: mobileOpen ? 'translateY(-8px) rotate(-45deg)' : 'none',
            }}
          />
        </button>
      </div>

      {/* Mobile / Tablet Menu */}
      <div
        className="lg:hidden overflow-hidden transition-all duration-500"
        style={{
          maxHeight: mobileOpen ? '520px' : '0',
          opacity: mobileOpen ? 1 : 0,
        }}
      >
        <div className="px-6 py-6 flex flex-col gap-3 bg-void/98 backdrop-blur-xl border-t border-acid/10 shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.id, link.href)}
              className="font-tech text-sm tracking-[0.2em] uppercase text-clinical/70 hover:text-acid transition-colors duration-300 text-left py-2 cursor-pointer"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/configurator"
            onClick={() => setMobileOpen(false)}
            className="mt-4 liquid-fill-btn text-center px-6 py-3 rounded-pill border border-acid/40 text-acid font-tech text-xs tracking-[0.15em] uppercase w-full cursor-pointer"
          >
            3D Studio Build
          </Link>
        </div>
      </div>
    </nav>
  );
}
