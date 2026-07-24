import React from 'react';

interface RetainerData {
  name: string;
  subtitle: string;
  tagline: string;
  price: string;
  inclusions: string[];
  cta: string;
}

interface RetainerCardProps {
  data: RetainerData;
}

export const RetainerCard: React.FC<RetainerCardProps> = ({ data }) => {
  return (
    <div
      className="pricing-card-retainer"
      style={{
        border: '1px dashed var(--clay)',
        borderRadius: '12px',
        padding: '2rem',
        background: 'rgba(181,89,42,0.03)',
      }}
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">

        {/* Left: identity */}
        <div className="flex-1 min-w-0">
          <div className="text-kicker mb-3" style={{ color: 'var(--clay)' }}>
            Standing Retainer
          </div>
          <h3 className="text-h3 mb-1" style={{ color: 'var(--ink)' }}>
            {data.name}
          </h3>
          <p className="text-mono mb-2" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
            {data.subtitle}
          </p>
          <p
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontStyle: 'italic',
              fontSize: '0.95rem',
              color: 'var(--ink-muted)',
            }}
          >
            {data.tagline}
          </p>
        </div>

        {/* Center: price note */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            background: 'rgba(181,89,42,0.06)',
            borderRadius: '8px',
            border: '1px solid rgba(181,89,42,0.2)',
            flexShrink: 0,
            maxWidth: '240px',
          }}
        >
          <div className="text-kicker mb-2" style={{ color: 'var(--clay)' }}>Investment</div>
          <p
            className="text-body"
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: '1.1rem',
              color: 'var(--ink)',
            }}
          >
            {data.price}
          </p>
          <p className="text-mono mt-2" style={{ color: 'var(--ink-muted)', fontSize: '0.65rem' }}>
            Never a fixed number — scoped to your seasonal footprint
          </p>
        </div>

        {/* Right: inclusions + CTA */}
        <div className="flex-1 min-w-0">
          <div className="text-kicker mb-3" style={{ color: 'var(--ink-muted)' }}>Includes</div>
          <div className="space-y-2 mb-6">
            {data.inclusions.map((item, i) => (
              <p key={i} className="text-body" style={{ color: 'var(--ink)', fontSize: '0.875rem' }}>
                {item}
              </p>
            ))}
          </div>
          <a
            href="#closing"
            className="btn-primary"
            style={{ background: 'var(--clay)' }}
          >
            {data.cta}
          </a>
        </div>
      </div>
    </div>
  );
};
