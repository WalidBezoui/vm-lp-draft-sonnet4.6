import React, { useState, useEffect } from 'react';
import { VerificationSeal } from '../core/VerificationSeal';

interface NavProps {
  lang: 'en' | 'fr';
  onLangToggle: () => void;
  t: (key: string) => string;
}

export const Nav: React.FC<NavProps> = ({ lang, onLangToggle, t }) => {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setSolid(window.scrollY > 80);
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <nav
      className={`site-nav ${solid ? 'nav-solid' : ''}`}
      aria-label="Main navigation"
    >
      {/* Logo */}
      <a
        href="#hero"
        className="flex items-center gap-2.5"
        style={{ textDecoration: 'none', minWidth: 0 }}
        aria-label="VibeMatch — home"
      >
        <VerificationSeal size={28} state="verified" />
        <span
          style={{
            fontFamily: 'Outfit, system-ui, sans-serif',
            fontWeight: 600,
            fontSize: '1rem',
            color: 'var(--ink)',
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
          }}
        >
          VibeMatch
        </span>
      </a>

      {/* Right: lang toggle + CTA */}
      <div className="flex items-center gap-3">
        <button
          className="lang-toggle"
          onClick={onLangToggle}
          aria-label={`Switch to ${lang === 'en' ? 'French' : 'English'}`}
          title={`Switch to ${lang === 'en' ? 'Français' : 'English'}`}
        >
          {t('nav.lang')}
        </button>

        {/*
          Desktop only (lg+). Below 1024px the bottom sticky bar owns the CTA,
          so showing it here too would duplicate the same action on screen.
        */}
        <a href="#closing" className="btn-primary nav-cta">
          {t('nav.cta')}
        </a>
      </div>
    </nav>
  );
};
