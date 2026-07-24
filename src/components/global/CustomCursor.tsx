import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [isPointer, setIsPointer] = useState(false);
  const posRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Only on devices with fine pointer (mouse)
    if (!window.matchMedia('(pointer: fine)').matches || reducedMotion) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const move = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };

    const checkPointer = (e: MouseEvent) => {
      const target = e.target as Element;
      const isBtn = target.closest('button, a, [role="button"]') !== null;
      setIsPointer(isBtn);

      // Magnetic pull on buttons (±8px)
      if (isBtn) {
        const rect = (target.closest('button, a, [role="button"]') as Element).getBoundingClientRect();
        const bx = rect.left + rect.width / 2;
        const by = rect.top + rect.height / 2;
        const dx = e.clientX - bx;
        const dy = e.clientY - by;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          const pull = 8;
          posRef.current = {
            x: e.clientX - dx * (pull / Math.max(dist, 1)) * 0.15,
            y: e.clientY - dy * (pull / Math.max(dist, 1)) * 0.15,
          };
          return;
        }
      }
      posRef.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      if (cursor) {
        cursor.style.left = `${posRef.current.x}px`;
        cursor.style.top = `${posRef.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousemove', checkPointer, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    // Hide default cursor
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousemove', checkPointer);
      cancelAnimationFrame(rafRef.current);
      document.body.style.cursor = '';
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      aria-hidden="true"
      style={{
        width: isPointer ? '28px' : '20px',
        height: isPointer ? '28px' : '20px',
      }}
    />
  );
};
