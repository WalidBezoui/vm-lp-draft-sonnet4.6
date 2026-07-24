import React, { useEffect, useRef } from 'react';

interface ProofDrawerProps {
  open: boolean;
  onClose: () => void;
  trigger: string;
  methodology: string;
  sampleSize: string;
  source: string;
  sourceUrl?: string;
}

export const ProofDrawer: React.FC<ProofDrawerProps> = ({
  open,
  onClose,
  trigger,
  methodology,
  sampleSize,
  source,
  sourceUrl,
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => closeRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`proof-drawer-overlay ${open ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className={`proof-drawer ${open ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Evidence panel"
      >
        <div className="flex items-center justify-between mb-8">
          <span className="text-kicker">Source methodology</span>
          <button
            ref={closeRef}
            onClick={onClose}
            className="text-mono hover:text-ink transition-colors"
            style={{ color: 'var(--ink-muted)', fontSize: '0.75rem', letterSpacing: '0.05em' }}
            aria-label="Close evidence panel"
          >
            [close]
          </button>
        </div>

        <div className="space-y-6">
          {/* Claim */}
          <div>
            <div className="text-kicker mb-2">Claim</div>
            <p className="text-body" style={{ color: 'var(--ink)' }}>{trigger}</p>
          </div>

          {/* Source */}
          <div>
            <div className="text-kicker mb-2">Source</div>
            <p className="text-mono" style={{ color: 'var(--ink)' }}>
              {sourceUrl ? (
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--forest)', textDecoration: 'underline' }}
                >
                  {source}
                </a>
              ) : source}
            </p>
          </div>

          {/* Methodology */}
          <div>
            <div className="text-kicker mb-2">Methodology</div>
            <p className="text-body prose-constrained" style={{ color: 'var(--ink)' }}>
              {methodology}
            </p>
          </div>

          {/* Sample size */}
          <div>
            <div className="text-kicker mb-2">Sample</div>
            <p className="text-mono" style={{ color: 'var(--ink-muted)' }}>{sampleSize}</p>
          </div>

          {/* VibeMatch disclaimer */}
          <div
            style={{
              borderTop: '1px solid var(--hairline)',
              paddingTop: '1.5rem',
              marginTop: '1rem',
            }}
          >
            <p className="text-mono" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
              VibeMatch cites this data for market context only. It does not constitute a guarantee of specific outcomes. Morocco-specific data may vary.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
