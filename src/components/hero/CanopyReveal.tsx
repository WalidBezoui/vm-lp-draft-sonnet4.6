import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CanopyLattice } from '../core/CanopyLattice';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface CanopyRevealProps {
  t: (key: string) => string;
}

export const CanopyReveal: React.FC<CanopyRevealProps> = ({ t }) => {
  const heroRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const stRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  useEffect(() => {
    if (!heroRef.current || reducedMotion || !isDesktop) return;
    if (stRef.current) stRef.current.kill();

    // Short delay to ensure DOM is ready
    const timeout = setTimeout(() => {
      if (!heroRef.current) return;
      stRef.current = ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: '+=160%',
        scrub: 0.6,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    }, 100);

    return () => {
      clearTimeout(timeout);
      if (stRef.current) stRef.current.kill();
    };
  }, [reducedMotion, isDesktop]);

  // Progress-derived values
  const p = progress;

  // Card dimensions
  const cardWidthVw = 34 + p * 58;
  // max width capped at 1400px — enforced via CSS max-width

  const cardHeightVh = 46 + p * 36;
  const cardRadius = 24 - p * 12;

  // Ambient layer
  const bgOpacity = Math.max(0.15, 1 - p * 0.85);

  // Kicker fades out early
  const kickerOpacity = Math.max(0, 1 - p / 0.2);

  // Headline: fades to 0.25 after progress > 0.7
  const hlOpacity = p > 0.7 ? Math.max(0.25, 1 - ((p - 0.7) / 0.3) * 0.75) : 1;

  // Headline halves move apart
  const h1X1 = -(p * 28);
  const h1X2 = p * 28;

  // Sub + CTA fade in between 0.8 and 1
  const subProgress = p > 0.8 ? (p - 0.8) / 0.2 : 0;
  const subOpacity = subProgress;
  const subY = 20 - subProgress * 20;

  // Card shadow deepens
  const shadowAlpha = 0.06 + p * 0.14;
  const shadowBlur = 24 + p * 60;

  // Static fallback for mobile / reduced motion
  if (reducedMotion || !isDesktop) {
    return (
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ backgroundColor: 'var(--warm)' }}
        aria-label="Hero — VibeMatch"
      >
        <div className="absolute inset-0">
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

        <div className="relative z-10 px-6 pt-24 pb-16 flex flex-col items-center text-center max-w-3xl mx-auto w-full">
          <div className="text-kicker mb-6">{t('hero.kicker')}</div>

          <h1 className="text-display mb-8" style={{ color: 'var(--ink)', maxWidth: '18ch' }}>
            {t('hero.headline1')}<br />
            {t('hero.headline2')}
          </h1>

          <div
            className="relative overflow-hidden mb-10 w-full"
            style={{
              maxWidth: '480px',
              height: '260px',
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
            className="text-body-lg mb-8 mx-auto"
            style={{ color: 'var(--ink)', maxWidth: '58ch' }}
          >
            {t('hero.subhead')}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
            <a href="#closing" className="btn-primary">
              {t('hero.cta_primary')}
            </a>
            <a href="#mechanism" className="btn-ghost">
              {t('hero.cta_secondary')} ↓
            </a>
          </div>

          <p className="text-kicker mt-8" style={{ color: 'var(--ink-muted)' }}>
            {t('hero.footnote')}
          </p>
        </div>
      </section>
    );
  }

  // Desktop scroll-driven render
  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden"
      style={{ height: '100vh', backgroundColor: 'var(--warm)' }}
      aria-label="Hero — VibeMatch"
    >
      {/* Ambient canopy background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: bgOpacity }}
        aria-hidden="true"
      >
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
        <CanopyLattice clarity={0.15 + p * 0.25} tint="forest" />
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(250,250,247,0.85)' }}
        />
      </div>

      {/* All hero content centered */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ paddingTop: '64px' }} // nav height
      >
        {/* Kicker */}
        <div
          className="text-kicker mb-6 select-none"
          style={{ opacity: kickerOpacity }}
          aria-label={t('hero.kicker')}
        >
          {t('hero.kicker')}
        </div>

        {/* Headline half 1 */}
        <div
          className="text-display select-none"
          style={{
            color: 'var(--ink)',
            transform: `translateX(${h1X1}vw)`,
            opacity: hlOpacity,
            willChange: 'transform, opacity',
            position: 'relative',
            zIndex: 10,
            textShadow: '0 0 60px rgba(250,250,247,0.9)',
            maxWidth: '90vw',
            textAlign: 'center',
            padding: '0 1.5rem',
            marginBottom: '1.25rem',
          }}
          aria-hidden={p > 0.85}
        >
          {t('hero.headline1')}
        </div>

        {/* The Clearing — expanding card */}
        <div
          className="relative overflow-hidden flex-shrink-0"
          style={{
            width: `${cardWidthVw}vw`,
            maxWidth: '1400px',
            height: `${cardHeightVh}vh`,
            borderRadius: `${cardRadius}px`,
            willChange: 'width, height, border-radius',
            zIndex: 15,
            boxShadow: `0 ${8 + p * 32}px ${shadowBlur}px rgba(17,28,22,${shadowAlpha})`,
            border: `1px solid rgba(228,226,220,${0.6 - p * 0.2})`,
          }}
          role="img"
          aria-label="Cedar forest clearing with soft warm light — the fog of unverified influencer data giving way to verified clarity"
        >
          {/* Image base */}
          <img
            src="/images/canopy-clearing.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            style={{
              filter: `saturate(${0.2 + p * 0.2}) brightness(${0.55 + p * 0.12})`,
            }}
          />

          {/* CanopyLattice inside card */}
          <div className="absolute inset-0">
            <CanopyLattice clarity={p} tint="forest" density={0.8} />
          </div>

          {/* Sub + CTA — appears at progress > 0.8 */}
          {p > 0.75 && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-end"
              style={{
                background: `linear-gradient(to top, rgba(17,28,22,${0.5 + subProgress * 0.35}) 0%, rgba(17,28,22,0.1) 50%, transparent 100%)`,
                paddingBottom: '2.5rem',
                paddingLeft: '1.5rem',
                paddingRight: '1.5rem',
              }}
              aria-hidden={subProgress < 0.3}
            >
              <div
                style={{
                  transform: `translateY(${subY}px)`,
                  opacity: subOpacity,
                  textAlign: 'center',
                  maxWidth: '600px',
                }}
              >
                <p
                  className="text-body-lg mb-5 mx-auto"
                  style={{ color: 'rgba(250,250,247,0.92)', maxWidth: '52ch' }}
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
                    style={{ borderColor: 'rgba(228,226,220,0.35)', color: 'var(--warm)' }}
                  >
                    {t('hero.cta_secondary')} ↓
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Headline half 2 */}
        <div
          className="text-display select-none"
          style={{
            color: 'var(--ink)',
            transform: `translateX(${h1X2}vw)`,
            opacity: hlOpacity,
            willChange: 'transform, opacity',
            position: 'relative',
            zIndex: 10,
            textShadow: '0 0 60px rgba(250,250,247,0.9)',
            maxWidth: '90vw',
            textAlign: 'center',
            padding: '0 1.5rem',
            marginTop: '1.25rem',
          }}
          aria-hidden={p > 0.85}
        >
          {t('hero.headline2')}
        </div>

        {/* Footnote — fades out */}
        <div
          className="text-kicker mt-8 select-none"
          style={{
            color: 'var(--ink-muted)',
            opacity: Math.max(0, 1 - p * 2.5),
          }}
          aria-live="off"
        >
          {t('hero.footnote')}
        </div>
      </div>

      {/* Screen-reader accessible headline for when visual is split */}
      <h1 className="sr-only">
        {t('hero.headline1')} {t('hero.headline2')}
      </h1>
    </section>
  );
};
