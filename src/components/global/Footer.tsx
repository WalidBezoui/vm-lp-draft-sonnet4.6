import React from 'react';

interface FooterProps {
  data: {
    tagline: string;
    legal: string;
    cndp: string;
    contact: string;
    links: string[];
    copyright: string;
  };
}

export const Footer: React.FC<FooterProps> = ({ data }) => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--warm-2)',
        borderTop: '1px solid var(--hairline)',
        padding: '4rem 1.5rem 3rem',
      }}
      role="contentinfo"
    >
      <div className="max-w-[1120px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div
              className="font-outfit mb-2"
              style={{
                fontFamily: 'Outfit, system-ui, sans-serif',
                fontWeight: 600,
                fontSize: '1rem',
                color: 'var(--ink)',
                letterSpacing: '-0.01em',
              }}
            >
              VibeMatch
            </div>
            <p
              className="text-body"
              style={{ color: 'var(--ink-muted)', fontSize: '0.875rem', maxWidth: '28ch' }}
            >
              {data.tagline}
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="text-kicker mb-4">Navigation</div>
            <div className="space-y-2">
              {['#mechanism', '#pricing', '#case-files', '#faq'].map((href, i) => (
                <a
                  key={i}
                  href={href}
                  className="block text-body"
                  style={{ color: 'var(--ink-muted)', fontSize: '0.875rem', textDecoration: 'none' }}
                >
                  {data.links[i]}
                </a>
              ))}
            </div>
          </div>

          {/* Legal & contact */}
          <div>
            <div className="text-kicker mb-4">Legal & contact</div>
            <div className="space-y-2">
              <p className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
                {data.legal}
              </p>
              <p className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
                {data.cndp}
              </p>
              <a
                href={`mailto:${data.contact}`}
                className="text-mono"
                style={{ color: 'var(--forest-text)', fontSize: '0.7rem', textDecoration: 'none', display: 'block' }}
              >
                {data.contact}
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          style={{
            borderTop: '1px solid var(--hairline)',
            paddingTop: '1.5rem',
          }}
        >
          <p className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.65rem' }}>
            {data.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
