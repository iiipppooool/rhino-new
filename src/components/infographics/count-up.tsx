'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/**
 * Counts a figure up when it scrolls into view.
 *
 * Only for figures that are genuinely numeric. A spec like "2×2" is left
 * alone rather than animated into something it is not.
 *
 * Under reduced motion the final value renders immediately, and the final
 * value is in the DOM from the first frame either way, so a reader who never
 * triggers the animation still sees the real number.
 */
export function CountUp({
  value,
  duration = 900,
  className = '',
}: { value: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();

  const numeric = /^\d+$/.test(value) ? Number(value) : null;
  const [shown, setShown] = useState<string>(value);

  useEffect(() => {
    if (numeric === null || reduce || !inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      // Ease out, so it decelerates into the real figure.
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(String(Math.round(numeric * eased)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    // The first frame sets the starting value; no synchronous setState in the
    // effect body, which cascades renders.
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, numeric, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {numeric === null ? value : shown}
    </span>
  );
}
