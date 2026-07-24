import React, { useRef, useState, useEffect } from 'react';
import { PricingCard } from '../pricing/PricingCard';
import { RetainerCard } from '../pricing/RetainerCard';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface PricingProps {
  data: {
    kicker: string;
    h1: string;
    tiers: any[];
    retainer: any;
    footnote: string;
    reachBandsLabel: string;
    reachBands: string[][];
    specs: { reach: string; er: string; fleet: string; platform: string };
  };
}

export const Pricing: React.FC<PricingProps> = ({ data }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const visible = inView || reducedMotion;

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="section-pad"
      style={{ backgroundColor: 'var(--warm-2)' }}
    >
      <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-14">
          <div className="text-kicker mb-6">{data.kicker}</div>
          <h2
            className="text-h1"
            style={{
              color: 'var(--ink)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}
          >
            {data.h1}
          </h2>
        </div>

        {/* Reach bands legend */}
        <div
          className="reach-bands"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.7s ease 0.1s',
          }}
        >
          <span className="reach-bands-label">{data.reachBandsLabel}</span>
          <div className="reach-bands-list">
            {data.reachBands.map(([name, range]) => (
              <span key={name} className="reach-band">
                <span className="reach-band-name">{name}</span>
                <span className="reach-band-range">{range}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Tier grid */}
        <div
          className="pricing-grid"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.7s ease 0.15s',
          }}
        >
          {data.tiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} specs={data.specs} />
          ))}
        </div>

        {/* Standing Retainer */}
        <div
          className="mt-10"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.7s ease 0.25s, transform 0.7s ease 0.25s',
          }}
        >
          <RetainerCard data={data.retainer} />
        </div>

        {/* Footnote */}
        <div
          className="mt-12 pt-8"
          style={{
            borderTop: '1px solid var(--hairline)',
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.7s ease 0.35s',
          }}
        >
          <p className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem', maxWidth: '72ch' }}>
            {data.footnote}
          </p>
        </div>
      </div>
    </section>
  );
};
