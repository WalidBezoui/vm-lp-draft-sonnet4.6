import React, { useState, useEffect } from 'react';

interface MobileStickyCTAProps {
  label: string;
}

export const MobileStickyCTA: React.FC<MobileStickyCTAProps> = ({ label }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="mobile-sticky-cta"
      className={visible ? 'visible' : ''}
      aria-hidden={!visible}
    >
      <a
        href="#closing"
        className="btn-primary flex-1 text-center justify-center"
        tabIndex={visible ? 0 : -1}
      >
        {label}
      </a>
    </div>
  );
};
