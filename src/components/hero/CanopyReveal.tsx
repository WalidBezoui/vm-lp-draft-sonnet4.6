import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CanopyLattice } from '../core/CanopyLattice';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useIsDesktop } from '../../hooks/useIsDesktop';

gsap.registerPlugin(ScrollTrigger);

interface CanopyRevealProps {
  t: (key: string) => string;
}

export const CanopyReveal: React.FC<CanopyRevealProps> = ({ t }) => {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const stRef = useRef<ScrollTrigger | null>(null);

  // Quantised progress — drives only the things that genuinely need React
  // (lattice clarity, pointer-events on the CTA). Continuous progress is
  // written straight to a CSS custom property so the scroll animation never
  // triggers a React render.
  const [step, setStep] = useState(0);
  const stepRef = useRef(0);

  const scrollDriven = isDesktop && !reducedMotion;

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || !scrollDriven) return;

    const setP = (v: number) => hero.style.setProperty('--p', v.toFixed(4));
    setP(0);

    const st = ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: '+=150%',
      scrub: 0.6,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      fastScrollEnd: true,
      onUpdate: (self) => {
        setP(self.progress);
        // 20 discrete steps → at most 20 renders across the whole hero scroll
        const next = Math.round(self.progress * 20) / 20;
        if (next !== stepRef.current) {
          stepRef.current = next;
          setStep(next);
        }
      },
      onRefresh: (self) => setP(self.progress),
    });
    stRef.current = st;

    return () => {
      st.kill();
      stRef.current = null;
      hero.style.removeProperty('--p');
    };
  }, [scrollDriven]);

  /* ── Static layout: mobile + reduced motion ─────────────── */
  if (!scrollDriven) {
    return (
      <section
        id="hero"
        ref={heroRef}
        className="relative flex flex-col items-center justify-center overflow-hidden"
        style={{
          minHeight: '100svh',
          paddingTop: 'calc(var(--nav-h) + 2rem)',
          paddingBottom: '4rem',
          backgroundColor: 'var(--warm)',
        }}
        aria-label="Hero — VibeMatch"
      >
        <div className="absolute inset-0" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(/images/canopy-ambient.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(10px) saturate(0.2) brightness(0.6)',
              opacity: 0.45,
              transform: 'scale(1.05)',
            }}
          />
          <CanopyLattice clarity={0.4} tint="forest" />
          <div className="absolute inset-0" style={{ background: 'rgba(250,250,247,0.87)' }} />
        </div>

        <div className="relative z-10 px-6 flex flex-col items-center text-center max-w-3xl mx-auto w-full">
          <div className="text-kicker mb-5">{t('hero.kicker')}</div>

          {/* Two block spans rather than <br/>: a <br> yields the accessible
              name "…followers.Start paying…" with no separating space. */}
          <h1
            className="text-display mb-7"
            style={{ color: 'var(--ink)', maxWidth: '18ch', textWrap: 'balance' }}
          >
            <span style={{ display: 'block' }}>{t('hero.headline1')}</span>{' '}
            <span style={{ display: 'block' }}>{t('hero.headline2')}</span>
          </h1>

          <div
            className="relative overflow-hidden mb-8 w-full"
            style={{
              maxWidth: '480px',
              aspectRatio: '16 / 10',
              borderRadius: '16px',
              border: '1px solid var(--hairline)',
            }}
          >
            <img
              src="/images/canopy-clearing.jpg"
              alt="Soft warm light in a misty cedar forest clearing"
              className="w-full h-full object-cover"
              style={{ filter: 'saturate(0.35) brightness(0.6)' }}
            />
            <div className="absolute inset-0">
              <CanopyLattice clarity={0.6} tint="forest" />
            </div>
          </div>

          <p
            className="text-body-lg mb-7 mx-auto"
            style={{ color: 'var(--ink)', maxWidth: '56ch' }}
          >
            {t('hero.subhead')}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-center w-full sm:w-auto">
            <a href="#closing" className="btn-primary justify-center">
              {t('hero.cta_primary')}
            </a>
            <a href="#mechanism" className="btn-ghost justify-center">
              {t('hero.cta_secondary')} ↓
            </a>
          </div>

          <p className="text-kicker mt-7" style={{ color: 'var(--ink-muted)' }}>
            {t('hero.footnote')}
          </p>
        </div>
      </section>
    );
  }

  /* ── Desktop scroll-driven ──────────────────────────────── */
  const ctaLive = step >= 0.8;

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero-stage relative overflow-hidden"
      style={{ height: '100vh', backgroundColor: 'var(--warm)' }}
      aria-label="Hero — VibeMatch"
    >
      {/* Ambient canopy background */}
      <div className="hero-bg absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(/images/canopy-ambient.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(8px) saturate(0.2) brightness(0.6)',
            transform: 'scale(1.05)',
          }}
        />
        <CanopyLattice clarity={0.15 + step * 0.25} tint="forest" />
        <div className="absolute inset-0" style={{ background: 'rgba(250,250,247,0.85)' }} />
      </div>

      {/* ── Layer 1: the expanding clearing (centred, behind copy) ── */}
      <div className="hero-card-wrap">
        <div
          className="hero-card"
          role="img"
          aria-label="Cedar forest clearing with soft warm light — the fog of unverified influencer data giving way to verified clarity"
        >
          <img
            src="/images/canopy-clearing.jpg"
            alt=""
            aria-hidden="true"
            className="hero-card-img"
            fetchPriority="high"
          />

          <div className="absolute inset-0">
            <CanopyLattice clarity={step} tint="forest" density={0.8} />
          </div>

          {/* Sub + CTA — always mounted, revealed by --p */}
          {/*
            `inert` removes the subtree from the a11y tree AND from the tab
            order in one go. Using aria-hidden with focusable children is an
            axe violation ("aria-hidden element contains focusable element")
            even when tabIndex is -1.
          */}
          <div className="hero-card-veil" inert={!ctaLive}>
            <div className="hero-card-copy">
              <p
                className="text-body-lg mb-5 mx-auto"
                style={{ color: 'rgba(250,250,247,0.94)', maxWidth: '52ch' }}
              >
                {t('hero.subhead')}
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <a href="#closing" className="btn-primary">
                  {t('hero.cta_primary')}
                </a>
                <a
                  href="#mechanism"
                  className="btn-ghost"
                  style={{ borderColor: 'rgba(250,250,247,0.4)', color: 'var(--warm)' }}
                >
                  {t('hero.cta_secondary')} ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Layer 3: the split headline (in front, parts as you scroll) ── */}
      <div className="hero-copy-layer" aria-hidden="true">
        <div className="hero-copy-band hero-copy-band--top">
          <div className="hero-kicker text-kicker">{t('hero.kicker')}</div>
          <div className="hero-headline hero-headline-a text-display">
            {t('hero.headline1')}
          </div>
        </div>

        <div className="hero-copy-band hero-copy-band--bottom">
          <div className="hero-headline hero-headline-b text-display">
            {t('hero.headline2')}
          </div>
          <div className="hero-footnote text-kicker">{t('hero.footnote')}</div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll-cue" aria-hidden="true">
        <span className="text-kicker">{t('hero.scrollCue')}</span>
        <span className="hero-scroll-rule" />
      </div>

      {/* Accessible headline */}
      <h1 className="sr-only">
        {t('hero.headline1')} {t('hero.headline2')}
      </h1>
    </section>
  );
};
