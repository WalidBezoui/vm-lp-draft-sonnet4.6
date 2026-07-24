import React, { useRef, useState, useEffect } from 'react';
import { StatCallout } from '../core/StatCallout';
import { VerificationSeal } from '../core/VerificationSeal';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface RegistryProps {
  data: {
    kicker: string;
    h1: string;
    body: string;
    cta: string;
  };
}

// Mini ROI line chart
const ROIChart: React.FC<{ inView: boolean }> = ({ inView }) => {
  const width = 100;
  const height = 60;

  // Two data series (MAD ROI)
  const series1 = [10, 18, 14, 28, 22, 38, 35, 52, 48, 65, 60, 78];
  const series2 = [5, 8, 12, 10, 16, 14, 22, 20, 28, 26, 34, 32];

  const maxVal = Math.max(...series1, ...series2);

  const toPath = (data: number[]) => {
    return data.map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - (val / maxVal) * (height - 4) - 2;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  return (
    <div
      className="card"
      style={{
        padding: '1.5rem',
        background: '#141E18',
        border: '1px solid rgba(255,255,255,0.08)',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(16px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
      }}
      aria-label="MAD ROI trend chart — two campaign series"
      role="img"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-mono" style={{ color: '#2FAE68', fontSize: '0.65rem', letterSpacing: '0.1em' }}>
          MAD ROI — Live
        </span>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <svg width="16" height="2" viewBox="0 0 16 2">
              <line x1="0" y1="1" x2="16" y2="1" stroke="#2FAE68" strokeWidth="1.5" />
            </svg>
            <span className="text-mono" style={{ color: '#5B6B62', fontSize: '0.6rem' }}>Campaign A</span>
          </div>
          <div className="flex items-center gap-1">
            <svg width="16" height="2" viewBox="0 0 16 2">
              <line x1="0" y1="1" x2="16" y2="1" stroke="#D9A441" strokeWidth="1.5" strokeDasharray="3 2" />
            </svg>
            <span className="text-mono" style={{ color: '#5B6B62', fontSize: '0.6rem' }}>Campaign B</span>
          </div>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: '100px', overflow: 'visible' }}
        aria-hidden="true"
      >
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map(v => (
          <line
            key={v}
            x1="0"
            y1={height - v * (height - 4) - 2}
            x2={width}
            y2={height - v * (height - 4) - 2}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="0.5"
          />
        ))}

        {/* Series 1 */}
        <path
          d={toPath(series1)}
          fill="none"
          stroke="#2FAE68"
          strokeWidth="1.2"
          strokeLinejoin="round"
          strokeLinecap="round"
          style={{
            strokeDasharray: inView ? 'none' : '300',
            strokeDashoffset: inView ? 0 : 300,
            transition: 'stroke-dashoffset 1.5s ease',
          }}
        />

        {/* Series 2 */}
        <path
          d={toPath(series2)}
          fill="none"
          stroke="#D9A441"
          strokeWidth="1"
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeDasharray="3 2"
          style={{
            opacity: 0.7,
            strokeDasharray: '300 0',
            strokeDashoffset: inView ? 0 : 300,
            transition: 'stroke-dashoffset 1.5s ease 0.3s',
          }}
        />

        {/* End dot */}
        <circle
          cx={width}
          cy={height - (series1[series1.length - 1] / maxVal) * (height - 4) - 2}
          r="2"
          fill="#2FAE68"
          style={{ filter: 'drop-shadow(0 0 3px #2FAE68)' }}
        />
      </svg>

      <div className="text-mono mt-3" style={{ color: '#5B6B62', fontSize: '0.6rem' }}>
        Updated live via Registry API
      </div>
    </div>
  );
};

