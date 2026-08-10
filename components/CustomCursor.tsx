"use client";
import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);
  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      const lerp = 0.15;
      posRef.current.x += (targetRef.current.x - posRef.current.x) * lerp;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * lerp;

      if (cursor) {
        cursor.style.transform = `translate(${posRef.current.x - 10}px, ${posRef.current.y - 10}px)`;
      }

      trailRefs.current.forEach((trail, i) => {
        if (!trail) return;
        const delay = (i + 1) * 0.08;
        const trailX = posRef.current.x - (posRef.current.x - targetRef.current.x) * delay;
        const trailY = posRef.current.y - (posRef.current.y - targetRef.current.y) * delay;
        const opacity = 0.3 - i * 0.06;
        const size = 8 - i * 1.5;
        trail.style.transform = `translate(${trailX - size / 2}px, ${trailY - size / 2}px)`;
        trail.style.opacity = String(opacity);
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{ willChange: 'transform' }}
      >
        <div
          className="w-5 h-5 rounded-full border-2 border-acid"
          style={{
            boxShadow: '0 0 10px rgba(200, 255, 46, 0.6), 0 0 20px rgba(200, 255, 46, 0.3), inset 0 0 10px rgba(200, 255, 46, 0.2)',
            transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </div>
      {Array.from({ length: 5 }).map((_, i) => {
        const size = 8 - i * 1.5;
        return (
          <div
            key={i}
            ref={(el) => {
              if (el) trailRefs.current[i] = el;
            }}
            className="fixed top-0 left-0 pointer-events-none z-[9998]"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              willChange: 'transform',
            }}
          >
            <div
              className="w-full h-full rounded-full bg-acid"
              style={{
                filter: 'blur(2px)',
              }}
            />
          </div>
        );
      })}
    </>
  );
}