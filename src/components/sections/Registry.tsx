import React, { useRef, useState, useEffect } from 'react';
import { VerificationSeal } from '../core/VerificationSeal';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface RegistryData {
  kicker: string; h1: string; body: string; cta: string;
  console: string; consoleMeta: string;
  reachTitle: string; reachChip: string; reachUnit: string; reachLabel: string; reachNote: string;
  roiTitle: string; roiChip: string; roiUnit: string; roiLabel: string; roiNote: string;
  roiChartAlt: string; campaignA: string; campaignB: string;
  certTitle: string; certChip: string; certIssuer: string; certNote: string; certFoot: string;
  certRows: string[];
}

interface RegistryProps { data: RegistryData; }

/* ── Module 1 — verified reach ─────────────────────────────── */
const ReachModule: React.FC<{ inView: boolean; d: RegistryData }> = ({ inView, d }) => {
  const target = 11.5;
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      if (p >= 1) { setVal(target); return; }
      setVal(target * (1 - Math.pow(1 - p, 3)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <div className="reg-module">
      <div className="reg-module-head">
        <span className="reg-module-title">{d.reachTitle}</span>
        <span className="reg-chip reg-chip--target">{d.reachChip}</span>
      </div>

      <div className="reg-metric">
        <span className="reg-metric-value">{val.toFixed(1)}M</span>
        <span className="reg-metric-unit">{d.reachUnit}</span>
      </div>
      <div className="reg-metric-label">{d.reachLabel}</div>

      {/* Band bar — shows this is a projected range, not a fixed result */}
      <div className="reg-band" aria-hidden="true">
        <div className="reg-band-track">
          <div
            className="reg-band-fill"
            style={{ width: inView ? '72%' : '0%' }}
          />
        </div>
        <div className="reg-band-scale">
          <span>0</span>
          <span>16M</span>
        </div>
      </div>

      <p className="reg-note">{d.reachNote}</p>
    </div>
  );
};

/* ── Module 2 — ROI trend ──────────────────────────────────── */
const ROIModule: React.FC<{ inView: boolean; d: RegistryData }> = ({ inView, d }) => {
  const W = 100;
  const H = 46;

  const series1 = [10, 18, 14, 28, 22, 38, 35, 52, 48, 65, 60, 78];
  const series2 = [5, 8, 12, 10, 16, 14, 22, 20, 28, 26, 34, 32];
  const maxVal = Math.max(...series1, ...series2);

  const pt = (val: number, i: number, len: number) => [
    (i / (len - 1)) * W,
    H - (val / maxVal) * (H - 4) - 2,
  ];
  const toPath = (d: number[]) =>
    d.map((v, i) => `${i === 0 ? 'M' : 'L'} ${pt(v, i, d.length).map(n => n.toFixed(2)).join(' ')}`).join(' ');
  const toArea = (d: number[]) =>
    `${toPath(d)} L ${W} ${H} L 0 ${H} Z`;

  const [ex, ey] = pt(series1[series1.length - 1], series1.length - 1, series1.length);

  return (
    <div className="reg-module">
      <div className="reg-module-head">
        <span className="reg-module-title">{d.roiTitle}</span>
        <span className="reg-chip reg-chip--live">
          <span className="reg-pulse" aria-hidden="true" />
          {d.roiChip}
        </span>
      </div>

      <div className="reg-metric">
        <span className="reg-metric-value">2.4×</span>
        <span className="reg-metric-unit">{d.roiUnit}</span>
      </div>
      <div className="reg-metric-label">{d.roiLabel}</div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="reg-chart"
        preserveAspectRatio="none"
        role="img"
        aria-label={d.roiChartAlt}
      >
        <defs>
          <linearGradient id="reg-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2FAE68" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2FAE68" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 0.5, 1].map(v => (
          <line
            key={v}
            x1="0" x2={W}
            y1={H - v * (H - 4) - 2}
            y2={H - v * (H - 4) - 2}
            stroke="rgba(250,250,247,0.08)"
            strokeWidth="0.4"
            vectorEffect="non-scaling-stroke"
          />
        ))}

        <path
          d={toArea(series1)}
          fill="url(#reg-area)"
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.5s' }}
        />
        <path
          d={toPath(series2)}
          fill="none"
          stroke="#D9A441"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ opacity: inView ? 0.75 : 0, transition: 'opacity 0.8s ease 0.4s' }}
        />
        <path
          className={`reg-line ${inView ? 'drawn' : ''}`}
          d={toPath(series1)}
          fill="none"
          stroke="#2FAE68"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx={ex} cy={ey} r="1.8"
          fill="#2FAE68"
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.4s ease 1.2s' }}
        />
      </svg>

      <div className="reg-legend">
        <span className="reg-legend-item">
          <span className="reg-swatch reg-swatch--a" aria-hidden="true" />
          {d.campaignA}
        </span>
        <span className="reg-legend-item">
          <span className="reg-swatch reg-swatch--b" aria-hidden="true" />
          {d.campaignB}
        </span>
      </div>

      <p className="reg-note">{d.roiNote}</p>
    </div>
  );
};

