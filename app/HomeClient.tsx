"use client";

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Loader from '@/components/Loader';
import Navigation from '@/components/Navigation';
import HeroSection from '@/sections/HeroSection';
import ManifestoSection from '@/sections/ManifestoSection';
import ServicesSection from '@/sections/ServicesSection';
import BeforeAfterSection from '@/sections/BeforeAfterSection';
import TransformationsSection from '@/sections/TransformationsSection';
import ReelsCylinderGallerySection from '@/sections/ReelsCylinderGallerySection';
import CapabilitiesSection from '@/sections/CapabilitiesSection';
import ContactSection from '@/sections/ContactSection';
import Footer from '@/sections/Footer';

// Register GSAP ScrollTrigger on client side
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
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

      if (id === 'services') {
        router.push('/services');
        return;
      }

      if (id === 'contact') {
        router.push('/contact');
        return;
      }

      if (id === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [router]
  );

  // Smooth scroll to hash on load
  useEffect(() => {
    if (!loading) {
      const hash = window.location.hash;
      if (hash) {
        const id = hash.replace('#', '');
        const target = document.getElementById(id);
        if (target) {
          setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth' });
          }, 300);
        }
      }
    }
  }, [loading]);

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        e.preventDefault();
        const id = anchor.getAttribute('href')?.slice(1);
        if (id) handleNavigate(id);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, [handleNavigate]);

  return (
    <>
      {/* Loader */}
      {loading && <Loader onComplete={handleLoaderComplete} />}

      {/* Navigation */}
      {!loading && <Navigation onNavigate={handleNavigate} />}

      {/* Main Content */}
      <div>
        <main key="home">
          <HeroSection onNavigate={handleNavigate} isLoaded={!loading} />
          <ManifestoSection />
          <ServicesSection />
          <BeforeAfterSection />
          <TransformationsSection />
          <ReelsCylinderGallerySection />
          <CapabilitiesSection />
          <ContactSection />
          <Footer />
        </main>
      </div>
    </>
  );
}
