"use client";

import { useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import AboutSection from '@/sections/AboutSection';
import Footer from '@/sections/Footer';

// Register GSAP ScrollTrigger on client side
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const router = useRouter();

  const handleNavigate = useCallback(
    (id: string) => {
      if (id === 'about') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (id === 'configurator') {
        router.push('/configurator');
        return;
      }

      if (id === 'services') {
        router.push('/services');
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

      // Navigate to homepage section
      router.push(`/#${id}`);
    },
    [router]
  );

  useEffect(() => {
    // Refresh ScrollTrigger when about page loads
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  }, []);

  return (
    <>
      <Navigation onNavigate={handleNavigate} />
      <main className="w-full">
        <AboutSection />
        <Footer />
      </main>
    </>
  );
}
