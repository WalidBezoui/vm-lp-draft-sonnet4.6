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
          <h1
            className="text-h1"
            style={{
              color: 'var(--ink)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}
          >
            {data.h1}
          </h1>
        </div>

        {/* Reach bands label */}
        <div
          className="text-mono mb-10"
          style={{
            color: 'var(--ink-muted)',
            fontSize: '0.7rem',
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.7s ease 0.1s',
          }}
        >
          Reach bands: Local 5K–15K · City 15K–30K · Regional 50K–75K · National 100K–200K · Premium Voice 200K–500K
        </div>

        {/* Tier grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.7s ease 0.15s',
          }}
        >
          {data.tiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>

        {/* Standing Retainer */}
        <div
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
