import React, { useState, useEffect, useRef } from 'react';
import { VerificationSeal } from '../core/VerificationSeal';

interface NavProps {
  lang: 'en' | 'fr';
  onLangToggle: () => void;
  t: (key: string) => string;
}

export const Nav: React.FC<NavProps> = ({ lang, onLangToggle, t }) => {
  const [solid, setSolid] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setSolid(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${solid ? 'nav-solid' : ''}`}
      style={{
        padding: '0 1.5rem',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
      aria-label="Main navigation"
    >
      {/* Logo */}
      <a
        href="#hero"
        className="flex items-center gap-2.5 text-decoration-none"
        style={{ textDecoration: 'none' }}
        aria-label="VibeMatch — home"
      >
        <VerificationSeal size={28} state="verified" />
        <span
          className="font-outfit"
          style={{
            fontFamily: 'Outfit, system-ui, sans-serif',
            fontWeight: 600,
            fontSize: '1rem',
            color: 'var(--ink)',
            letterSpacing: '-0.01em',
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

        <a href="#closing" className="btn-primary hidden sm:inline-flex">
          {t('nav.cta')}
        </a>
      </div>
    </nav>
  );
};
