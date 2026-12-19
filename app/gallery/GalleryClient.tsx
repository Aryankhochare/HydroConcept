"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import {
  Film,
  Camera,
  Play,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import {
  getGalleryCategories,
  getGalleryItems,
  GalleryCategoryData,
  GalleryItemData,
} from '@/sanity/lib/fetchers';
import {
  FALLBACK_GALLERY_CATEGORIES,
  FALLBACK_GALLERY_ITEMS,
} from '@/lib/studio-fallbacks';

interface LightboxEntry {
  kind: 'image' | 'video';
  url: string;
}

export default function GalleryPage() {
  const router = useRouter();
  const [items, setItems] = useState<GalleryItemData[]>(FALLBACK_GALLERY_ITEMS);
  const [categories, setCategories] = useState<GalleryCategoryData[]>(FALLBACK_GALLERY_CATEGORIES);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedMedia, setSelectedMedia] = useState<GalleryItemData | null>(null);
  const [mediaIndex, setMediaIndex] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const [fetchedItems, fetchedCategories] = await Promise.all([
        getGalleryItems(),
        getGalleryCategories(),
      ]);
      if (!cancelled) {
        setItems(fetchedItems);
        setCategories(fetchedCategories);
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      if (id === 'gallery' || id === 'transformations') return;
      if (id === 'services') {
        router.push('/services');
        return;
      }
      if (id === 'about') {
        router.push('/about');
        return;
      }
      if (id === 'configurator') {
        router.push('/configurator');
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

  const tabs = [
    { id: 'all', label: 'All Projects' },
    ...categories.map((c) => ({ id: c.value, label: c.title })),
  ];

  const filteredItems =
    activeTab === 'all'
      ? items
      : items.filter(
          (item) =>
            item.category === activeTab ||
            (activeTab === 'reels' && item.type === 'reel')
        );

  const openModal = (item: GalleryItemData) => {
    setSelectedMedia(item);
    setMediaIndex(0);
  };

  const getLightboxEntries = (item: GalleryItemData): LightboxEntry[] => {
    const entries: LightboxEntry[] = [];
    if (item.videoUrl) {
      entries.push({ kind: 'video', url: item.videoUrl });
    }
    if (item.galleryVideoUrls) {
      for (const v of item.galleryVideoUrls) {
        if (v && v !== item.videoUrl) entries.push({ kind: 'video', url: v });
      }
    }
    if (item.coverImageUrl && !item.videoUrl) {
      entries.push({ kind: 'image', url: item.coverImageUrl });
    }
    if (item.galleryImageUrls) {
      for (const img of item.galleryImageUrls) {
        if (img) entries.push({ kind: 'image', url: img });
      }
    }
    if (entries.length === 0 && item.coverImageUrl) {
      entries.push({ kind: 'image', url: item.coverImageUrl });
    }
    return entries;
  };

  const lightboxEntries = selectedMedia ? getLightboxEntries(selectedMedia) : [];
  const activeEntry = lightboxEntries[mediaIndex] || lightboxEntries[0];

  return (
    <div className="min-h-screen bg-void text-clinical flex flex-col">
      <Navigation onNavigate={handleNavigate} />

      <main className="flex-1 w-full pt-28 pb-20">
        {/* Gallery Hero Header */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-acid animate-pulse shadow-neon-sm" />
            <span className="font-tech text-xs tracking-[0.3em] text-acid uppercase font-semibold">
              Studio Archive &amp; Video Feeds
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black text-clinical tracking-tight uppercase max-w-4xl">
            TRANSFORMATION <span className="text-gradient">GALLERY</span>
          </h1>
          <p className="font-body text-base md:text-lg text-clinical/60 mt-4 max-w-2xl leading-relaxed">
            A curated visual vault of bespoke transformations, short video reels, and ceramic restorations completed inside our specialized studio cleanroom.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-3 custom-scrollbar">
            {tabs.map((cat) => {
              const isSelected = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-tech tracking-wider uppercase transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'border-acid bg-acid/15 text-acid shadow-neon-sm font-semibold'
                      : 'border-clinical/15 bg-tech/30 text-clinical/60 hover:text-clinical hover:border-clinical/30'
                  }`}
                >
                  {cat.id === 'reels' && <Film className="w-3.5 h-3.5 text-acid" />}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[4/3] rounded-2xl border border-clinical/10 bg-tech/15 animate-pulse"
                />
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="p-12 rounded-3xl border border-clinical/15 bg-tech/15 text-center">
              <p className="font-tech text-xs uppercase tracking-[0.2em] text-clinical/50">
                No gallery items found in Sanity Studio for this filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item) => {
                const isReel = item.type === 'reel';
                return (
                  <div
                    key={item._id || item.title}
                    onClick={() => openModal(item)}
                    className={`group relative rounded-2xl overflow-hidden border border-clinical/15 bg-void/80 hover:border-acid/60 hover:shadow-neon transition-all duration-500 cursor-pointer flex flex-col ${
                      isReel ? 'sm:row-span-2 aspect-[9/16]' : 'aspect-[4/3]'
                    }`}
                  >
                    {/* Media Poster or Muted Video */}
                    {item.coverImageUrl ? (
                      <img
                        src={item.coverImageUrl}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : item.videoUrl ? (
                      <video
                        src={item.videoUrl}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover object-center"
                      />
                    ) : null}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent opacity-90 group-hover:opacity-75 transition-opacity" />

                    {/* Top Badge */}
                    <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-void/80 backdrop-blur-md border border-clinical/20 font-tech text-[10px] tracking-wider uppercase text-acid flex items-center gap-1.5">
                        {isReel ? (
                          <Film className="w-3 h-3 text-acid" />
                        ) : (
                          <Camera className="w-3 h-3 text-clinical/70" />
                        )}
                        <span>
                          {isReel
                            ? `REEL${item.duration ? ` • ${item.duration}` : ''}`
                            : 'STUDIO STILL'}
                        </span>
                      </span>
                      {isReel && item.views && (
                        <span className="px-2 py-0.5 rounded-full bg-void/70 backdrop-blur-md border border-clinical/10 font-tech text-[9px] text-clinical/70">
                          {item.views}
                        </span>
                      )}
                    </div>

                    {/* Center Play Button for Reels */}
                    {isReel && (
                      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                        <div className="w-12 h-12 rounded-full bg-acid/90 text-void flex items-center justify-center shadow-neon group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </div>
                      </div>
                    )}

                    {/* Bottom Text */}
                    <div className="absolute bottom-0 inset-x-0 p-4 z-10 flex flex-col justify-end">
                      <span className="font-tech text-[10px] uppercase tracking-wider text-acid font-semibold mb-1">
                        {item.vehicle}
                      </span>
                      <h3 className="font-display text-sm font-bold text-clinical tracking-wide line-clamp-2 uppercase group-hover:text-acid transition-colors">
                        {item.title}
                      </h3>
                      {item.tag && (
                        <p className="font-tech text-[10px] text-clinical/50 tracking-wider mt-1 truncate">
                          {item.tag}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Media Preview Modal / Lightbox */}
        {selectedMedia && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-void/95 backdrop-blur-2xl p-4 sm:p-6 animate-in fade-in duration-300">
            <div className="relative w-full max-w-2xl bg-void border border-acid/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-clinical/10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-acid animate-pulse shadow-neon-sm" />
                  <span className="font-display text-xs font-bold uppercase text-clinical tracking-wider">
                    {selectedMedia.vehicle}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedMedia(null)}
                  className="w-8 h-8 rounded-full border border-clinical/15 flex items-center justify-center text-clinical/60 hover:text-acid hover:border-acid/40 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Media Body */}
              <div className="relative flex-1 overflow-hidden bg-void flex items-center justify-center min-h-[280px]">
                {activeEntry?.kind === 'video' ? (
                  <video
                    src={activeEntry.url}
                    poster={selectedMedia.coverImageUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full max-h-[55vh] object-contain"
                  />
                ) : activeEntry?.url ? (
                  <img
                    src={activeEntry.url}
                    alt={selectedMedia.title}
                    className="w-full max-h-[55vh] object-contain"
                  />
                ) : null}

                {lightboxEntries.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setMediaIndex(
                          (prev) =>
                            (prev - 1 + lightboxEntries.length) %
                            lightboxEntries.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-void/80 border border-clinical/20 text-clinical hover:text-acid hover:border-acid flex items-center justify-center cursor-pointer"
                      aria-label="Previous media"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() =>
                        setMediaIndex(
                          (prev) => (prev + 1) % lightboxEntries.length
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-void/80 border border-clinical/20 text-clinical hover:text-acid hover:border-acid flex items-center justify-center cursor-pointer"
                      aria-label="Next media"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Modal Footer / Info */}
              <div className="p-5 border-t border-clinical/10 space-y-3 bg-void/80">
                <div className="flex items-center justify-between">
                  <span className="font-tech text-xs text-acid font-semibold uppercase tracking-wider">
                    {selectedMedia.tag || selectedMedia.categoryLabel}
                  </span>
                  <span className="font-tech text-[10px] text-clinical/40 uppercase">
                    {lightboxEntries.length > 1
                      ? `${mediaIndex + 1} / ${lightboxEntries.length} Media`
                      : 'Hydro Concept Archive'}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-clinical uppercase">
                  {selectedMedia.title}
                </h3>
                {selectedMedia.description && (
                  <p className="font-body text-xs text-clinical/70 leading-relaxed">
                    {selectedMedia.description}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/configurator"
                    className="liquid-fill-btn px-5 py-2.5 rounded-xl bg-acid text-void font-display text-xs font-bold tracking-wider uppercase hover:bg-acid/90 transition-all shadow-neon flex items-center gap-2 cursor-pointer"
                  >
                    <span>Build This Spec in 3D</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    onClick={() => setSelectedMedia(null)}
                    className="px-4 py-2 rounded-xl border border-clinical/15 text-clinical/60 hover:text-clinical text-xs font-tech tracking-wider uppercase cursor-pointer"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
