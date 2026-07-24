import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Desktop-only cursor ring.
 *
 * Previously this ran a permanent rAF loop (even while the mouse was still),
 * called `closest()` on every mousemove, and drove a React state update to
 * resize the ring. It now:
 *   - runs a single mousemove listener that only records coordinates
 *   - schedules one rAF per moved frame, then stops
 *   - writes transform + class directly, so React never re-renders
 *   - bails out entirely on coarse pointers / reduced motion
 */
export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    if (reducedMotion) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let x = -100;
    let y = -100;
    let raf = 0;
    let hovering = false;
    let lastTarget: Element | null = null;

    const paint = () => {
      raf = 0;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;

      // Only re-query the interactive ancestor when the event target changes.
      const target = e.target as Element | null;
      if (target !== lastTarget) {
        lastTarget = target;
        const hit = target?.closest('button, a, [role="button"]') ?? null;
        const next = hit !== null;
        if (next !== hovering) {
          hovering = next;
          cursor.classList.toggle('is-hover', hovering);
        }
      }

      if (!raf) raf = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      x = -100;
      y = -100;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    cursor.classList.add('is-active');
    document.body.classList.add('has-custom-cursor');

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
      cursor.classList.remove('is-active');
      document.body.classList.remove('has-custom-cursor');
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />;
};
