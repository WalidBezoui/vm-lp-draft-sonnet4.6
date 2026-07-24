import React, { useRef, useState, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface VerificationProps {
  data: {
    kicker: string;
    h1: string;
    callouts: string[];
    body: string;
    disclosure: string;
  };
}

// Creator profile card with leader lines
const CreatorCard: React.FC<{ callouts: string[]; inView: boolean }> = ({ callouts, inView }) => {
  return (
    <div
      className="relative"
      aria-hidden="true"
      style={{ userSelect: 'none' }}
    >
      {/* Profile card */}
      <div
        className="card relative"
        style={{
          padding: '1.75rem',
          maxWidth: '260px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}
      >
        {/* Avatar */}
        <div className="flex items-center gap-3 mb-5">
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'var(--hairline)',
              border: '2px solid var(--forest)',
            }}
          />
          <div>
            <div className="text-ui" style={{ color: 'var(--ink)' }}>Creator #C-0042</div>
            <div className="text-mono" style={{ color: 'var(--forest)', fontSize: '0.65rem' }}>Verified</div>
          </div>
          <svg width="10" height="10" viewBox="0 0 10 10" style={{ marginLeft: 'auto' }}>
            <circle cx="5" cy="5" r="4" fill="#2FAE68" style={{ filter: 'drop-shadow(0 0 3px #2FAE6888)' }} />
          </svg>
        </div>

        {/* Stats */}
        <div className="space-y-3">
          {[
            ['Followers', '22,840'],
            ['True engagement', '5.1%'],
            ['Location match', '97%'],
            ['Bot score', '0.03'],
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between items-baseline">
              <span className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.65rem' }}>{label}</span>
              <span className="text-mono" style={{ color: 'var(--ink)', fontSize: '0.65rem' }}>{val}</span>
            </div>
          ))}
        </div>

        {/* Platform tag */}
        <div
          className="mt-4 pt-3 text-mono text-center"
          style={{ borderTop: '1px solid var(--hairline)', color: 'var(--ink-muted)', fontSize: '0.65rem' }}
        >
          Instagram Graph API · OAuth authorized
        </div>
      </div>

      {/* Leader lines to callout numbers — SVG overlay */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: '260px',
          width: '120px',
          height: '100%',
          overflow: 'visible',
        }}
      >
        {callouts.map((_, i) => {
          const y = 40 + i * 46;
          return (
            <g key={i}>
              <line
                x1="0"
                y1={y}
                x2="80"
                y2={y}
                stroke="var(--hairline)"
                strokeWidth="1"
                strokeDasharray="3 3"
                style={{
                  opacity: inView ? 1 : 0,
                  transition: `opacity 0.4s ease ${0.1 + i * 0.08}s`,
                }}
              />
              <circle
                cx="88"
                cy={y}
                r="3"
                fill="none"
                stroke="var(--forest)"
                strokeWidth="1"
                style={{
                  opacity: inView ? 1 : 0,
                  transition: `opacity 0.4s ease ${0.15 + i * 0.08}s`,
                }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const Verification: React.FC<VerificationProps> = ({ data }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.15 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const visible = inView || reducedMotion;

  return (
    <section
      id="verification"
      ref={sectionRef}
      className="section-pad"
      style={{ backgroundColor: 'var(--warm-2)' }}
    >
      <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
        <div className="text-kicker mb-10">{data.kicker}</div>

        {/* Asymmetric layout: content right-weighted */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

          {/* Left: H1 + body (2 cols) */}
          <div className="lg:col-span-2">
            <h1
              className="text-h1 mb-8"
              style={{
                color: 'var(--ink)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
              }}
            >
              {data.h1}
            </h1>

            <p
              className="text-body-lg prose-constrained mb-8"
              style={{
                color: 'var(--ink)',
                opacity: visible ? 1 : 0,
                transition: 'opacity 0.7s ease 0.1s',
              }}
            >
              {data.body}
            </p>

            {/* Disclosure */}
            <div
              style={{
                borderLeft: '2px solid var(--amber)',
                paddingLeft: '1rem',
                opacity: visible ? 1 : 0,
                transition: 'opacity 0.7s ease 0.2s',
              }}
            >
              <p className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.75rem' }}>
                {data.disclosure}
              </p>
            </div>
          </div>

          {/* Right: Creator card + callouts (3 cols) */}
          <div className="lg:col-span-3 flex flex-col lg:flex-row items-start gap-8 lg:gap-0">

            {/* Creator card — visible on desktop with leader lines */}
            <div className="hidden lg:block">
              <CreatorCard callouts={data.callouts} inView={visible} />
            </div>

            {/* Callout list */}
            <div className="flex-1 lg:pl-16 space-y-0">
              {data.callouts.map((callout, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 py-4"
                  style={{
                    borderTop: '1px solid var(--hairline)',
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateX(0)' : 'translateX(16px)',
                    transition: `opacity 0.5s ease ${0.1 + i * 0.08}s, transform 0.5s ease ${0.1 + i * 0.08}s`,
                  }}
                >
                  <span className="text-mono flex-shrink-0" style={{ color: 'var(--forest)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-body" style={{ color: 'var(--ink)' }}>
                    {callout}
                  </span>
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--hairline)' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
