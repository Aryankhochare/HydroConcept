"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface NavigationProps {
  onNavigate: (id: string) => void;
}

export default function Navigation({ onNavigate }: NavigationProps) {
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
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 4.5 }
      );
    }
  }, []);

  const navLinks = [
    { label: 'Services', id: 'services' },
    { label: 'Gallery', id: 'transformations' },
    { label: 'Technology', id: 'capabilities' },
    { label: 'About Us', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleClick = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-[100] opacity-0 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(5, 5, 5, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(200, 255, 46, 0.08)' : '1px solid transparent',
      }}
    >
      <div className="w-full px-6 md:px-12  flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleClick('hero')}
          className="flex items-center gap-3 group"
          data-cursor-hover
        >
          <img
            src="/images/logo.png"
            alt="HYDRO CONCEPT"
            className="w-24 h-24 object-contain"
          />
          <div className="hidden sm:block">
            <span className="font-display text-sm font-bold tracking-[0.15em] text-clinical group-hover:text-acid transition-colors duration-300">
              HYDRO
            </span>
            <span className="font-display text-sm font-light tracking-[0.15em] text-clinical/60 ml-1 group-hover:text-acid/60 transition-colors duration-300">
              CONCEPT
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleClick(link.id)}
              className="relative font-tech text-xs tracking-[0.2em] uppercase text-clinical/70 hover:text-acid transition-colors duration-300 group"
              data-cursor-hover
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-acid group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={() => handleClick('contact')}
            className="liquid-fill-btn px-6 py-2.5 rounded-pill border border-acid/40 text-acid font-tech text-xs tracking-[0.15em] uppercase transition-colors duration-300"
            data-cursor-hover
          >
            Book Session
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-cursor-hover
        >
          <span
            className="w-6 h-[2px] bg-clinical transition-all duration-300"
            style={{
              transform: mobileOpen ? 'rotate(45deg) translateY(4px)' : 'none',
            }}
          />
          <span
            className="w-6 h-[2px] bg-clinical transition-all duration-300"
            style={{
              opacity: mobileOpen ? 0 : 1,
            }}
          />
          <span
            className="w-6 h-[2px] bg-clinical transition-all duration-300"
            style={{
              transform: mobileOpen ? 'rotate(-45deg) translateY(-4px)' : 'none',
            }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-500"
        style={{
          maxHeight: mobileOpen ? '400px' : '0',
          opacity: mobileOpen ? 1 : 0,
        }}
      >
        <div className="px-6 py-6 flex flex-col gap-4 bg-void/95 backdrop-blur-xl border-t border-acid/10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleClick(link.id)}
              className="font-tech text-sm tracking-[0.2em] uppercase text-clinical/70 hover:text-acid transition-colors duration-300 text-left py-2"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleClick('contact')}
            className="mt-4 liquid-fill-btn px-6 py-3 rounded-pill border border-acid/40 text-acid font-tech text-xs tracking-[0.15em] uppercase w-full"
          >
            Book Session
          </button>
        </div>
      </div>
    </nav>
  );
}