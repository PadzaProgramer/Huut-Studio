import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  distancePx?: number;
  threshold?: number;
}

/**
 * IntersectionObserver-based editorial scroll entrance wrapper.
 * Animates only compositor properties (opacity, transform) and clears transform once settled.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delayMs = 0,
  distancePx = 28,
  threshold = 0.1,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return prefersReduced || typeof IntersectionObserver === 'undefined';
  });
  const [hasSettled, setHasSettled] = useState(isVisible);

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -48px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, threshold]);

  useEffect(() => {
    if (!isVisible || hasSettled) return;
    const timer = window.setTimeout(() => setHasSettled(true), 800 + delayMs);
    return () => window.clearTimeout(timer);
  }, [isVisible, hasSettled, delayMs]);

  return (
    <div
      ref={ref}
      className={className}
      style={
        hasSettled
          ? undefined
          : {
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${distancePx}px, 0)`,
              transitionProperty: 'opacity, transform',
              transitionDuration: '760ms',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: `${delayMs}ms`,
              willChange: 'opacity, transform',
            }
      }
    >
      {children}
    </div>
  );
};
