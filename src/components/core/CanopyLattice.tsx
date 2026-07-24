import React, { useRef, useEffect, useMemo } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CanopyLatticeProps {
  clarity?: number;   // 0 = full fog, 1 = fully clear
  density?: number;   // 0–1, controls node count
  tint?: 'forest' | 'clay';
  className?: string;
}

interface NodeDef {
  x: number;         // 0–1 fraction
  y: number;
  r: number;         // base radius px
  depth: number;     // 0–1, for parallax depth feel
  glowR: number;
  verifyRank: number; // used to compute state from clarity
}

// Deterministic seeded pseudo-random (no Math.random)
function sr(seed: number): number {
  const x = Math.sin(seed + 1.5) * 43758.5453;
  return x - Math.floor(x);
}

// Build 38 nodes in a loose zellige-inspired 8-point lattice
const NODES: NodeDef[] = Array.from({ length: 38 }, (_, i) => {
  const cols = 7;
  const rows = Math.ceil(38 / cols);
  const col = i % cols;
  const row = Math.floor(i / cols);
  return {
    x: Math.max(0.02, Math.min(0.98, (col + 0.5) / cols + (sr(i * 3 + 1) - 0.5) * 0.12)),
    y: Math.max(0.02, Math.min(0.98, (row + 0.5) / rows + (sr(i * 3 + 2) - 0.5) * 0.12)),
    r: 2.5 + sr(i * 7 + 3) * 4.5,
    depth: sr(i * 11 + 5),
    glowR: 8 + sr(i * 13 + 7) * 10,
    verifyRank: sr(i * 17 + 9),
  };
});

type NodeState = 'dim' | 'pending' | 'verified';

function nodeState(n: NodeDef, clarity: number): NodeState {
  const threshold = 1 - clarity;
  if (n.verifyRank > threshold + 0.25) return 'verified';
  if (n.verifyRank > threshold) return 'pending';
  return 'dim';
}

