import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface Step {
  n: string;
  title: string;
  body: string;
}

interface MechanismProps {
  data: {
    kicker: string;
    steps: Step[];
  };
}

const NODE_COLORS = {
  dim: 'none',
  pending: '#D9A441',
  active: '#2FAE68',
};

const StepNodes: React.FC<{ totalSteps: number; activeIndex: number }> = ({ totalSteps, activeIndex }) => (
  <div className="flex items-center gap-3 mt-5" aria-hidden="true">
    {Array.from({ length: totalSteps }).map((_, i) => {
      const isActive = i <= activeIndex;
      return (
        <React.Fragment key={i}>
          <svg width="11" height="11" viewBox="0 0 11 11">
            <circle
              cx="5.5" cy="5.5" r="4.5"
              fill={isActive ? NODE_COLORS.active : NODE_COLORS.dim}
              stroke={isActive ? NODE_COLORS.active : NODE_COLORS.pending}
              strokeWidth="1"
              strokeDasharray={isActive ? 'none' : '2 2'}
              style={{
                filter: isActive ? 'drop-shadow(0 0 4px #2FAE6899)' : 'none',
                transition: 'all 0.5s ease',
              }}
            />
          </svg>
          {i < totalSteps - 1 && (
            <svg width="20" height="1" viewBox="0 0 20 1">
              <line
                x1="0" y1="0.5" x2="20" y2="0.5"
                stroke={isActive ? '#2FAE68' : 'var(--hairline)'}
                strokeWidth="1"
                strokeDasharray={isActive ? 'none' : '3 2'}
                style={{ transition: 'stroke 0.5s ease' }}
              />
            </svg>
          )}
        </React.Fragment>
      );
    })}
  </div>
);

const MechanismDesktop: React.FC<MechanismProps> = ({ data }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const stRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (!wrapRef.current) return;
    if (stRef.current) stRef.current.kill();

    const timeout = setTimeout(() => {
      if (!wrapRef.current) return;
      stRef.current = ScrollTrigger.create({
        trigger: wrapRef.current,
        start: 'top top',
        end: `+=${280 * window.innerHeight / 100}`,
        scrub: 0.5,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(
            data.steps.length - 1,
            Math.floor(self.progress * data.steps.length)
          );
          setActiveStep(idx);
        },
      });
    }, 150);

    return () => {
      clearTimeout(timeout);
      if (stRef.current) stRef.current.kill();
    };
  }, [data.steps.length]);

  return (
    <div
      ref={wrapRef}
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'stretch',
        overflow: 'hidden',
      }}
    >
      <div
        className="max-w-[1120px] mx-auto w-full px-12"
        style={{ display: 'flex', alignItems: 'center' }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '6rem', width: '100%' }}>

          {/* Left panel: step detail */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="text-kicker mb-10">{data.kicker}</div>

            <div style={{ position: 'relative', minHeight: '200px' }}>
              {data.steps.map((step, i) => (
                <div
                  key={i}
                  style={{
                    position: i === 0 ? 'relative' : 'absolute',
                    top: 0,
                    left: 0,
                    opacity: activeStep === i ? 1 : 0,
                    transform: activeStep === i ? 'translateY(0)' : `translateY(${activeStep > i ? '-12px' : '12px'})`,
                    transition: 'opacity 0.45s ease, transform 0.45s ease',
                    pointerEvents: activeStep === i ? 'auto' : 'none',
                    width: '100%',
                  }}
                  aria-hidden={activeStep !== i}
                >
                  <div className="text-mono mb-3" style={{ color: 'var(--forest)' }}>
                    {step.n}
                  </div>
                  <h2 className="text-h2 mb-5" style={{ color: 'var(--ink)' }}>
                    {step.title}
                  </h2>
                  <p className="text-body-lg prose-constrained" style={{ color: 'var(--ink)' }}>
                    {step.body}
                  </p>
                  <StepNodes totalSteps={data.steps.length} activeIndex={i} />
                </div>
              ))}
            </div>
          </div>

          {/* Right panel: step list */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {data.steps.map((step, i) => (
              <div
                key={i}
                style={{
                  borderTop: '1px solid var(--hairline)',
                  padding: '1.5rem 0',
                  paddingLeft: '1.25rem',
                  position: 'relative',
                  cursor: 'default',
                }}
                aria-current={activeStep === i ? 'step' : undefined}
              >
                {/* Active left bar */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: '2px',
                    background: 'var(--forest)',
                    opacity: activeStep === i ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                  }}
                />

                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                  <span
                    className="text-mono"
                    style={{
                      color: activeStep === i ? 'var(--forest)' : 'var(--ink-muted)',
                      flexShrink: 0,
                      transition: 'color 0.3s ease',
                    }}
                  >
                    {step.n}
                  </span>
                  <div>
                    <h3
                      className="text-h3"
                      style={{
                        color: activeStep === i ? 'var(--ink)' : 'var(--ink-muted)',
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {step.title}
                    </h3>
                    <div
                      style={{
                        overflow: 'hidden',
                        maxHeight: activeStep === i ? '80px' : '0',
                        opacity: activeStep === i ? 1 : 0,
                        transition: 'max-height 0.35s ease, opacity 0.35s ease',
                        marginTop: activeStep === i ? '0.5rem' : 0,
                      }}
                    >
                      <p className="text-body prose-constrained" style={{ color: 'var(--ink-muted)' }}>
                        {step.body}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--hairline)' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const MechanismMobile: React.FC<MechanismProps> = ({ data }) => {
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = itemRefs.current.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleSteps(prev => new Set([...prev, i]));
          }
        },
        { threshold: 0.5, rootMargin: '0px 0px -20% 0px' }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(obs => obs?.disconnect());
  }, []);

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', padding: '5rem 1.5rem' }}>
      <div className="text-kicker mb-10">{data.kicker}</div>
      {data.steps.map((step, i) => (
        <div
          key={i}
          ref={el => { itemRefs.current[i] = el; }}
          style={{
            borderTop: '1px solid var(--hairline)',
            padding: '2rem 0',
          }}
        >
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <span className="text-mono" style={{ color: 'var(--forest)', flexShrink: 0, marginTop: '0.1em' }}>
              {step.n}
            </span>
            <div>
              <h3
                className="text-h3 mb-2"
                style={{
                  color: 'var(--ink)',
                  opacity: visibleSteps.has(i) ? 1 : 0.4,
                  transition: 'opacity 0.5s ease',
                }}
              >
                {step.title}
              </h3>
              <p
                className="text-body prose-constrained"
                style={{
                  color: 'var(--ink)',
                  opacity: visibleSteps.has(i) ? 1 : 0.3,
                  transition: 'opacity 0.5s ease 0.1s',
                }}
              >
                {step.body}
              </p>
              <StepNodes totalSteps={data.steps.length} activeIndex={visibleSteps.has(i) ? i : -1} />
            </div>
          </div>
        </div>
      ))}
      <div style={{ borderTop: '1px solid var(--hairline)' }} />
    </div>
  );
};

export const Mechanism: React.FC<MechanismProps> = ({ data }) => {
  const reducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section
      id="mechanism"
      style={{ backgroundColor: 'var(--warm)' }}
    >
      {isDesktop && !reducedMotion
        ? <MechanismDesktop data={data} />
        : <MechanismMobile data={data} />
      }
    </section>
  );
};
