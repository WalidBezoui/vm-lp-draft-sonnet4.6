import React, { useEffect, useRef } from 'react';

/**
 * Writes the scroll position straight to the DOM via a rAF-batched style
 * update. The previous version called setState on every scroll event, which
 * re-rendered the component (and forced a layout read for scrollHeight)
 * dozens of times per second.
 */
export const ScrollProgressLine: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let total = 0;

    const measure = () => {
      total = document.documentElement.scrollHeight - window.innerHeight;
    };

    const paint = () => {
      raf = 0;
      if (total <= 0) return;
      const pct = Math.min(100, Math.max(0, (window.scrollY / total) * 100));
      el.style.transform = `scaleX(${(pct / 100).toFixed(4)})`;
      el.setAttribute('aria-valuenow', String(Math.round(pct)));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const onResize = () => { measure(); onScroll(); };

    measure();
    paint();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    // The page height changes as GSAP pins/unpins sections.
    const ro = new ResizeObserver(onResize);
    ro.observe(document.documentElement);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      id="scroll-progress-line"
      role="progressbar"
      aria-valuenow={0}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Page scroll progress"
    />
  );
};
