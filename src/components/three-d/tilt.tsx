'use client';

import { useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * Real 3D, done with CSS transforms rather than WebGL.
 *
 * Three.js is roughly 600KB before any scene is written, which would undo the
 * performance work on this site for an effect this achieves with a transform.
 * If a full WebGL scene is ever wanted, that is a deliberate trade to make
 * then, not a default.
 *
 * Pointer only: touch devices get the resting state, because tilting under a
 * finger that is also trying to scroll is worse than not tilting.
 */
export function Tilt({
  children,
  className = '',
  max = 9,
  lift = 14,
}: {
  children: React.ReactNode;
  className?: string;
  /** Degrees of rotation at the far corner. */
  max?: number;
  /** How far the content floats towards the viewer, in px. */
  lift?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ x: 0, y: 0, active: false });
  const reduce = useReducedMotion();

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setT({ x: -py * max * 2, y: px * max * 2, active: true });
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => setT({ x: 0, y: 0, active: false })}
      className={className}
      style={{ perspective: '1100px' }}
    >
      <div
        style={{
          transform: `rotateX(${t.x}deg) rotateY(${t.y}deg) translateZ(${t.active ? lift : 0}px)`,
          transformStyle: 'preserve-3d',
          transition: t.active ? 'transform 90ms linear' : 'transform 600ms cubic-bezier(0.16,1,0.3,1)',
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * A slowly rotating open box, read as the play space a headset draws around
 * you. Six faces, CSS 3D, no library. Pauses under prefers-reduced-motion.
 */
export function PlaySpaceCube({ size = 190 }: { size?: number }) {
  const reduce = useReducedMotion();
  const half = size / 2;

  const faces: { t: string; cls: string }[] = [
    { t: `rotateY(0deg) translateZ(${half}px)`, cls: 'border-blue/45' },
    { t: `rotateY(90deg) translateZ(${half}px)`, cls: 'border-blue/30' },
    { t: `rotateY(180deg) translateZ(${half}px)`, cls: 'border-blue/20' },
    { t: `rotateY(-90deg) translateZ(${half}px)`, cls: 'border-blue/30' },
    { t: `rotateX(90deg) translateZ(${half}px)`, cls: 'border-accent/50' },
    { t: `rotateX(-90deg) translateZ(${half}px)`, cls: 'border-blue/15' },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative grid place-items-center"
      style={{ perspective: '900px', width: size * 1.6, height: size * 1.6 }}
    >
      <div
        className={reduce ? '' : 'animate-[spin3d_22s_linear_infinite]'}
        style={{
          transformStyle: 'preserve-3d',
          width: size,
          height: size,
          transform: 'rotateX(-18deg) rotateY(26deg)',
        }}
      >
        {faces.map((f, i) => (
          <span
            key={i}
            className={`absolute inset-0 border ${f.cls}`}
            style={{
              transform: f.t,
              backgroundImage:
                'linear-gradient(var(--color-blue) 1px, transparent 1px), linear-gradient(90deg, var(--color-blue) 1px, transparent 1px)',
              backgroundSize: `${size / 5}px ${size / 5}px`,
              opacity: 0.17,
            }}
          />
        ))}
      </div>

      {/* The one warm mark: where the person stands inside it. */}
      <span className="absolute h-2.5 w-2.5 rounded-full bg-accent" />
      <span className="absolute h-10 w-10 rounded-full border border-accent/40" />

      <style>{`
        @keyframes spin3d {
          from { transform: rotateX(-18deg) rotateY(26deg); }
          to   { transform: rotateX(-18deg) rotateY(386deg); }
        }
      `}</style>
    </div>
  );
}
