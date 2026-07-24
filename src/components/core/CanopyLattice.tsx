import React, { useEffect, useMemo, useRef, useState } from 'react';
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

const PALETTES = {
  forest: { mid: '#0F5C30', bright: '#2FAE68', ambient: '#050E08' },
  clay: { mid: '#8B3A1C', bright: '#D4724A', ambient: '#3D1A0A' },
} as const;

/**
 * Fog layers.
 *
 * Previously these were SVG <ellipse> elements running feTurbulence +
 * feDisplacementMap + feGaussianBlur, re-positioned on every rAF tick. That
 * forced the browser to re-rasterise four full-screen filter chains at 60fps,
 * per instance, for every CanopyLattice on the page — the single largest
 * source of scroll jank.
 *
 * They are now plain divs painted with a multi-stop radial-gradient whose
 * long, soft tail reproduces the diffuse edge without any filter at all —
 * no filter region to allocate, no offscreen buffer, no re-rasterisation.
 * Each layer is then only *transformed* by a CSS keyframe animation, which
 * the compositor runs on the GPU at zero layout or paint cost, and the
 * animations are paused whenever the lattice is off-screen.
 */
const FOG_LAYERS = [
  { cls: 'cl-fog-1', w: '150%', h: '130%', top: '-18%', left: '-25%', mult: 0.9, blend: 'soft-light' },
  { cls: 'cl-fog-2', w: '120%', h: '110%', top: '5%', left: '-30%', mult: 0.7, blend: 'soft-light' },
  { cls: 'cl-fog-3', w: '95%', h: '85%', top: '-16%', left: '22%', mult: 0.55, blend: 'soft-light' },
  { cls: 'cl-fog-4', w: '175%', h: '160%', top: '-30%', left: '-38%', mult: 0.4, blend: 'multiply' },
] as const;

export const CanopyLattice: React.FC<CanopyLatticeProps> = ({
  clarity = 0.5,
  density = 1,
  tint = 'forest',
  className = '',
}) => {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(false);

  const palette = PALETTES[tint];

  // Quantise clarity so scroll-driven parents can pass a continuously changing
  // value without forcing a re-render of the node lattice on every frame.
  const q = Math.round(Math.min(1, Math.max(0, clarity)) * 20) / 20;

  // Only animate while the lattice is actually in (or near) the viewport.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { rootMargin: '200px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fogBase = Math.max(0.06, (1 - q) * 0.52);
  const visibleCount = Math.floor(NODES.length * Math.max(0.3, density));

  const nodeData = useMemo(
    () => NODES.map(n => ({ ...n, state: nodeState(n, q) })),
    [q]
  );

  const animating = onScreen && !reducedMotion;
  const fogColor = (blend: string) => (blend === 'multiply' ? palette.ambient : palette.mid);

  const nodes = useMemo(() => nodeData.slice(0, visibleCount).map((nd, i) => {
    const cx = `${(nd.x * 100).toFixed(3)}%`;
    const cy = `${(nd.y * 100).toFixed(3)}%`;
    const scale = 0.5 + nd.depth * 0.5;
    const r = nd.r * scale;

    if (nd.state === 'verified') {
      const glowA = 0.08 + q * 0.12;
      const coreA = 0.45 + q * 0.5;
      return (
        <g key={i}>
          {/* Outer halo — layered circles instead of an SVG blur filter */}
          <circle
            cx={cx} cy={cy}
            r={r + nd.glowR * q * 0.6}
            fill={palette.bright}
            opacity={glowA.toFixed(3)}
            style={{ mixBlendMode: 'screen' }}
          />
          <circle
            cx={cx} cy={cy}
            r={r + 4 * q}
            fill={palette.bright}
            opacity={(glowA * 1.8).toFixed(3)}
            style={{ mixBlendMode: 'screen' }}
          />
          <circle cx={cx} cy={cy} r={r} fill={palette.bright} opacity={coreA.toFixed(3)} />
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
          opacity={0.35 + q * 0.2}
        />
      );
    }

    return (
      <circle
        key={i}
        cx={cx} cy={cy}
        r={r * 0.55}
        fill={palette.mid}
        opacity={0.12 + nd.depth * 0.08}
      />
    );
  }), [nodeData, visibleCount, q, palette]);

  const links = useMemo(() => {
    if (q <= 0.5) return null;
    return (
      <g opacity={(Math.min(1, (q - 0.5) * 2) * 0.25).toFixed(3)}>
        {nodeData.slice(0, visibleCount).map((nd, i) => {
          if (nd.state !== 'verified') return null;
          const next = nodeData.slice(i + 1, visibleCount).find(n => n.state === 'verified');
          if (!next) return null;
          const dist = Math.hypot(nd.x - next.x, nd.y - next.y);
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
    );
  }, [nodeData, visibleCount, q, palette]);

  return (
    <div
      ref={rootRef}
      className={`canopy-lattice absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Ambient base wash */}
      <div
        className="absolute inset-0"
        style={{ background: palette.ambient, opacity: 0.12 }}
      />

      {/* Fog — GPU-composited, blurred gradient blobs */}
      {FOG_LAYERS.map(layer => (
        <div
          key={layer.cls}
          className={`cl-fog ${layer.cls}`}
          style={{
            width: layer.w,
            height: layer.h,
            top: layer.top,
            left: layer.left,
            opacity: fogBase * layer.mult,
            // Multi-stop radial gradient with a long soft tail. This gives
            // the same diffuse edge a blur() would, but costs nothing: no
            // filter region to allocate and no offscreen buffer to blur.
            background: `radial-gradient(closest-side, ${fogColor(layer.blend)} 0%, ${fogColor(layer.blend)}b3 32%, ${fogColor(layer.blend)}59 58%, ${fogColor(layer.blend)}1a 78%, ${fogColor(layer.blend)}00 100%)`,
            mixBlendMode: layer.blend as React.CSSProperties['mixBlendMode'],
            animationPlayState: animating ? 'running' : 'paused',
            willChange: animating ? 'transform' : 'auto',
          }}
        />
      ))}

      {/* Lattice nodes — cheap, filter-free vector layer */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <g>{nodes}</g>
        {links}
      </svg>

      {/* Grain overlay */}
      <div className="grain-overlay" />
    </div>
  );
};
