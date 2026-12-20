"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import CarConfiguratorStudio from '@/components/configurator/CarConfiguratorStudio';

export default function ConfiguratorPage() {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      if (id === 'configurator') {
        return;
      }

      if (id === 'about') {
        router.push('/about');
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

      router.push(`/#${id}`);
    },
    [router]
  );

  const handleBookSpec = useCallback(
    (specDetails: string) => {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('hydro_custom_spec', specDetails);
      }
      router.push('/contact');
    },
    [router]
  );

  return (
    <div className="fixed inset-0 w-full h-[100dvh] overflow-hidden bg-void text-clinical flex flex-col select-none">
      {/* Navigation Header */}
      <Navigation onNavigate={handleNavigate} />

      {/* Main Configurator Studio - Fits cleanly below fixed navbar with zero scrollbar */}
      <main className="flex-1 w-full h-[calc(100dvh-4.5rem)] lg:h-[calc(100dvh-5rem)] mt-[4.5rem] lg:mt-20 relative overflow-hidden">
        <h1 className="sr-only">
          Interactive 3D Automotive Configurator Studio — Custom Paint, Rims &amp; Calipers
        </h1>
        {mounted ? (
          <CarConfiguratorStudio onBookSpec={handleBookSpec} />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-4">
            <div className="w-8 h-8 rounded-full border-2 border-acid/20 border-t-acid animate-spin" />
            <div className="text-acid font-display text-xs tracking-[0.25em] uppercase animate-pulse">
              Initializing 3D Studio...
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
