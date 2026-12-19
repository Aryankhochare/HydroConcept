"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Play, ChevronLeft, ChevronRight, Volume2, Film } from 'lucide-react';
import { getReels, ReelItemData } from '@/sanity/lib/fetchers';
import { FALLBACK_REELS } from '@/lib/studio-fallbacks';

export default function ReelsCylinderGallerySection() {
  const [reels, setReels] = useState<ReelItemData[]>(FALLBACK_REELS);
  const [loading, setLoading] = useState<boolean>(false);
  const [rotation, setRotation] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [startX, setStartX] = useState<number>(0);
  const [currentRotation, setCurrentRotation] = useState<number>(0);
  const [activeReelModal, setActiveReelModal] = useState<ReelItemData | null>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const data = await getReels();
      if (!cancelled) {
        setReels(data);
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalCards = Math.max(1, reels.length);
  const angleStep = 360 / totalCards;
  const radius = 300;

  useEffect(() => {
    if (!autoRotate || isDragging || activeReelModal || reels.length === 0) return;

    const interval = setInterval(() => {
      setRotation((prev) => prev - 0.25);
    }, 30);

    return () => clearInterval(interval);
  }, [autoRotate, isDragging, activeReelModal, reels.length]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setCurrentRotation(rotation);
    setAutoRotate(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    setRotation(currentRotation + deltaX * 0.35);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setCurrentRotation(rotation);
    setAutoRotate(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - startX;
    setRotation(currentRotation + deltaX * 0.45);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    setAutoRotate(false);
    const delta = e.deltaX !== 0 ? e.deltaX : e.deltaY;
    setRotation((prev) => prev - delta * 0.15);
  };

  const rotateTo = (index: number) => {
    setAutoRotate(false);
    const targetAngle = -index * angleStep;
    setRotation(targetAngle);
  };

  const handlePrev = () => {
    setAutoRotate(false);
    setRotation((prev) => prev + angleStep);
  };

  const handleNext = () => {
    setAutoRotate(false);
    setRotation((prev) => prev - angleStep);
  };

  return (
    <section
      id="reels-showcase"
      className="relative w-full py-10 md:py-14 bg-void border-t border-tech/20 overflow-hidden select-none"
      onWheel={handleWheel}
      onMouseEnter={() => setAutoRotate(false)}
      onMouseLeave={() => !isDragging && setAutoRotate(true)}
    >
      {/* Background radial atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-acid/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-acid animate-pulse shadow-neon-sm" />
            <span className="font-tech text-xs tracking-[0.25em] text-acid uppercase font-semibold">
              Behind The Scenes &amp; Live Feeds
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-clinical tracking-tight uppercase">
            STUDIO <span className="text-gradient">REELS SHOWCASE</span>
          </h2>
          <p className="font-body text-sm text-clinical/60 mt-2 max-w-xl">
            Scroll, drag or click to rotate through our high-octane 3D transformation reels. Real machines, real transformations, zero filters.
          </p>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            className="w-11 h-11 rounded-xl border border-clinical/15 bg-tech/40 hover:border-acid/60 hover:bg-acid/10 text-clinical hover:text-acid flex items-center justify-center transition-all duration-300 shadow-lg cursor-pointer"
            title="Rotate Left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="w-11 h-11 rounded-xl border border-clinical/15 bg-tech/40 hover:border-acid/60 hover:bg-acid/10 text-clinical hover:text-acid flex items-center justify-center transition-all duration-300 shadow-lg cursor-pointer"
            title="Rotate Right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 3D Cylindrical Carousel Viewport */}
      {loading ? (
        <div className="relative w-full h-[400px] flex items-center justify-center">
          <div className="w-[180px] h-[300px] rounded-2xl border border-clinical/15 bg-tech/20 animate-pulse" />
        </div>
      ) : reels.length === 0 ? (
        <div className="relative max-w-3xl mx-auto px-6 py-16 text-center border border-tech/30 bg-tech/10 rounded-2xl my-6">
          <p className="font-tech text-xs tracking-[0.2em] uppercase text-clinical/50">
            Studio reels will appear here once uploaded in Sanity Studio.
          </p>
        </div>
      ) : (
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className={`relative w-full h-[400px] flex items-center justify-center cursor-grab ${
            isDragging ? 'cursor-grabbing' : ''
          }`}
          style={{
            perspective: '1300px',
            perspectiveOrigin: '50% 50%',
          }}
        >
          {/* 3D Rotating Cylinder */}
          <div
            className="relative w-[180px] h-[300px]"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateY(${rotation}deg)`,
              transition: isDragging ? 'none' : 'transform 0.2s ease-out',
            }}
          >
            {reels.map((item, index) => {
              const cardAngle = index * angleStep;
              const netAngle = ((cardAngle + (rotation % 360) + 540) % 360) - 180;
              const isFacingFront = Math.abs(netAngle) < 30;
              const opacity = Math.max(0.25, Math.cos((netAngle * Math.PI) / 180));

              return (
                <div
                  key={item._id || item.title}
                  onClick={() => {
                    if (isFacingFront) {
                      setActiveReelModal(item);
                    } else {
                      rotateTo(index);
                    }
                  }}
                  className={`absolute inset-0 rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer shadow-2xl backdrop-blur-md bg-void/90 ${
                    isFacingFront
                      ? 'border-acid shadow-neon scale-105'
                      : 'border-clinical/15 hover:border-acid/40'
                  }`}
                  style={{
                    transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                    backfaceVisibility: 'hidden',
                    opacity: opacity,
                  }}
                >
                  {/* Background Poster Image or Muted Video */}
                  {item.posterImageUrl ? (
                    <img
                      src={item.posterImageUrl}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500"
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

                  {/* Dark Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />

                  {/* Reel Badge (Top) */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-void/80 backdrop-blur-md border border-acid/40">
                      <Film className="w-3 h-3 text-acid" />
                      <span className="font-tech text-[10px] font-bold tracking-wider text-acid uppercase">
                        REEL{item.duration ? ` • ${item.duration}` : ''}
                      </span>
                    </div>
                    {item.views && (
                      <div className="px-2 py-0.5 rounded-full bg-void/70 backdrop-blur-md border border-clinical/10 font-tech text-[10px] text-clinical/70">
                        {item.views}
                      </div>
                    )}
                  </div>

                  {/* Center Play Button Icon */}
                  <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isFacingFront
                          ? 'bg-acid text-void shadow-neon scale-110'
                          : 'bg-void/80 text-clinical/60 border border-clinical/20'
                      }`}
                    >
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                  </div>

                  {/* Bottom Metadata */}
                  <div className="absolute bottom-0 inset-x-0 p-4 z-10 flex flex-col justify-end">
                    <span className="font-tech text-[10px] uppercase tracking-wider text-acid font-semibold mb-1">
                      {item.vehicle}
                    </span>
                    <h3 className="font-display text-sm font-bold text-clinical tracking-wide line-clamp-2 uppercase">
                      {item.title}
                    </h3>
                    {item.service && (
                      <p className="font-tech text-[10px] text-clinical/50 tracking-wider mt-1 truncate">
                        {item.service}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* User Instruction Pill */}
      <div className="relative z-10 flex items-center justify-center gap-2 mt-2">
        <span className="font-tech text-xs tracking-[0.2em] text-clinical/40 uppercase">
          Drag horizontally or use arrow buttons to explore reels
        </span>
      </div>

      {/* Reel Preview Modal */}
      {activeReelModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-void/90 backdrop-blur-xl p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-md bg-void border border-acid/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            {/* Modal Reel Header */}
            <div className="flex items-center justify-between p-4 border-b border-clinical/10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-acid animate-pulse shadow-neon-sm" />
                <span className="font-display text-xs font-bold uppercase text-clinical tracking-wider">
                  {activeReelModal.vehicle}
                </span>
              </div>
              <button
                onClick={() => setActiveReelModal(null)}
                className="w-8 h-8 rounded-full border border-clinical/15 flex items-center justify-center text-clinical/60 hover:text-acid hover:border-acid/40 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Reel Player Frame (Vertical 9:16) */}
            <div className="relative aspect-[9/16] max-h-[540px] bg-void overflow-hidden flex items-center justify-center">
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
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-black/30 pointer-events-none" />

                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 rounded-full bg-acid/90 text-void flex items-center justify-center shadow-neon">
                      <Play className="w-7 h-7 fill-current ml-1" />
                    </div>
                  </div>

                  {activeReelModal.sound && (
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-void/80 backdrop-blur-md border border-clinical/20 text-clinical/80 font-tech text-[10px]">
                      <Volume2 className="w-3.5 h-3.5 text-acid" />
                      <span>{activeReelModal.sound}</span>
                    </div>
                  )}

                  <div className="absolute bottom-0 inset-x-0 p-5 z-10 space-y-2">
                    {activeReelModal.service && (
                      <span className="font-tech text-xs text-acid font-semibold uppercase tracking-wider block">
                        {activeReelModal.service}
                      </span>
                    )}
                    <h4 className="font-display text-base font-bold text-clinical uppercase">
                      {activeReelModal.title}
                    </h4>
                    {activeReelModal.description && (
                      <p className="font-body text-xs text-clinical/70 leading-relaxed">
                        {activeReelModal.description}
                      </p>
                    )}
                    <div className="pt-2 flex items-center justify-between text-clinical/40 font-tech text-[10px]">
                      <span>{activeReelModal.views ? `${activeReelModal.views} Views` : ''}</span>
                      <span className="text-acid">Add video file in Sanity Studio</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {activeReelModal.videoUrl && (
              <div className="p-4 border-t border-clinical/10 space-y-1 bg-void/95">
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
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
