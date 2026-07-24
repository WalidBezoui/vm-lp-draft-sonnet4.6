import { useState, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Global components
import { Nav } from './components/global/Nav';
import { Footer } from './components/global/Footer';
import { ScrollProgressLine } from './components/global/ScrollProgressLine';
import { MobileStickyCTA } from './components/global/MobileStickyCTA';
import { CustomCursor } from './components/global/CustomCursor';

// Hero
import { CanopyReveal } from './components/hero/CanopyReveal';

// Sections
import { Problem } from './components/sections/Problem';
import { Mechanism } from './components/sections/Mechanism';
import { Verification } from './components/sections/Verification';
import { Registry } from './components/sections/Registry';
import { Compliance } from './components/sections/Compliance';
import { Pricing } from './components/sections/Pricing';
import { CreatorEquity } from './components/sections/CreatorEquity';
import { CaseFiles } from './components/sections/CaseFiles';
import { FAQ } from './components/sections/FAQ';
import { Closing } from './components/sections/Closing';

// Locales
import en from './locales/en.json';
import fr from './locales/fr.json';

type Lang = 'en' | 'fr';
type LocaleData = typeof en;

gsap.registerPlugin(ScrollTrigger);

const locales: Record<Lang, LocaleData> = { en, fr };

// Simple typed t() function
function createT(locale: LocaleData) {
  return function t(key: string): string {
    const parts = key.split('.');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let current: any = locale;
    for (const part of parts) {
      if (current === undefined || current === null) return key;
      current = current[part];
    }
    if (typeof current === 'string') return current;
    return key;
  };
}

function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem('vm-lang');
      return (stored === 'fr' ? 'fr' : 'en') as Lang;
    } catch {
      return 'en';
    }
  });

  const locale = locales[lang];
  const t = useCallback(createT(locale), [locale]);

  const toggleLang = useCallback(() => {
    setLang(prev => {
      const next = prev === 'en' ? 'fr' : 'en';
      try { localStorage.setItem('vm-lang', next); } catch {}
      return next;
    });
  }, []);

  // Set HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Swapping locales re-flows every section, which invalidates the pin
  // measurements ScrollTrigger cached at mount. Without this the hero and
  // mechanism pins jump or unpin early after a language switch.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang]);

  // Fonts land after first paint and shift layout; re-measure once ready.
  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);

  return (
    <div lang={lang} className="app-shell">
      {/* Scroll progress line — single 2px forest line at top */}
      <ScrollProgressLine />

      {/* Fixed nav */}
      <Nav lang={lang} onLangToggle={toggleLang} t={t} />

      {/* Custom cursor — progressive enhancement, desktop only */}
      <CustomCursor />

      {/* Mobile sticky CTA (after hero scroll-past) */}
      <MobileStickyCTA label={t('nav.cta')} />

      <main>
        {/* 1 — Hero */}
        <CanopyReveal t={t} />

        {/* 2 — The Problem (Canopy: thin) */}
        <Problem
          data={locale.problem}
        />

        {/* 3 — The Mechanism (no canopy, pinned desktop) */}
        <Mechanism
          data={locale.mechanism}
        />

        {/* 4 — Verification (no canopy, asymmetric) */}
        <Verification
          data={locale.verification}
        />

        {/* 5 — The Registry (dark mode) */}
        <Registry
          data={locale.registry}
        />

        {/* 6 — Compliance (no canopy, asymmetric) */}
        <Compliance
          data={locale.compliance}
        />

        {/* 7 — Pricing (no canopy, clean grid) */}
        <Pricing
          data={locale.pricing}
        />

        {/* 8 — Creator Equity (Canopy: clay) */}
        <CreatorEquity
          data={locale.creatorEquity}
        />

        {/* 9 — Sealed Case Files (no canopy) */}
        <CaseFiles
          data={locale.caseFiles}
        />

        {/* 10 — FAQ (no canopy) */}
        <FAQ
          data={locale.faq}
        />

        {/* 11 — Closing (Canopy: nearly cleared) */}
        <Closing
          data={locale.closing}
        />
      </main>

      {/* Footer */}
      <Footer
        data={locale.footer}
      />
    </div>
  );
}

export default App;
