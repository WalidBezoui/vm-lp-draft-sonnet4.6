import React, { useEffect, useId, useRef } from 'react';

interface VerificationSealProps {
  state?: 'verified' | 'pending' | 'flagged';
  size?: number;
  animate?: boolean;
  className?: string;
}

export const VerificationSeal: React.FC<VerificationSealProps> = ({
  state = 'verified',
  size = 64,
  animate = false,
  className = '',
}) => {
  const pathRef = useRef<SVGPathElement>(null);
  // The seal renders in the nav and again inside the Registry certificate.
  // A hard-coded filter id collides between instances — in SVG the *first*
  // matching id in the document wins, so the second seal silently borrows
  // the first one's filter. useId gives each instance its own.
  const glowId = `seal-glow-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    if (!animate || !pathRef.current) return;
    const timeout = setTimeout(() => {
      pathRef.current?.classList.add('drawn');
    }, 200);
    return () => clearTimeout(timeout);
  }, [animate]);

  const color =
    state === 'verified' ? '#1B8A4F' :
    state === 'pending'  ? '#D9A441' :
    '#B5453F';

  const textColor = state === 'verified' ? '#2FAE68' : color;

  // 8-point star path
  const starPoints = (cx: number, cy: number, r1: number, r2: number, n: number) => {
    const pts: string[] = [];
    for (let i = 0; i < n * 2; i++) {
      const angle = (i * Math.PI) / n - Math.PI / 2;
      const r = i % 2 === 0 ? r1 : r2;
      pts.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`);
    }
    return `M ${pts.join(' L ')} Z`;
  };

  const cx = size / 2;
  const cy = size / 2;
  const r1 = size * 0.44;
  const r2 = size * 0.26;
  const starPath = starPoints(cx, cy, r1, r2, 8);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      role="img"
      aria-label={`Verification seal — ${state}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Star background */}
      <path
        d={starPath}
        fill={color}
        opacity={state === 'verified' ? 0.12 : 0.08}
      />

      {/* Star outline */}
      <path
        ref={pathRef}
        d={starPath}
        fill="none"
        stroke={color}
        strokeWidth={size * 0.025}
        className={animate ? 'seal-path' : ''}
        strokeLinejoin="round"
        filter={`url(#${glowId})`}
      />

      {/* Inner ring */}
      <circle
        cx={cx}
        cy={cy}
        r={r2 * 0.9}
        fill="none"
        stroke={color}
        strokeWidth={size * 0.018}
        opacity={0.6}
      />

      {/* Center mark */}
      {state === 'verified' && (
        <g>
          {/* Vertical bar */}
          <line
            x1={cx}
            y1={cy - r2 * 0.45}
            x2={cx}
            y2={cy + r2 * 0.15}
            stroke={textColor}
            strokeWidth={size * 0.04}
            strokeLinecap="round"
          />
          {/* Tick */}
          <line
            x1={cx - r2 * 0.28}
            y1={cy + r2 * 0.02}
            x2={cx}
            y2={cy + r2 * 0.28}
            stroke={textColor}
            strokeWidth={size * 0.04}
            strokeLinecap="round"
          />
          {/* Dot */}
          <circle cx={cx} cy={cy + r2 * 0.48} r={size * 0.03} fill={textColor} />
        </g>
      )}

      {state === 'pending' && (
        <text
          x={cx}
          y={cy + size * 0.065}
          textAnchor="middle"
          fill={color}
          fontSize={size * 0.22}
          fontFamily="JetBrains Mono, monospace"
          fontWeight="400"
        >
          ?
        </text>
      )}

      {state === 'flagged' && (
        <text
          x={cx}
          y={cy + size * 0.065}
          textAnchor="middle"
          fill={color}
          fontSize={size * 0.22}
          fontFamily="JetBrains Mono, monospace"
          fontWeight="400"
        >
          !
        </text>
      )}
    </svg>
  );
};
