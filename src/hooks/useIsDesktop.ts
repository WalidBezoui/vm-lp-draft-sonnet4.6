import { useState, useEffect } from 'react';

/**
 * Single source of truth for the desktop breakpoint (1024px).
 *
 * Must match the `max-width: 1023px` guard on #mobile-sticky-cta and the
 * `lg:` Tailwind breakpoint, otherwise the mobile sticky CTA and the nav CTA
 * can both be visible at the same time.
 *
 * Reads synchronously on first render so desktop visitors never see a frame
 * of the mobile layout, and listens via matchMedia (cheaper than resize).
 */
const QUERY = '(min-width: 1024px)';

export function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(QUERY).matches;
  });

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return isDesktop;
}
