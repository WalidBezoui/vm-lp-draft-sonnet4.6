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
  specs: { reach: string; er: string; fleet: string; platform: string };
}

// Mini lattice node row — one node per creator in the fleet
const NodeRow: React.FC<{ reach: string; fleet: string }> = ({ reach, fleet }) => {
  const match = fleet.match(/^(\d+)/);
  const count = match ? parseInt(match[1], 10) : 3;

  const [low] = reach.split('–').map(s => parseInt(s.replace(/[^0-9]/g, ''), 10));
  const sizeScale = Math.min(1, Math.max(0.4, (low || 50000) / 200000));
  const nodeSize = Math.round(6 + sizeScale * 6);
  const shown = Math.min(count, 8);

  return (
    <div className="flex items-center gap-1.5 flex-wrap" aria-hidden="true">
      {Array.from({ length: shown }).map((_, i) => (
        <svg key={i} width={nodeSize} height={nodeSize} viewBox={`0 0 ${nodeSize} ${nodeSize}`}>
          <circle
            cx={nodeSize / 2}
            cy={nodeSize / 2}
            r={nodeSize / 2 - 1}
            fill="#2FAE68"
            opacity={0.55 + (i / shown) * 0.45}
          />
        </svg>
      ))}
    </div>
  );
};

const SpecRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="pricing-spec">
    <span className="pricing-spec-label">{label}</span>
    <span className="pricing-spec-value">{value}</span>
  </div>
);

export const PricingCard: React.FC<PricingCardProps> = ({ tier, specs }) => {
  const isBrass = tier.accent === 'brass';
  const isFeatured = Boolean(tier.badge);

  return (
    <div
      className={[
        'pricing-card',
        isBrass ? 'pricing-card--brass' : '',
        isFeatured ? 'pricing-card--featured' : '',
      ].filter(Boolean).join(' ')}
    >
      {/*
        Featured badge. Sits centred on the card's top edge rather than
        hanging off the left corner, so it reads as a label for the whole
        card and can never collide with the tier tag beneath it.
      */}
      {tier.badge && (
        <div className="pricing-badge">
          <span className="pricing-badge-dot" aria-hidden="true" />
          {tier.badge}
        </div>
      )}

      {isBrass && (
        <div className="pricing-corner" aria-hidden="true" />
      )}

      {/* Tier tag */}
      <div
        className="text-kicker"
        style={{ color: isBrass ? 'var(--brass)' : 'var(--ink-muted)' }}
      >
        {tier.tag}
      </div>

      {/* Name */}
      <h3 className="text-h3" style={{ color: 'var(--ink)', marginTop: '0.75rem' }}>
        {tier.name}
      </h3>

      {/* Tagline */}
      <p className="pricing-tagline">{tier.tagline}</p>

      {/* Price */}
      <div className="pricing-price">
        <span className="pricing-price-num fraunces-onum">{tier.price}</span>
        <span className="pricing-price-cur text-mono">{tier.currency}</span>
      </div>
      <div className="text-mono pricing-duration">{tier.duration}</div>

      {/* Fleet nodes */}
      <div className="pricing-nodes">
        <NodeRow reach={tier.reach} fleet={tier.fleet} />
      </div>

      {/* Specs */}
      <div className="pricing-specs">
        <SpecRow label={specs.reach} value={tier.reach} />
        <SpecRow label={specs.er} value={tier.er} />
        <SpecRow label={specs.fleet} value={tier.fleet} />
        <SpecRow label={specs.platform} value={tier.platform} />
      </div>

      {/* Inclusions */}
      <ul className="pricing-inclusions">
        {tier.inclusions.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#closing"
        className="btn-primary pricing-cta"
        style={{ background: isBrass ? 'var(--brass-text)' : 'var(--forest-fill)' }}
      >
        {tier.cta}
      </a>
    </div>
  );
};
