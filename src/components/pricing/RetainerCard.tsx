import React from 'react';

interface RetainerData {
  name: string;
  subtitle: string;
  tagline: string;
  price: string;
  inclusions: string[];
  cta: string;
  badge: string;
  investment: string;
  investmentNote: string;
  includes: string;
}

interface RetainerCardProps {
  data: RetainerData;
}

export const RetainerCard: React.FC<RetainerCardProps> = ({ data }) => {
  return (
    <div className="retainer">
      {/* Identity */}
      <div className="retainer-col">
        <div className="text-kicker" style={{ color: 'var(--clay)' }}>
          {data.badge}
        </div>
        <h3 className="text-h3" style={{ color: 'var(--ink)', marginTop: '0.75rem' }}>
          {data.name}
        </h3>
        <p className="text-mono retainer-subtitle">{data.subtitle}</p>
        <p className="retainer-tagline">{data.tagline}</p>
      </div>

      {/* Investment */}
      <div className="retainer-price">
        <div className="text-kicker" style={{ color: 'var(--clay)' }}>{data.investment}</div>
        <p className="retainer-price-value">{data.price}</p>
        <p className="retainer-price-note">{data.investmentNote}</p>
      </div>

      {/* Inclusions + CTA */}
      <div className="retainer-col">
        <div className="text-kicker" style={{ color: 'var(--ink-muted)' }}>{data.includes}</div>
        <ul className="retainer-inclusions">
          {data.inclusions.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        <a href="#closing" className="btn-primary retainer-cta" style={{ background: 'var(--clay)' }}>
          {data.cta}
        </a>
      </div>
    </div>
  );
};