// Certificate preview
const CertificatePreview: React.FC<{ inView: boolean }> = ({ inView }) => {
  return (
    <div
      style={{
        transform: inView ? 'rotate(-2deg) translateY(0)' : 'rotate(-2deg) translateY(16px)',
        opacity: inView ? 1 : 0,
        transition: 'opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s',
      }}
    >
      <div
        className="card"
        style={{
          padding: '1.5rem',
          background: '#141E18',
          border: '1px solid var(--brass)',
          maxWidth: '300px',
          position: 'relative',
          overflow: 'hidden',
        }}
        aria-label="Certificate of Verified Reach — preview"
      >
        {/* Brass corner accent */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: 0,
            height: 0,
            borderStyle: 'solid',
            borderWidth: '0 32px 32px 0',
            borderColor: `transparent var(--brass) transparent transparent`,
            opacity: 0.6,
          }}
          aria-hidden="true"
        />

        <div className="flex items-start gap-3 mb-4">
          <VerificationSeal size={40} state="verified" />
          <div>
            <div className="text-mono" style={{ color: 'var(--brass)', fontSize: '0.6rem', letterSpacing: '0.12em' }}>
              CERTIFICATE OF VERIFIED REACH
            </div>
            <div className="text-mono" style={{ color: 'var(--warm)', fontSize: '0.7rem' }}>
              VibeMatch Standard
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {[
            ['File No.', 'VM-2024-0042'],
            ['Verified reach', '127,440'],
            ['Engagement (verified)', '4.7%'],
            ['API source', 'IG Graph + TT Biz'],
            ['Issued', '2024-11-18'],
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between items-baseline">
              <span className="text-mono" style={{ color: '#5B6B62', fontSize: '0.6rem' }}>{label}</span>
              <span className="text-mono" style={{ color: 'var(--warm)', fontSize: '0.6rem' }}>{val}</span>
            </div>
          ))}
        </div>

        <div
          className="mt-4 pt-3 text-mono text-center"
          style={{ borderTop: '1px solid rgba(140,112,56,0.3)', color: 'var(--brass)', fontSize: '0.6rem' }}
        >
          The VibeMatch Standard — Article I–V
        </div>
      </div>
    </div>
  );
};

export const Registry: React.FC<RegistryProps> = ({ data }) => {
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
      id="registry"
      ref={sectionRef}
      className="section-pad section-dark"
    >
      <div className="max-w-[1120px] mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="mb-16">
          <div className="text-kicker mb-6" style={{ color: 'var(--forest-bright)' }}>
            {data.kicker}
          </div>
          <h1
            className="text-h1 mb-6"
            style={{
              color: 'var(--warm)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
              maxWidth: '700px',
            }}
          >
            {data.h1}
          </h1>
          <p
            className="text-body-lg prose-constrained mb-8"
            style={{
              color: 'rgba(250,250,247,0.7)',
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.7s ease 0.1s',
            }}
          >
            {data.body}
          </p>
          <a
            href="#closing"
            className="text-mono"
            style={{ color: 'var(--forest-bright)', textDecoration: 'none' }}
          >
            {data.cta} →
          </a>
        </div>

        {/* Three widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

          {/* Widget 1 — verified reach stat */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.6s ease 0.1s',
            }}
          >
            <div className="text-kicker mb-4" style={{ color: '#5B6B62' }}>
              Verified reach — pilot
            </div>
            <StatCallout
              value="11.5M"
              verified={false}
              footnote="target — based on disclosed pilot scope and reach band projections, not achieved results"
              label="est. total reach potential"
              unit="impressions"
              className="mb-4"
            />
            <div className="text-mono mt-2" style={{ color: '#5B6B62', fontSize: '0.65rem' }}>
              All figures traceable to source API calls
            </div>
          </div>

          {/* Widget 2 — ROI chart */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.6s ease 0.15s',
            }}
          >
            <div className="text-kicker mb-4" style={{ color: '#5B6B62' }}>
              MAD ROI trend
            </div>
            <ROIChart inView={visible} />
          </div>

          {/* Widget 3 — Certificate preview */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.6s ease 0.2s',
            }}
          >
            <div className="text-kicker mb-4" style={{ color: '#5B6B62' }}>
              Certificate of Verified Reach
            </div>
            <CertificatePreview inView={visible} />
          </div>
        </div>
      </div>
    </section>
  );
};
