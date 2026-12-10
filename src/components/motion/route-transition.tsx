'use client';

import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

/**
 * Page wipe on first load and on every route change.
 *
 * Deliberately short. A loading screen sits in front of the largest
 * contentful paint, so every extra 100ms is measured as a slower page by
 * anything that grades the site and felt as a slower page by everyone else.
 * The content underneath is already painted; this only covers it briefly.
 *
 * aria-hidden and pointer-events-none throughout: it is decoration and must
 * never take focus, block a click, or be announced.
 */
const WIPE_MS = 420;

export function RouteTransition() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [first, setFirst] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setFirst(false), WIPE_MS);
    return () => clearTimeout(t);
  }, []);

  // No wipe at all under reduced motion: a full-screen panel sweeping across
  // is exactly the kind of movement that setting exists to stop.
  if (reduce) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: WIPE_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'top' }}
        className="pointer-events-none fixed inset-0 z-[120] bg-canvas"
      >
        <div className="flex h-full items-center justify-center">
          <motion.span
            initial={{ opacity: first ? 1 : 0 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="font-display text-xl font-bold tracking-[-0.03em]"
          >
            <span className="text-blue-light">VR</span>
            <span className="text-ink">hino</span>
          </motion.span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * A thin rule that draws itself across the footer when it comes into view.
 * One small movement where the page ends, rather than animation for its own
 * sake.
 */
export function FooterRule() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className="h-px w-full origin-left bg-gradient-to-r from-accent via-blue to-transparent"
      initial={reduce ? { opacity: 1 } : { scaleX: 0 }}
      whileInView={reduce ? { opacity: 1 } : { scaleX: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
