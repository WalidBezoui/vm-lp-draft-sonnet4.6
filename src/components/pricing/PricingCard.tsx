import React from 'react';

interface PricingTier {
  id: string;
  tag: string;
  name: string;
  tagline: string;
  price: string;
  currency: string;
  duration: string;
  reach: string;
  er: string;
  fleet: string;
  platform: string;
  inclusions: string[];
  cta: string;
  accent: string;
  badge: string | null;
}

interface PricingCardProps {
  tier: PricingTier;
}

// Mini lattice node row per card
const NodeRow: React.FC<{ reach: string; fleet: string }> = ({ reach, fleet }) => {
  // Parse fleet count
  const match = fleet.match(/^(\d+)/);
  const count = match ? parseInt(match[1]) : 3;

  // Parse reach band for node sizes
  const [low] = reach.split('–').map(s => parseInt(s.replace(/[^0-9]/g, '')));
  const sizeScale = Math.min(1, Math.max(0.4, low / 200000));
  const nodeSize = Math.round(6 + sizeScale * 8);

  return (
    <div className="flex items-center gap-2 my-4" aria-hidden="true">
      {Array.from({ length: Math.min(count, 8) }).map((_, i) => (
        <svg key={i} width={nodeSize} height={nodeSize} viewBox={`0 0 ${nodeSize} ${nodeSize}`}>
          <circle
            cx={nodeSize / 2}
            cy={nodeSize / 2}
            r={nodeSize / 2 - 1}
            fill="#2FAE68"
            opacity={0.6 + (i / count) * 0.4}
            style={{ filter: 'drop-shadow(0 0 2px #2FAE6866)' }}
          />
        </svg>
      ))}
    </div>
  );
};

export const PricingCard: React.FC<PricingCardProps> = ({ tier }) => {
  const isBrass = tier.accent === 'brass';

  return (
    <div
      className={`card flex flex-col h-full ${isBrass ? 'pricing-card-enterprise' : ''}`}
      style={{
        padding: '1.75rem',
        position: 'relative',
        borderColor: isBrass ? 'var(--brass)' : 'var(--hairline)',
      }}
    >
      {/* Badge */}
      {tier.badge && (
        <div
          style={{
            position: 'absolute',
            top: '-1px',
            left: '1.75rem',
            background: 'var(--warm)',
            border: '1px solid var(--hairline)',
            borderTop: 'none',
            padding: '0.2rem 0.6rem',
            borderRadius: '0 0 6px 6px',
          }}
        >
          <span className="text-kicker" style={{ color: 'var(--ink-muted)', fontSize: '0.65rem' }}>
            {tier.badge}
          </span>
        </div>
      )}

      {/* Brass corner */}
      {isBrass && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: 0,
            height: 0,
            borderStyle: 'solid',
            borderWidth: '0 28px 28px 0',
            borderColor: `transparent var(--brass) transparent transparent`,
            opacity: 0.5,
          }}
          aria-hidden="true"
        />
      )}

      {/* Mono tier tag */}
      <div className="text-kicker mb-4" style={{ color: isBrass ? 'var(--brass)' : 'var(--ink-muted)' }}>
        {tier.tag}
      </div>

      {/* Name */}
      <h3 className="text-h3 mb-1" style={{ color: 'var(--ink)' }}>
        {tier.name}
      </h3>

      {/* Italic tagline */}
      <p
        style={{
          fontFamily: 'Fraunces, Georgia, serif',
          fontStyle: 'italic',
          fontSize: '0.95rem',
          color: 'var(--ink-muted)',
          marginBottom: '1.25rem',
          lineHeight: 1.5,
        }}
      >
        {tier.tagline}
      </p>

      {/* Price — Fraunces */}
      <div className="flex items-baseline gap-2 mb-1">
        <span
          className="fraunces-onum"
          style={{
            fontFamily: 'Fraunces, Georgia, serif',
            fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
            fontWeight: 600,
            color: 'var(--ink)',
            lineHeight: 1,
          }}
        >
          {tier.price}
        </span>
        <span
          className="text-mono"
          style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}
        >
          {tier.currency}
        </span>
      </div>

      {/* Duration */}
      <div className="text-mono mb-4" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
        {tier.duration}
      </div>

      {/* Node row */}
      <NodeRow reach={tier.reach} fleet={tier.fleet} />

      {/* Reach / ER — mono */}
      <div className="space-y-1 mb-6">
        <div className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
          Reach: <span style={{ color: 'var(--ink)' }}>{tier.reach}</span>
        </div>
        <div className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
          ER: <span style={{ color: 'var(--ink)' }}>{tier.er}</span>
        </div>
        <div className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
          Fleet: <span style={{ color: 'var(--ink)' }}>{tier.fleet}</span>
        </div>
        <div className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
          Platform: <span style={{ color: 'var(--ink)' }}>{tier.platform}</span>
        </div>
      </div>

      {/* Inclusions — plain typographic lines, no icons */}
      <div className="space-y-2 mb-8 flex-1">
        {tier.inclusions.map((item, i) => (
          <p
            key={i}
            className="text-body"
            style={{ color: 'var(--ink)', fontSize: '0.875rem' }}
          >
            {item}
          </p>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#closing"
        className="btn-primary w-full text-center justify-center"
        style={{
          background: isBrass ? 'var(--brass)' : 'var(--forest)',
          marginTop: 'auto',
        }}
      >
        {tier.cta}
      </a>
    </div>
  );
};
