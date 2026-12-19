"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import {
  Play,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  X,
  MoveHorizontal,
} from 'lucide-react';
import { getReels, ReelItemData } from '@/sanity/lib/fetchers';
import { FALLBACK_REELS } from '@/lib/studio-fallbacks';

const AUTO_ADVANCE_MS = 4800;
const DRAG_CLICK_THRESHOLD_PX = 6;
const WHEEL_SNAP_DELAY_MS = 140;
const MAX_HOMEPAGE_REELS = 10;

function getWrappedOffset(index: number, current: number, total: number): number {
  if (total <= 0) return 0;
  let offset = (index - current) % total;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

function getPositiveMod(value: number, mod: number): number {
  if (mod <= 0) return 0;
  return ((value % mod) + mod) % mod;
}

export default function ReelsCylinderGallerySection() {
  const [reels, setReels] = useState<ReelItemData[]>(FALLBACK_REELS.slice(0, MAX_HOMEPAGE_REELS));
  const [loading, setLoading] = useState<boolean>(false);

  // Continuous virtual index so infinite looping always takes the shortest path
  const [virtualIndex, setVirtualIndex] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isWheelScrolling, setIsWheelScrolling] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [activeReelModal, setActiveReelModal] = useState<ReelItemData | null>(null);
  const [stageWidth, setStageWidth] = useState<number>(1280);

  const stageRef = useRef<HTMLDivElement>(null);
  const virtualIndexRef = useRef<number>(0);
  const wheelSnapTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    startIndex: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    moved: boolean;
    lockedAxis: 'x' | 'y' | null;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startIndex: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    moved: false,
    lockedAxis: null,
  });

  useEffect(() => {
    virtualIndexRef.current = virtualIndex;
  }, [virtualIndex]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const data = await getReels();
      if (!cancelled) {
        setReels(data.slice(0, MAX_HOMEPAGE_REELS));
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  // Track responsive stage width so the arc always fills available viewport width
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      setStageWidth(el.clientWidth || window.innerWidth);
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const totalCards = Math.max(1, reels.length);
  const activeIndex = getPositiveMod(Math.round(virtualIndex), totalCards);
  const activeReel = reels[activeIndex];

  // Responsive card geometry tuned to fill desktop/ultrawide screens cleanly
  const isMobile = stageWidth < 640;
  const isTablet = stageWidth >= 640 && stageWidth < 1024;
  const isWide = stageWidth >= 1440;

  const cardWidth = isMobile ? 224 : isTablet ? 252 : isWide ? 300 : 276;
  const cardHeight = isMobile ? 388 : isTablet ? 428 : isWide ? 500 : 464;
  const step1 = isMobile
    ? Math.max(185, stageWidth * 0.48)
    : isTablet
      ? Math.max(230, stageWidth * 0.3)
      : Math.min(cardWidth * 1.12, Math.max(cardWidth * 0.96, stageWidth * 0.215));
  const step2 = isMobile
    ? step1 * 0.8
    : isTablet
      ? step1 * 0.86
      : Math.min(cardWidth * 0.94, Math.max(cardWidth * 0.82, stageWidth * 0.175));
  const dragPxPerCard = Math.max(160, cardWidth * 0.88);
  const stageHeight = cardHeight + (isMobile ? 48 : 72);

  // Smooth step-based auto-advance (pauses on hover, drag, wheel, or open modal)
  useEffect(() => {
    if (
      isHovered ||
      isDragging ||
      isWheelScrolling ||
      activeReelModal ||
      reels.length <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setVirtualIndex((prev) => Math.round(prev) + 1);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isHovered, isDragging, isWheelScrolling, activeReelModal, reels.length]);

  // Native non-passive wheel listener:
  // ONLY capture horizontal wheel/trackpad gestures (or Shift + vertical wheel).
  // Normal vertical page scrolling passes straight through untouched!
  useEffect(() => {
    const el = stageRef.current;
    if (!el || reels.length <= 1) return;

    const handleNativeWheel = (e: WheelEvent) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const isHorizontalIntent = absX > absY && absX > 1;
      const isShiftWheel = e.shiftKey && absY > 1;

      if (!isHorizontalIntent && !isShiftWheel) {
        // Let vertical page scroll work normally without fighting the carousel
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      const rawDelta = isHorizontalIntent ? e.deltaX : e.deltaY;
      // Normalize line-mode wheel deltas (Firefox/mice) to pixels
      const normalizedDelta = e.deltaMode === 1 ? rawDelta * 32 : rawDelta;
      const deltaIndex = Math.max(-0.45, Math.min(0.45, normalizedDelta / (dragPxPerCard * 1.45)));

      setIsWheelScrolling(true);
      setVirtualIndex((prev) => prev + deltaIndex);

      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
      wheelSnapTimerRef.current = window.setTimeout(() => {
        setVirtualIndex((prev) => Math.round(prev));
        setIsWheelScrolling(false);
        wheelSnapTimerRef.current = null;
      }, WHEEL_SNAP_DELAY_MS);
    };

    el.addEventListener('wheel', handleNativeWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleNativeWheel);
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
    };
  }, [dragPxPerCard, reels.length]);

  // Lock body scroll & handle Escape key while modal is open
  useEffect(() => {
    if (!activeReelModal) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveReelModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeReelModal]);

  const handlePrev = useCallback(() => {
    setVirtualIndex((prev) => Math.round(prev) - 1);
  }, []);

  const handleNext = useCallback(() => {
    setVirtualIndex((prev) => Math.round(prev) + 1);
  }, []);

  const rotateTo = useCallback(
    (targetIndex: number) => {
      setVirtualIndex((prev) => {
        const rounded = Math.round(prev);
        const diff = getWrappedOffset(targetIndex, rounded, totalCards);
        return rounded + diff;
      });
    },
    [totalCards]
  );

  // Unified pointer dragging with axis locking so vertical touch scroll still works naturally
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startIndex: virtualIndexRef.current,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      moved: false,
      lockedAxis: e.pointerType === 'mouse' ? 'x' : null,
    };

    if (e.pointerType === 'mouse') {
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    // On touch devices, decide whether user intends vertical scroll or horizontal swipe
    if (state.lockedAxis === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        state.active = false;
        state.pointerId = null;
        return;
      }
      state.lockedAxis = 'x';
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }

    if (Math.abs(dx) > DRAG_CLICK_THRESHOLD_PX) {
      state.moved = true;
    }

    const now = performance.now();
    const dt = Math.max(8, now - state.lastTime);
    state.velocityX = (e.clientX - state.lastX) / dt;
    state.lastX = e.clientX;
    state.lastTime = now;

    setVirtualIndex(state.startIndex - dx / dragPxPerCard);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    if (state.lockedAxis === 'x' && e.currentTarget.hasPointerCapture(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore release errors
      }
    }

    const wasDragging = state.moved;
    const momentum = Math.max(-1.2, Math.min(1.2, -state.velocityX * 0.45));
    const current = virtualIndexRef.current;

    state.active = false;
    state.pointerId = null;
    state.lockedAxis = null;
    setIsDragging(false);

    if (wasDragging) {
      const snapped = Math.round(current + momentum);
      setVirtualIndex(snapped);
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (activeReel) {
        e.preventDefault();
        setActiveReelModal(activeReel);
      }
    }
  };

  const getCardStyle = (offset: number): React.CSSProperties => {
    const abs = Math.abs(offset);
    const sign = offset < 0 ? -1 : 1;

    let translateX = 0;
    let translateZ = 0;
    let rotateY = 0;
    let scale = 1;
    let opacity = 1;
    let blur = 0;

    if (abs <= 1) {
      translateX = sign * abs * step1;
      translateZ = -abs * (isMobile ? 95 : 115);
      rotateY = sign * abs * (isMobile ? 16 : 20);
      scale = 1 - abs * (isMobile ? 0.14 : 0.13);
      opacity = 1 - abs * (isMobile ? 0.34 : 0.2);
      blur = abs * 0.4;
    } else if (abs <= 2) {
      const t = abs - 1;
      translateX = sign * (step1 + t * step2);
      translateZ = -(isMobile ? 95 : 115) - t * (isMobile ? 110 : 120);
      rotateY = sign * ((isMobile ? 16 : 20) + t * 10);
      scale = (isMobile ? 0.86 : 0.87) - t * 0.14;
      opacity = (isMobile ? 0.66 : 0.8) - t * (isMobile ? 0.56 : 0.3);
      blur = 0.4 + t * 1.1;
    } else {
      const t = Math.min(1, abs - 2);
      translateX = sign * (step1 + step2 + t * step2 * 0.65);
      translateZ = -(isMobile ? 205 : 235) - t * 110;
      rotateY = sign * (isMobile ? 26 : 30);
      scale = Math.max(0.58, (isMobile ? 0.72 : 0.73) - t * 0.14);
      opacity = Math.max(0, (isMobile ? 0.1 : 0.5) * (1 - t / 0.75));
      blur = 1.5 + t * 1.5;
    }

    const zIndex = Math.round(100 - abs * 20);

    return {
      width: `${cardWidth}px`,
      height: `${cardHeight}px`,
      transform: `translate(-50%, -50%) translate3d(${translateX.toFixed(1)}px, 0px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
      opacity: opacity,
      zIndex,
      filter: blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : 'none',
      pointerEvents: abs > 2.25 || opacity <= 0.05 ? 'none' : 'auto',
      transition:
        isDragging || isWheelScrolling
          ? 'none'
          : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease, filter 0.5s ease, border-color 0.35s ease, box-shadow 0.35s ease',
      willChange: 'transform, opacity',
    };
  };

  return (
    <section
      id="reels-showcase"
      className="relative w-full py-12 md:py-16 lg:py-20 bg-void border-t border-tech/20 overflow-hidden select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Wide atmospheric backdrop glows filling the full canvas */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] max-w-[95vw] h-[520px] bg-acid/[0.06] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-acid/10 to-transparent pointer-events-none" />

      {/* Section Header */}
      <div className="relative z-20 w-full px-6 md:px-12 mb-6 md:mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-acid animate-pulse shadow-neon-sm" />
            <span className="font-tech text-xs tracking-[0.25em] text-acid uppercase font-semibold">
              Behind The Scenes &amp; Live Feeds
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-clinical tracking-tight uppercase">
            STUDIO <span className="text-gradient">REELS SHOWCASE</span>
          </h2>
          <p className="font-body text-sm text-clinical/60 mt-2 max-w-xl">
            Drag, swipe sideways, or use the arrows to rotate through our 3D transformation reels. Real machines, real transformations, zero filters.
          </p>
        </div>

        {/* Counter & Top Controls */}
        <div className="flex items-center gap-4">
          {reels.length > 0 && (
            <div className="hidden sm:flex items-baseline gap-1 font-tech tracking-widest">
              <span className="text-xl font-bold text-acid tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-xs text-clinical/35">/</span>
              <span className="text-xs text-clinical/50 tabular-nums">
                {String(totalCards).padStart(2, '0')}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              disabled={reels.length <= 1}
              aria-label="Previous reel"
              className="w-11 h-11 rounded-xl border border-clinical/15 bg-tech/50 hover:border-acid/60 hover:bg-acid/10 text-clinical hover:text-acid disabled:opacity-40 flex items-center justify-center transition-all duration-300 shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={reels.length <= 1}
              aria-label="Next reel"
              className="w-11 h-11 rounded-xl border border-clinical/15 bg-tech/50 hover:border-acid/60 hover:bg-acid/10 text-clinical hover:text-acid disabled:opacity-40 flex items-center justify-center transition-all duration-300 shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Panoramic 3D Coverflow Stage */}
      {loading ? (
        <div
          className="relative w-full flex items-center justify-center gap-6 px-6"
          style={{ height: `${stageHeight}px` }}
        >
          <div
            className="hidden lg:block rounded-2xl border border-clinical/10 bg-tech/15 animate-pulse scale-75 opacity-40"
            style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}
          />
          <div
            className="hidden sm:block rounded-2xl border border-clinical/15 bg-tech/20 animate-pulse scale-90 opacity-60"
            style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}
          />
          <div
            className="rounded-2xl border border-acid/30 bg-tech/30 animate-pulse"
            style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}
          />
          <div
            className="hidden sm:block rounded-2xl border border-clinical/15 bg-tech/20 animate-pulse scale-90 opacity-60"
            style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}
          />
          <div
            className="hidden lg:block rounded-2xl border border-clinical/10 bg-tech/15 animate-pulse scale-75 opacity-40"
            style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}
          />
        </div>
      ) : reels.length === 0 ? (
        <div className="relative max-w-3xl mx-auto px-6 py-16 text-center border border-tech/30 bg-tech/10 rounded-2xl my-6">
          <p className="font-tech text-xs tracking-[0.2em] uppercase text-clinical/50">
            Studio reels will appear here once uploaded in Sanity Studio.
          </p>
        </div>
      ) : (
        <div className="relative w-full">
          {/* Soft edge vignette fades blend outer cards seamlessly into viewport sides */}
          <div className="hidden md:block absolute inset-y-0 left-0 w-24 lg:w-44 bg-gradient-to-r from-void via-void/70 to-transparent z-[120] pointer-events-none" />
          <div className="hidden md:block absolute inset-y-0 right-0 w-24 lg:w-44 bg-gradient-to-l from-void via-void/70 to-transparent z-[120] pointer-events-none" />

          {/* Floating flank arrow buttons for wide desktop screens */}
          {reels.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Rotate reels left"
                className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-[130] w-12 h-12 rounded-full border border-clinical/20 bg-void/75 backdrop-blur-md hover:border-acid hover:bg-acid/15 text-clinical hover:text-acid items-center justify-center transition-all duration-300 shadow-2xl cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Rotate reels right"
                className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-[130] w-12 h-12 rounded-full border border-clinical/20 bg-void/75 backdrop-blur-md hover:border-acid hover:bg-acid/15 text-clinical hover:text-acid items-center justify-center transition-all duration-300 shadow-2xl cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            ref={stageRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Studio Reels Showcase"
            tabIndex={0}
            onKeyDown={handleStageKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            className={`relative w-full overflow-hidden outline-none focus-visible:ring-1 focus-visible:ring-acid/50 ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            style={{
              height: `${stageHeight}px`,
              perspective: '1500px',
              perspectiveOrigin: '50% 50%',
              transformStyle: 'preserve-3d',
              touchAction: 'pan-y',
            }}
          >
            {reels.map((item, index) => {
              const offset = getWrappedOffset(index, virtualIndex, totalCards);
              const absOffset = Math.abs(offset);
              const isFacingFront = absOffset < 0.35;

              return (
                <article
                  key={item._id || item.title}
                  onClick={() => {
                    if (dragStateRef.current.moved) return;
                    if (isFacingFront) {
                      setActiveReelModal(item);
                    } else {
                      rotateTo(index);
                    }
                  }}
                  className={`absolute top-1/2 left-1/2 rounded-3xl overflow-hidden border bg-tech/40 shadow-2xl group ${
                    isFacingFront
                      ? 'border-acid shadow-[0_0_45px_rgba(200,255,46,0.32),0_20px_60px_rgba(0,0,0,0.85)]'
                      : 'border-clinical/15 hover:border-acid/45 shadow-[0_20px_50px_rgba(0,0,0,0.75)]'
                  }`}
                  style={getCardStyle(offset)}
                >
                  {/* Background Poster Image or Muted Video */}
                  {item.posterImageUrl ? (
                    <img
                      src={item.posterImageUrl}
                      alt={item.title}
                      draggable={false}
                      className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ${
                        isFacingFront ? 'group-hover:scale-105' : ''
                      }`}
                    />
                  ) : item.videoUrl ? (
                    <video
                      src={item.videoUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-tech via-void to-tech/70" />
                  )}

                  {/* Subtle Vignette for Play Button Contrast */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isFacingFront
                        ? 'bg-void/15 group-hover:bg-void/5'
                        : 'bg-void/45'
                    }`}
                  />

                  {/* Center Play Button Icon (Only overlay on card) */}
                  <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                    <div
                      className={`rounded-full flex items-center justify-center transition-all duration-300 ${
                        isFacingFront
                          ? 'w-16 h-16 md:w-[72px] md:h-[72px] bg-acid text-void shadow-neon group-hover:scale-110'
                          : 'w-12 h-12 md:w-14 md:h-14 bg-void/70 text-clinical/80 border border-clinical/25 backdrop-blur-sm'
                      }`}
                    >
                      <Play className={`${isFacingFront ? 'w-7 h-7' : 'w-5 h-5'} fill-current ml-0.5`} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Reel Progress & Quick Action Strip */}
      {reels.length > 0 && (
        <div className="relative z-20 w-full px-6 md:px-12 mt-4 flex flex-col items-center gap-4">
          {/* Interactive Dot / Segment Pagination */}
          {reels.length > 1 && (
            <div className="flex items-center gap-2" role="tablist" aria-label="Select reel">
              {reels.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item._id || item.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View reel ${idx + 1}: ${item.title}`}
                    onClick={() => rotateTo(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-10 bg-acid shadow-neon-sm'
                        : 'w-2.5 bg-clinical/20 hover:bg-clinical/45'
                    }`}
                  />
                );
              })}
            </div>
          )}

          {/* Subtle Hint + Watch CTA */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-clinical/10">
            <div className="flex items-center gap-2 text-clinical/45">
              <MoveHorizontal className="w-3.5 h-3.5 text-acid/70" />
              <span className="font-tech text-[11px] tracking-[0.18em] uppercase">
                Drag, swipe sideways, or press arrow keys to explore
              </span>
            </div>

            <Link
              href="/gallery"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-acid/45 bg-acid/10 hover:bg-acid hover:text-void text-acid font-tech text-[11px] font-bold tracking-[0.18em] uppercase transition-all duration-300 shadow-neon-sm cursor-pointer"
            >
              <span>See All Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Reel Preview Modal */}
      {activeReelModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReelModal.title}
          onClick={() => setActiveReelModal(null)}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-void/90 backdrop-blur-xl p-4 animate-in fade-in duration-300"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-void border border-acid/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
          >
            {/* Modal Reel Header */}
            <div className="flex items-center justify-between p-4 border-b border-clinical/10 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-acid animate-pulse shadow-neon-sm shrink-0" />
                <span className="font-display text-xs font-bold uppercase text-clinical tracking-wider truncate">
                  {activeReelModal.vehicle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveReelModal(null)}
                aria-label="Close reel preview"
                className="w-8 h-8 rounded-full border border-clinical/15 flex items-center justify-center text-clinical/60 hover:text-acid hover:border-acid/40 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Reel Player Frame (Vertical 9:16) */}
            <div className="relative aspect-[9/16] max-h-[60vh] bg-void overflow-hidden flex items-center justify-center">
              {activeReelModal.videoUrl ? (
                <video
                  src={activeReelModal.videoUrl}
                  poster={activeReelModal.posterImageUrl}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  {activeReelModal.posterImageUrl && (
                    <img
                      src={activeReelModal.posterImageUrl}
                      alt={activeReelModal.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-void/20 pointer-events-none" />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 rounded-full bg-acid/90 text-void flex items-center justify-center shadow-neon">
                      <Play className="w-7 h-7 fill-current ml-1" />
                    </div>
                  </div>
                </>
              )}
            </div>

            {(activeReelModal.title || activeReelModal.service || activeReelModal.description || !activeReelModal.videoUrl) && (
              <div className="p-4 border-t border-clinical/10 space-y-1 bg-void/95 shrink-0">
                {activeReelModal.service && (
                  <span className="font-tech text-[10px] text-acid font-semibold uppercase tracking-wider block">
                    {activeReelModal.service}
                  </span>
                )}
                <h4 className="font-display text-sm font-bold text-clinical uppercase">
                  {activeReelModal.title}
                </h4>
                {activeReelModal.description && (
                  <p className="font-body text-xs text-clinical/70 leading-relaxed">
                    {activeReelModal.description}
                  </p>
                )}
                {!activeReelModal.videoUrl && (
                  <p className="font-tech text-[10px] text-acid/80 pt-1">
                    Add video file in Sanity Studio
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
