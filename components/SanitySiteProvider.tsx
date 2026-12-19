'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getSiteSettings, SiteSettingsData } from '@/sanity/lib/fetchers';
import { FALLBACK_SITE_SETTINGS } from '@/lib/studio-fallbacks';

interface SanitySiteContextValue {
  settings: SiteSettingsData;
  loading: boolean;
}

const SanitySiteContext = createContext<SanitySiteContextValue>({
  settings: FALLBACK_SITE_SETTINGS,
  loading: false,
});

export function SanitySiteProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [settings, setSettings] = useState<SiteSettingsData>(FALLBACK_SITE_SETTINGS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith('/studio')) {
      return;
    }

    let cancelled = false;
    async function load() {
      const data = await getSiteSettings();
      if (!cancelled && data) {
        setSettings(data);
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return (
    <SanitySiteContext.Provider value={{ settings, loading }}>
      {children}
    </SanitySiteContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SanitySiteContext);
}
