import React, { useRef, useState, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CaseFile {
  sector: string;
  region: string;
  tier: string;
  fileNo: string;
}

interface CaseFilesProps {
  data: {
    kicker: string;
    h1: string;
    body: string;
    locked: string;
    meta: string[];
    files: CaseFile[];
  };
}

// Lock icon SVG
const LockIcon: React.FC = () => (
  <svg width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true">
    <rect x="1" y="7" width="12" height="9" rx="2" stroke="currentColor" strokeWidth="1.2" />
    <path d="M4 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

const CaseFileCard: React.FC<{
  file: CaseFile; index: number; visible: boolean; locked: string; meta: string[];
}> = ({ file, index, visible, locked, meta }) => {
  return (
    <div
      className="card"
      style={{
        padding: '1.5rem',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: `opacity 0.6s ease ${0.1 + index * 0.1}s, transform 0.6s ease ${0.1 + index * 0.1}s`,
      }}
      aria-label={`Case file ${file.fileNo} — ${file.sector}, ${file.region}`}
    >
      {/* File number */}
      <div className="text-kicker mb-4" style={{ color: 'var(--ink-muted)' }}>
        {file.fileNo}
      </div>

      {/* Metadata rows */}
      <div className="space-y-3 mb-6">
        {[
          [meta[0], file.sector],
          [meta[1], file.region],
          [meta[2], file.tier],
        ].map(([label, val]) => (
          <div key={label} className="flex items-baseline justify-between gap-4">
            <span className="text-mono flex-shrink-0" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
              {label}
            </span>
            <span className="text-body text-right" style={{ color: 'var(--ink)', fontSize: '0.875rem' }}>
              {val}
            </span>
          </div>
        ))}
      </div>

      {/* Results — locked */}
      <div
        style={{
          borderTop: '1px solid var(--hairline)',
          paddingTop: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <span style={{ color: 'var(--ink-muted)' }}>
          <LockIcon />
        </span>
        <span className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
          {locked}
        </span>
      </div>
    </div>
  );
};

export const CaseFiles: React.FC<CaseFilesProps> = ({ data }) => {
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
      id="case-files"
      ref={sectionRef}
      className="section-pad"
      style={{ backgroundColor: 'var(--warm)' }}
    >
      <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
        <div className="text-kicker mb-8">{data.kicker}</div>

        <div className="mb-14" style={{ maxWidth: '760px' }}>
          <div>
            <h2
              className="text-h1 mb-6"
              style={{
                color: 'var(--ink)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
              }}
            >
              {data.h1}
            </h2>
            <p
              className="text-body-lg prose-constrained"
              style={{
                color: 'var(--ink)',
                opacity: visible ? 1 : 0,
                transition: 'opacity 0.7s ease 0.1s',
              }}
            >
              {data.body}
            </p>
          </div>
        </div>

        {/* Case file cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.files.map((file, i) => (
            <CaseFileCard
              key={file.fileNo}
              file={file}
              index={i}
              visible={visible}
              locked={data.locked}
              meta={data.meta}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
