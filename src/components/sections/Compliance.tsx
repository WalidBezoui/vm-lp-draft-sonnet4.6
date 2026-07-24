import React, { useRef, useState, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Clause {
  ref: string;
  title: string;
  body: string;
}

interface ComplianceProps {
  data: {
    kicker: string;
    h1: string;
    clauses: Clause[];
  };
}

export const Compliance: React.FC<ComplianceProps> = ({ data }) => {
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
      id="compliance"
      ref={sectionRef}
      className="section-pad"
      style={{ backgroundColor: 'var(--warm)' }}
    >
      <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
        <div className="text-kicker mb-10">{data.kicker}</div>

        {/* Asymmetric split: text left, whitespace right */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

          {/* Left side — H1 + clauses (3 of 5 cols) */}
          <div className="lg:col-span-3">
            <h2
              className="text-h1 mb-12"
              style={{
                color: 'var(--ink)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
              }}
            >
              {data.h1}
            </h2>

            <div className="space-y-0">
              {data.clauses.map((clause, i) => (
                <div
                  key={i}
                  className="py-6"
                  style={{
                    borderTop: '1px solid var(--hairline)',
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(12px)',
                    transition: `opacity 0.5s ease ${0.1 + i * 0.08}s, transform 0.5s ease ${0.1 + i * 0.08}s`,
                  }}
                >
                  <div className="flex items-start gap-6">
                    <span
                      className="text-mono flex-shrink-0"
                      style={{ color: 'var(--ink-muted)', minWidth: '3rem' }}
                    >
                      {clause.ref}
                    </span>
                    <div>
                      <div className="text-ui mb-1" style={{ color: 'var(--ink)' }}>
                        {clause.title}
                      </div>
                      <p className="text-body" style={{ color: 'var(--ink-muted)' }}>
                        {clause.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--hairline)' }} />
            </div>
          </div>

          {/* Right side — generous whitespace (2 of 5 cols) — no illustration */}
          <div className="lg:col-span-2 hidden lg:flex items-center justify-center" style={{ overflow: 'hidden', minWidth: 0 }}>
            {/* Typography-only accent — confidence without decoration */}
            <div
              style={{
                opacity: visible ? 0.08 : 0,
                transition: 'opacity 1s ease 0.5s',
                userSelect: 'none',
              }}
              aria-hidden="true"
            >
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 'clamp(4rem, 7vw, 7rem)',
                  fontWeight: 400,
                  color: 'var(--ink)',
                  lineHeight: 1,
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed',
                  letterSpacing: '-0.05em',
                }}
              >
                §
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