/* ── Module 3 — certificate ────────────────────────────────── */
const CertificateModule: React.FC<{ inView: boolean; d: RegistryData }> = ({ inView, d }) => (
  <div className="reg-module">
    <div className="reg-module-head">
      <span className="reg-module-title">{d.certTitle}</span>
      <span className="reg-chip reg-chip--sealed">{d.certChip}</span>
    </div>

    <div className={`reg-cert ${inView ? 'is-in' : ''}`}>
      <div className="reg-cert-head">
        <VerificationSeal size={34} state="verified" />
        <div style={{ minWidth: 0 }}>
          <div className="reg-cert-kicker">{d.certTitle}</div>
          <div className="reg-cert-title">{d.certIssuer}</div>
        </div>
      </div>

      <dl className="reg-cert-rows">
        {['VM-2024-0042', '127,440', '4.7%', 'IG Graph + TT Biz', '2024-11-18']
          .map((val, i) => [d.certRows[i], val])
          .map(([label, val]) => (
          <div key={label} className="reg-cert-row">
            <dt>{label}</dt>
            <dd>{val}</dd>
          </div>
          ))}
      </dl>

      <div className="reg-cert-foot">{d.certFoot}</div>
    </div>

    <p className="reg-note">{d.certNote}</p>
  </div>
);

export const Registry: React.FC<RegistryProps> = ({ data }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.12 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const visible = inView || reducedMotion;

  // Split the headline into its two clauses so the parallel structure of the
  // sentence is expressed typographically instead of running as one block.
  // Falls back to the raw string if the copy ever stops being two sentences.
  const clauses = data.h1.split(/(?<=\.)\s+/).filter(Boolean);
  const split = clauses.length === 2;

  return (
    <section
      id="registry"
      ref={sectionRef}
      className="section-pad section-dark"
    >
      <div className="max-w-[1120px] mx-auto px-6 lg:px-12">

        {/* ── Header ── */}
        <div className={`reg-header ${visible ? 'is-in' : ''}`}>
          <div className="reg-kicker">
            <span className="reg-kicker-rule" aria-hidden="true" />
            {data.kicker}
          </div>

          {/* aria-label carries the un-split sentence: the two spans are
              block-level, so without it the accessible name would run the
              clauses together as "traceable.Every dirham". */}
          <h2 className="reg-h1" aria-label={data.h1}>
            {split ? (
              <>
                <span className="reg-h1-a">{clauses[0]}</span>
                <span className="reg-h1-b">{clauses[1]}</span>
              </>
            ) : data.h1}
          </h2>

          <div className="reg-header-grid">
            <p className="reg-body">{data.body}</p>

            <a href="#closing" className="reg-cta">
              {data.cta}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* ── Console ── */}
        <div className={`reg-console ${visible ? 'is-in' : ''}`}>
          <div className="reg-console-bar">
            <span className="reg-console-label">
              <span className="reg-pulse" aria-hidden="true" />
              {data.console}
            </span>
            <span className="reg-console-meta">
              {data.consoleMeta}
            </span>
          </div>

          <div className="reg-console-grid">
            <ReachModule inView={visible} d={data} />
            <ROIModule inView={visible} d={data} />
            <CertificateModule inView={visible} d={data} />
          </div>
        </div>
      </div>
    </section>
  );
};
