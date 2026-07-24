import React, { useState, useEffect } from 'react';
import { useIsDesktop } from '../../hooks/useIsDesktop';

interface MobileStickyCTAProps {
  label: string;
}

export const MobileStickyCTA: React.FC<MobileStickyCTAProps> = ({ label }) => {
  const [visible, setVisible] = useState(false);
  const isDesktop = useIsDesktop();

  useEffect(() => {
    if (isDesktop) {
      setVisible(false);
      return;
    }

    const hero = document.getElementById('hero');
    const closing = document.getElementById('closing');
    if (!hero) return;

    let pastHero = false;
    let atClosing = false;
    const sync = () => setVisible(pastHero && !atClosing);

    const heroObs = new IntersectionObserver(
      ([entry]) => { pastHero = !entry.isIntersecting; sync(); },
      { threshold: 0.1 }
    );
    heroObs.observe(hero);

    // Hide the bar once the real closing CTA is on screen — otherwise the
    // same action is duplicated within a single viewport.
    let closingObs: IntersectionObserver | undefined;
    if (closing) {
      closingObs = new IntersectionObserver(
        ([entry]) => { atClosing = entry.isIntersecting; sync(); },
        { threshold: 0.25 }
      );
      closingObs.observe(closing);
    }

    return () => {
      heroObs.disconnect();
      closingObs?.disconnect();
    };
  }, [isDesktop]);

  // Reserve space at the bottom of the page so the bar never covers content.
  useEffect(() => {
    document.body.classList.toggle('has-sticky-cta', visible);
    return () => document.body.classList.remove('has-sticky-cta');
  }, [visible]);

  if (isDesktop) return null;

  return (
    <div
      id="mobile-sticky-cta"
      className={visible ? 'visible' : ''}
      inert={!visible}
    >
      <a href="#closing" className="btn-primary flex-1 text-center justify-center">
        {label}
      </a>
    </div>
  );
};
