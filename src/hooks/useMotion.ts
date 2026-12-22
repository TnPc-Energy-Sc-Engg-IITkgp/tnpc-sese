import { useEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent, RefObject } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export function useInViewOnce<T extends HTMLElement>(
  threshold = 0.08,
  rootMargin = '0px 0px -24px 0px'
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    // Safety fallback so nothing stays hidden on rapid scrolls
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setInView(true);
      observer.disconnect();
    }

    return () => observer.disconnect();
  }, [inView, rootMargin, threshold]);

  return [ref, inView];
}

export function useCountUp(
  target: number,
  active: boolean,
  decimals = 0,
  reduced = false,
  duration = 1200
): string {
  const [display, setDisplay] = useState(() => (reduced ? target.toFixed(decimals) : (0).toFixed(decimals)));

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setDisplay(target.toFixed(decimals));
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay((target * eased).toFixed(decimals));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target.toFixed(decimals));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, decimals, duration, reduced, target]);

  return display;
}

export function useTiltTransform(reduced: boolean) {
  const [style, setStyle] = useState<{ transform: string }>({ transform: '' });

  const handleMouseMove = (event: ReactMouseEvent<HTMLElement>) => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(720px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`,
    });
  };

  const handleMouseLeave = () => {
    setStyle({ transform: '' });
  };

  return { style, handleMouseMove, handleMouseLeave };
}
