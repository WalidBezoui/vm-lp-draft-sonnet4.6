import React, { useRef, useEffect, useState } from 'react';

interface StatCalloutProps {
  value: string | number;
  verified?: boolean;
  footnote?: string;
  label?: string;
  unit?: string;
  className?: string;
}

function useCountUp(target: number, verified: boolean, duration = 1800) {
  const [display, setDisplay] = useState(verified ? 0 : target);
  const frameRef = useRef<number>(0);
  const startedRef = useRef(false);

  const start = () => {
    if (!verified || startedRef.current) return;
    startedRef.current = true;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * target));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };
    frameRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return { display, start };
}

export const StatCallout: React.FC<StatCalloutProps> = ({
  value,
  verified = true,
  footnote,
  label,
  unit,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const numericValue = typeof value === 'string' ? parseFloat(value.replace(/[^0-9.]/g, '')) : value;
  const isNumeric = !isNaN(numericValue);

  const { display, start } = useCountUp(numericValue, verified && isNumeric);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          start();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [start]);

  // Format display value preserving original format
  const formatValue = () => {
    if (!isNumeric || !verified) return value;
    if (typeof value === 'string') {
      // Reconstruct format: e.g. "11.5M" → insert number
      const suffix = value.replace(/^[\d.,]+/, '');
      const prefix = value.match(/^[^0-9]*/)?.[0] || '';
      return `${prefix}${display.toLocaleString()}${suffix}`;
    }
    return display.toLocaleString();
  };

  return (
    <div ref={containerRef} className={`inline-flex flex-col gap-1 ${className}`}>
      <div className="flex items-start gap-2">
        {/* Node indicator */}
        <div className="mt-1 flex-shrink-0">
          {verified ? (
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <circle
                cx="5"
                cy="5"
                r="4"
                fill="#2FAE68"
                className="stat-node-verified"
              />
              <circle cx="5" cy="5" r="4" fill="none" stroke="#2FAE68" strokeWidth="0.5" opacity="0.4" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <circle
                cx="5"
                cy="5"
                r="4"
                fill="none"
                stroke="#D9A441"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            </svg>
          )}
        </div>

        <div>
          <span
            className="font-mono"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
              color: verified ? '#1B8A4F' : '#5B6B62',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {formatValue()}
            {unit && (
              <span
                className="font-outfit ml-1"
                style={{ fontSize: '0.5em', color: '#5B6B62', verticalAlign: 'middle' }}
              >
                {unit}
              </span>
            )}
          </span>
          {!verified && (
            <span className="text-mono" style={{ color: '#D9A441', marginLeft: '0.25em' }}>
              *target
            </span>
          )}
        </div>
      </div>

      {label && (
        <span className="text-mono" style={{ color: '#5B6B62' }}>
          {label}
        </span>
      )}

      {footnote && !verified && (
        <span className="text-mono" style={{ color: '#5B6B62', fontSize: '0.7rem' }}>
          * {footnote}
        </span>
      )}
    </div>
  );
};
