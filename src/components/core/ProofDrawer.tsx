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
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // Lock the page, move focus in, and restore it to the trigger on close.
  useEffect(() => {
    if (!open) return;

    returnFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    // Compensate for the vanishing scrollbar so the page doesn't jump.
    const gap = window.innerWidth - document.documentElement.clientWidth;
    const prevPad = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;

    const id = window.setTimeout(() => closeRef.current?.focus(), 50);

    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPad;
      returnFocusRef.current?.focus?.();
    };
  }, [open]);

  // Escape to dismiss + focus trap while the dialog is open.
  useEffect(() => {
    if (!open) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusables = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    };

    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`proof-drawer-overlay ${open ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/*
        The drawer is only translated off-screen when closed, so without
        `inert` its links and close button stay in the tab order and in the
        accessibility tree — keyboard users would tab into an invisible panel.
      */}
      <div
        ref={panelRef}
        className={`proof-drawer ${open ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Evidence panel"
        inert={!open}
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
                  style={{ color: 'var(--forest-text)', textDecoration: 'underline' }}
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
