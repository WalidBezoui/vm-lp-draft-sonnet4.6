import React, { useState, useRef, useEffect } from 'react';
import { CanopyLattice } from '../core/CanopyLattice';
import { ProofDrawer } from '../core/ProofDrawer';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface EvidenceItem {
  stat: string;
  source: string;
  methodology: string;
  sampleSize: string;
  sourceUrl?: string;
}

interface ProblemProps {
  data: {
    kicker: string;
    h1: string;
    body: string;
    evidence: EvidenceItem[];
  };
}

// Whatsapp-to-registry mockup visual
const MockupVisual: React.FC<{ inView: boolean }> = ({ inView }) => {
  return (
    <div
      className="relative"
      style={{ width: '100%', maxWidth: '440px' }}
      aria-hidden="true"
    >
      {/* WhatsApp-style chat — desaturated, left side */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: '#F3F2EF',
          border: '1px solid var(--hairline)',
          padding: '1.5rem',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-4 pb-3" style={{ borderBottom: '1px solid var(--hairline)' }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#E4E2DC' }} />
          <div>
            <div className="text-mono" style={{ color: 'var(--ink)', fontSize: '0.7rem' }}>Influencer — Casablanca</div>
            <div className="text-mono" style={{ color: 'var(--forest-bright)', fontSize: '0.65rem' }}>online</div>
          </div>
        </div>

        {/* Messages */}
        <div className="space-y-3">
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div
              className="text-mono"
              style={{
                background: '#1B8A4F22',
                padding: '0.5rem 0.75rem',
                borderRadius: '12px 12px 4px 12px',
                fontSize: '0.7rem',
                color: 'var(--ink)',
                maxWidth: '80%',
              }}
            >
              Budget 5,000 MAD. Stats?
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div
              className="text-mono"
              style={{
                background: 'white',
                padding: '0.5rem 0.75rem',
                borderRadius: '12px 12px 12px 4px',
                fontSize: '0.7rem',
                color: 'var(--ink)',
                maxWidth: '80%',
              }}
            >
              120K followers, 8% engagement
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div
              className="text-mono"
              style={{
                background: 'white',
                padding: '0.5rem 0.75rem',
                borderRadius: '12px 12px 12px 4px',
                fontSize: '0.7rem',
                color: 'var(--ink)',
                maxWidth: '90%',
                border: '1px dashed #D9A441',
              }}
            >
              [screenshot.jpg — 47KB]
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div
              className="text-mono"
              style={{
                background: '#1B8A4F22',
                padding: '0.5rem 0.75rem',
                borderRadius: '12px 12px 4px 12px',
                fontSize: '0.7rem',
                color: 'var(--ink)',
                maxWidth: '80%',
              }}
            >
              Deal. Wire incoming.
            </div>
          </div>
        </div>

        {/* No contract label */}
        <div
          className="text-mono mt-4 text-center"
          style={{ color: '#B5453F', fontSize: '0.65rem', letterSpacing: '0.08em' }}
        >
          NO CONTRACT · NO VERIFICATION · NO RECOURSE
        </div>
      </div>

      {/* Arrow between */}
      <div
        className="flex items-center justify-center my-3"
        style={{
          opacity: inView ? 1 : 0,
          transition: 'opacity 0.7s ease 0.3s',
        }}
      >
        <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
          <line x1="0" y1="8" x2="32" y2="8" stroke="#E4E2DC" strokeWidth="1.5" />
          <polyline points="26,2 34,8 26,14" stroke="var(--forest)" strokeWidth="1.5" fill="none" />
        </svg>
        <span className="text-kicker mx-3">verified</span>
        <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
          <line x1="0" y1="8" x2="32" y2="8" stroke="#E4E2DC" strokeWidth="1.5" />
          <polyline points="26,2 34,8 26,14" stroke="var(--forest)" strokeWidth="1.5" fill="none" />
        </svg>
      </div>

      {/* Registry-style card */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: 'var(--warm)',
          border: '1px solid var(--forest)',
          padding: '1.5rem',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-3" style={{ borderBottom: '1px solid var(--hairline)' }}>
          <span className="text-kicker" style={{ color: 'var(--forest)' }}>Registry — Creator Profile</span>
          <svg width="10" height="10" viewBox="0 0 10 10">
            <circle cx="5" cy="5" r="4" fill="#2FAE68" />
          </svg>
        </div>

        <div className="space-y-2">
          {[
            ['Followers', '118,240 verified'],
            ['True engagement', '4.3% (audited)'],
            ['Geo match', 'Morocco 94%'],
            ['API source', 'Instagram Graph'],
            ['Conflict scan', 'Clear — 90 days'],
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between items-baseline gap-4">
              <span className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>{label}</span>
              <span className="text-mono" style={{ color: 'var(--ink)', fontSize: '0.7rem' }}>{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Problem: React.FC<ProblemProps> = ({ data }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeEvidence, setActiveEvidence] = useState<EvidenceItem | null>(null);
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

  const openDrawer = (evidence: EvidenceItem) => {
    setActiveEvidence(evidence);
    setDrawerOpen(true);
  };

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="relative section-pad overflow-hidden"
      style={{ backgroundColor: 'var(--warm-2)' }}
    >
      {/* Canopy at 30% clarity */}
      <CanopyLattice clarity={0.3} tint="forest" />
      {/* Text scrim */}
      <div className="absolute inset-0 canopy-scrim" />

      <div className="relative z-10 max-w-[1120px] mx-auto px-6 lg:px-12">
        {/* Asymmetric split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left: Text */}
          <div>
            <div className="text-kicker mb-8">{data.kicker}</div>

            <h1
              className="text-h1 mb-8"
              style={{
                color: 'var(--ink)',
                opacity: inView || reducedMotion ? 1 : 0,
                transform: inView || reducedMotion ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
              }}
            >
              {data.h1}
            </h1>

            <p
              className="text-body-lg prose-constrained mb-12"
              style={{
                color: 'var(--ink)',
                opacity: inView || reducedMotion ? 1 : 0,
                transition: 'opacity 0.7s ease 0.15s',
              }}
            >
              {data.body}
            </p>

            {/* Evidence lines */}
            <div className="space-y-4">
              {data.evidence.map((ev, i) => (
                <button
                  key={i}
                  onClick={() => openDrawer(ev)}
                  className="block w-full text-left group"
                  style={{
                    opacity: inView || reducedMotion ? 1 : 0,
                    transition: `opacity 0.7s ease ${0.2 + i * 0.1}s`,
                  }}
                  aria-expanded={drawerOpen && activeEvidence === ev}
                  aria-label={`View methodology: ${ev.stat}`}
                >
                  <div
                    className="flex items-start gap-4 py-3"
                    style={{ borderTop: '1px solid var(--hairline)' }}
                  >
                    <span className="text-mono flex-shrink-0 mt-0.5" style={{ color: 'var(--amber)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span
                        className="text-mono"
                        style={{ color: 'var(--ink)', display: 'block' }}
                      >
                        {ev.stat}
                      </span>
                      <span
                        className="text-mono"
                        style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}
                      >
                        — {ev.source}
                      </span>
                    </div>
                    <span
                      className="text-mono flex-shrink-0"
                      style={{ color: 'var(--forest)', fontSize: '0.7rem', opacity: 0, transition: 'opacity 0.2s' }}
                      aria-hidden="true"
                    >
                      methodology →
                    </span>
                  </div>
                </button>
              ))}
              <div style={{ borderTop: '1px solid var(--hairline)' }} />
            </div>
          </div>

          {/* Right: Visual */}
          <div className="flex justify-center lg:justify-end lg:pt-16">
            <MockupVisual inView={inView} />
          </div>
        </div>
      </div>

      {/* Proof drawer */}
      {activeEvidence && (
        <ProofDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          trigger={activeEvidence.stat}
          methodology={activeEvidence.methodology}
          sampleSize={activeEvidence.sampleSize}
          source={activeEvidence.source}
          sourceUrl={activeEvidence.sourceUrl}
        />
      )}
    </section>
  );
};
