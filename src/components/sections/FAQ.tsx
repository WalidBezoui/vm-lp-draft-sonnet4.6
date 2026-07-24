import React, { useState, useRef, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface FAQItem {
  q: string;
  a: string;
}

interface FAQProps {
  data: {
    kicker: string;
    h1: string;
    items: FAQItem[];
  };
}

const FAQAccordion: React.FC<{ item: FAQItem; index: number; open: boolean; onToggle: () => void }> = ({
  item,
  index,
  open,
  onToggle,
}) => {
  const bodyRef = useRef<HTMLDivElement>(null);

  return (
    <div style={{ borderTop: '1px solid var(--hairline)' }}>
      <button
        className="w-full text-left flex items-center justify-between gap-4 py-6"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`faq-body-${index}`}
        id={`faq-header-${index}`}
        style={{ cursor: 'pointer', background: 'none', border: 'none' }}
      >
        <div className="flex items-start gap-4">
          <span className="text-mono flex-shrink-0" style={{ color: 'var(--ink-muted)', marginTop: '0.15em' }}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-h3" style={{ color: 'var(--ink)', textAlign: 'left' }}>
            {item.q}
          </span>
        </div>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          className={`faq-chevron flex-shrink-0 ${open ? 'open' : ''}`}
          aria-hidden="true"
          fill="none"
          stroke="var(--ink-muted)"
          strokeWidth="1.5"
        >
          <polyline points="3,5 8,11 13,5" />
        </svg>
      </button>

      <div
        ref={bodyRef}
        id={`faq-body-${index}`}
        className={`faq-body ${open ? 'open' : ''}`}
        role="region"
        aria-labelledby={`faq-header-${index}`}
      >
        <div className="pb-6 pl-10">
          <p className="text-body-lg prose-constrained" style={{ color: 'var(--ink)' }}>
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
};

export const FAQ: React.FC<FAQProps> = ({ data }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const visible = inView || reducedMotion;

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="section-pad"
      style={{ backgroundColor: 'var(--warm-2)' }}
    >
      <div className="max-w-[780px] mx-auto px-6">
        <div className="text-kicker mb-8">{data.kicker}</div>

        <h2
          className="text-h2 mb-12"
          style={{
            color: 'var(--ink)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          {data.h1}
        </h2>

        <div
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.6s ease 0.1s',
          }}
        >
          {data.items.map((item, i) => (
            <FAQAccordion
              key={i}
              item={item}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
          <div style={{ borderTop: '1px solid var(--hairline)' }} />
        </div>
      </div>
    </section>
  );
};