export const CanopyLattice: React.FC<CanopyLatticeProps> = ({
  clarity = 0.5,
  density = 1,
  tint = 'forest',
  className = '',
}) => {
  const reducedMotion = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const animRef = useRef<number>(0);
  const startRef = useRef<number | null>(null);

  // Tint palette
  const palette = tint === 'clay'
    ? { mid: '#8B3A1C', bright: '#D4724A', ambient: '#3D1A0A' }
    : { mid: '#0F5C30', bright: '#2FAE68', ambient: '#050E08' };

  // Animate fog layers — extremely slow (100–160s equivalent)
  useEffect(() => {
    if (reducedMotion || !svgRef.current) return;

    const fog1 = svgRef.current.querySelector('.cl-fog1') as SVGElement | null;
    const fog2 = svgRef.current.querySelector('.cl-fog2') as SVGElement | null;
    const fog3 = svgRef.current.querySelector('.cl-fog3') as SVGElement | null;
    const fog4 = svgRef.current.querySelector('.cl-fog4') as SVGElement | null;

    let running = true;
    const tick = (ts: number) => {
      if (!running) return;
      if (startRef.current === null) startRef.current = ts;
      const t = ts - startRef.current;

      // 120s loop for fog1, etc.
      if (fog1) {
        const p1 = ((t % 120000) / 120000) * Math.PI * 2;
        fog1.setAttribute('transform', `translate(${Math.sin(p1) * 18},${Math.cos(p1 * 0.7) * 10})`);
      }
      if (fog2) {
        const p2 = ((t % 150000) / 150000) * Math.PI * 2;
        fog2.setAttribute('transform', `translate(${Math.sin(p2 + 1.2) * 14},${Math.cos(p2 * 0.5 + 0.8) * 12})`);
      }
      if (fog3) {
        const p3 = ((t % 100000) / 100000) * Math.PI * 2;
        fog3.setAttribute('transform', `translate(${Math.sin(p3 + 2.4) * 10},${Math.cos(p3 * 0.9 + 1.5) * 8})`);
      }
      if (fog4) {
        const p4 = ((t % 160000) / 160000) * Math.PI * 2;
        fog4.setAttribute('transform', `translate(${Math.sin(p4 + 3.6) * 20},${Math.cos(p4 * 0.6 + 2.1) * 14})`);
      }
      animRef.current = requestAnimationFrame(tick);
    };

    animRef.current = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(animRef.current);
    };
  }, [reducedMotion]);

  // Compute fog opacity from clarity
  const fogBase = Math.max(0.06, (1 - clarity) * 0.52);
  const visibleCount = Math.floor(NODES.length * Math.max(0.3, density));

  const nodeData = useMemo(() =>
    NODES.map(n => ({ ...n, state: nodeState(n, clarity) })),
    [clarity]
  );

  const uid = tint; // unique filter id suffix

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        ref={svgRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Fog filter 1 — broad, low freq */}
          <filter id={`fog1-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence type="fractalNoise" baseFrequency="0.007 0.012" numOctaves="3" seed="3" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="90" xChannelSelector="R" yChannelSelector="G" result="d" />
            <feGaussianBlur in="d" stdDeviation="25" />
          </filter>

          {/* Fog filter 2 — medium freq */}
          <filter id={`fog2-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence type="fractalNoise" baseFrequency="0.013 0.009" numOctaves="4" seed="8" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="65" xChannelSelector="G" yChannelSelector="R" result="d" />
            <feGaussianBlur in="d" stdDeviation="30" />
          </filter>

          {/* Fog filter 3 — finer, near fog */}
          <filter id={`fog3-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence type="fractalNoise" baseFrequency="0.018 0.010" numOctaves="2" seed="15" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="50" xChannelSelector="R" yChannelSelector="G" result="d" />
            <feGaussianBlur in="d" stdDeviation="20" />
          </filter>

          {/* Fog filter 4 — very wide, ambient */}
          <filter id={`fog4-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.005 0.008" numOctaves="2" seed="21" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="110" xChannelSelector="G" yChannelSelector="R" result="d" />
            <feGaussianBlur in="d" stdDeviation="40" />
          </filter>

          {/* Node glow */}
          <filter id={`nglow-${uid}`} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" in="SourceGraphic" result="b" />
            <feComposite in="SourceGraphic" in2="b" operator="over" />
          </filter>

          {/* Subtle grain */}
          <filter id={`grain-${uid}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.92" numOctaves="4" stitchTiles="stitch" result="n" />
            <feColorMatrix type="saturate" values="0" in="n" result="gn" />
            <feBlend in="SourceGraphic" in2="gn" mode="overlay" result="out" />
          </filter>
        </defs>

        {/* Dark ambient base */}
        <rect width="100%" height="100%" fill={palette.ambient} opacity="0.12" />

        {/* Fog layer 1 — far, dominant */}
        <ellipse
          className="cl-fog1"
          cx="50%" cy="42%"
          rx="72%" ry="60%"
          fill={palette.mid}
          filter={`url(#fog1-${uid})`}
          opacity={fogBase * 0.9}
          style={{ mixBlendMode: 'soft-light' }}
        />

        {/* Fog layer 2 — mid, offset left */}
        <ellipse
          className="cl-fog2"
          cx="32%" cy="58%"
          rx="58%" ry="50%"
          fill={palette.mid}
          filter={`url(#fog2-${uid})`}
          opacity={fogBase * 0.7}
          style={{ mixBlendMode: 'soft-light' }}
        />

        {/* Fog layer 3 — near, right */}
        <ellipse
          className="cl-fog3"
          cx="68%" cy="28%"
          rx="44%" ry="38%"
          fill={palette.mid}
          filter={`url(#fog3-${uid})`}
          opacity={fogBase * 0.55}
          style={{ mixBlendMode: 'soft-light' }}
        />

        {/* Fog layer 4 — very wide ambient glow */}
        <ellipse
          className="cl-fog4"
          cx="50%" cy="50%"
          rx="85%" ry="75%"
          fill={palette.ambient}
          filter={`url(#fog4-${uid})`}
          opacity={fogBase * 0.4}
          style={{ mixBlendMode: 'multiply' }}
        />

        {/* Lattice nodes */}
        <g>
          {nodeData.slice(0, visibleCount).map((nd, i) => {
            const cx = `${(nd.x * 100).toFixed(3)}%`;
            const cy = `${(nd.y * 100).toFixed(3)}%`;
            const scale = 0.5 + nd.depth * 0.5;
            const r = nd.r * scale;

            if (nd.state === 'verified') {
              const glowA = (0.08 + clarity * 0.12).toFixed(3);
              const coreA = (0.45 + clarity * 0.5).toFixed(3);
              return (
                <g key={i}>
                  {/* Outer glow halo */}
                  <circle
                    cx={cx} cy={cy}
                    r={r + nd.glowR * clarity * 0.6}
                    fill={palette.bright}
                    opacity={glowA}
                    style={{ mixBlendMode: 'screen' }}
                  />
                  {/* Mid glow */}
                  <circle
                    cx={cx} cy={cy}
                    r={r + 4 * clarity}
                    fill={palette.bright}
                    opacity={(parseFloat(glowA) * 2).toFixed(3)}
                    style={{ mixBlendMode: 'screen' }}
                    filter={`url(#nglow-${uid})`}
                  />
                  {/* Core dot */}
                  <circle
                    cx={cx} cy={cy}
                    r={r}
                    fill={palette.bright}
                    opacity={coreA}
                  />
                </g>
              );
            }

            if (nd.state === 'pending') {
              return (
                <circle
                  key={i}
                  cx={cx} cy={cy}
                  r={r}
                  fill="none"
                  stroke="#D9A441"
                  strokeWidth="0.9"
                  strokeDasharray="2.5 2.5"
                  opacity={0.35 + clarity * 0.2}
                />
              );
            }

            // dim
            return (
              <circle
                key={i}
                cx={cx} cy={cy}
                r={r * 0.55}
                fill={palette.mid}
                opacity={0.12 + nd.depth * 0.08}
              />
            );
          })}
        </g>

        {/* Verified node connecting lines — appear at high clarity */}
        {clarity > 0.5 && (
          <g opacity={(Math.min(1, (clarity - 0.5) * 2) * 0.25).toFixed(3)}>
            {nodeData.slice(0, visibleCount).map((nd, i) => {
              if (nd.state !== 'verified') return null;
              // Connect to nearest verified neighbour
              const next = nodeData.slice(i + 1, visibleCount).find(n => n.state === 'verified');
              if (!next) return null;
              const dist = Math.sqrt(Math.pow(nd.x - next.x, 2) + Math.pow(nd.y - next.y, 2));
              if (dist > 0.25) return null;
              return (
                <line
                  key={`l-${i}`}
                  x1={`${(nd.x * 100).toFixed(2)}%`}
                  y1={`${(nd.y * 100).toFixed(2)}%`}
                  x2={`${(next.x * 100).toFixed(2)}%`}
                  y2={`${(next.y * 100).toFixed(2)}%`}
                  stroke={palette.bright}
                  strokeWidth="0.5"
                  strokeDasharray="3 4"
                />
              );
            })}
          </g>
        )}

        {/* Mandatory grain overlay */}
        <rect
          width="100%" height="100%"
          filter={`url(#grain-${uid})`}
          opacity="0.025"
          style={{ mixBlendMode: 'overlay' }}
        />
      </svg>

      {/* CSS grain layer */}
      <div className="grain-overlay" />
    </div>
  );
};
