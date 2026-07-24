import React, { useRef, useState, useEffect } from 'react';
import { CanopyLattice } from '../core/CanopyLattice';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CreatorEquityProps {
  data: {
    kicker: string;
    quote: string;
  };
}

export const CreatorEquity: React.FC<CreatorEquityProps> = ({ data }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const visible = inView || reducedMotion;

  return (
    <section
      id="creator-equity"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        paddingTop: '5rem',
        paddingBottom: '5rem',
        backgroundColor: 'var(--warm)',
      }}
    >
      {/* Canopy — clay tint */}
      <CanopyLattice clarity={0.6} tint="clay" />
      {/* Scrim */}
      <div className="absolute inset-0 canopy-scrim" />

      <div className="relative z-10 max-w-[780px] mx-auto px-6 text-center">
        <div
          className="text-kicker mb-10"
          style={{ color: 'var(--clay)' }}
        >
          {data.kicker}
        </div>

        {/* Fraunces italic pull-quote */}
        <blockquote
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <p
            className="text-editorial"
            style={{
              color: 'var(--ink)',
              fontStyle: 'italic',
              lineHeight: 1.6,
              maxWidth: '60ch',
              margin: '0 auto',
            }}
          >
            &ldquo;{data.quote}&rdquo;
          </p>
        </blockquote>

        {/* Attribution */}
        <div
          className="mt-8 text-mono"
          style={{
            color: 'var(--ink-muted)',
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.8s ease 0.2s',
          }}
        >
          The VibeMatch Standard — Article V
        </div>
      </div>
    </section>
  );
};
