'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'motion/react';

/**
 * Guarantees content becomes visible even if the viewport observer never
 * fires. Scroll reveals hide content until an IntersectionObserver says to
 * show it, so anything that stops that callback leaves the page blank. That
 * has now happened twice in this codebase, once on a page's main card.
 *
 * The animation is the enhancement; being readable is not negotiable.
 */
function useRevealed(margin: string) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: margin as `${number}px` });
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return { ref, revealed: inView || timedOut };
}

/** Sections fade and rise in on scroll. Reduced motion gets a plain fade. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'article';
}) {
  const reduce = useReducedMotion();
  const { ref, revealed } = useRevealed('-80px');
  // `as` picks the real element at runtime; the cast only stops the four
  // possible element types from colliding on the ref's type.
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      ref={ref}
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26 }}
      animate={revealed ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: reduce ? 0.3 : 0.65, delay: reduce ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}

/** Headline words slide up in sequence. */
export function SplitHeadline({ text, className = '' }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(' ');

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: 0.08 } },
  };
  const word: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: '0.9em' },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.3 : 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <motion.h1 variants={container} initial="hidden" animate="show" className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span variants={word} className="inline-block">
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}

/** Image cards reveal with a clip-path wipe. */
export function Wipe({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const { ref, revealed } = useRevealed('-60px');
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
      animate={revealed ? (reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }) : undefined}
      transition={{ duration: reduce ? 0.3 : 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
