import React, { useRef, useState, useEffect } from 'react';
import { CanopyLattice } from '../core/CanopyLattice';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ClosingProps {
  data: {
    manifesto: string;
    h1: string;
    body: string;
    cta: string;
    micro: string;
  };
}

export const Closing: React.FC<ClosingProps> = ({ data }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.2 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const visible = inView || reducedMotion;

  return (
    <section
      id="closing"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        paddingTop: '6rem',
        paddingBottom: '6rem',
        backgroundColor: 'var(--warm)',
      }}
    >
      {/* Canopy — fog nearly cleared */}
      <CanopyLattice clarity={0.9} tint="forest" />
      {/* Scrim */}
      <div className="absolute inset-0 canopy-scrim" />

      <div className="relative z-10 max-w-[780px] mx-auto px-6 text-center">

        {/* Drop-cap manifesto — Fraunces italic */}
        <blockquote
          className="mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.9s ease, transform 0.9s ease',
          }}
        >
          <p
            className="text-editorial drop-cap"
            style={{
              textAlign: 'left',
              maxWidth: '640px',
              margin: '0 auto',
              color: 'var(--ink)',
            }}
          >
            {data.manifesto}
          </p>
        </blockquote>

        {/* CTA block */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
          }}
        >
          <h1
            className="text-h1 mb-6"
            style={{ color: 'var(--ink)', maxWidth: '600px', margin: '0 auto 1.5rem' }}
          >
            {data.h1}
          </h1>
          <p
            className="text-body-lg prose-constrained mb-8 mx-auto"
            style={{ color: 'var(--ink)', maxWidth: '52ch' }}
          >
            {data.body}
          </p>

          <a
            href="mailto:hello@vibematch.ma"
            className="btn-primary"
            style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}
          >
            {data.cta}
          </a>

          <p
            className="text-mono mt-6"
            style={{ color: 'var(--ink-muted)' }}
          >
            {data.micro}
          </p>
        </div>
      </div>
    </section>
  );
};
