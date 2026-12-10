'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export type Step = { n: string; title: string; body: string };

/**
 * Sticky scroll section: the panel pins while the page scrolls and the step
 * advances with it.
 *
 * Driven by the section's own scroll progress rather than by one observer per
 * step, so the highlighted step always matches where the reader is, including
 * when they scroll fast or jump with a keyboard.
 *
 * Under reduced motion, and on narrow screens where pinning fights the
 * scroll, it falls back to the plain ordered list. The content is identical
 * either way; only the presentation changes.
 */
export function StickySteps({ steps, label }: { steps: Step[]; label: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const apply = () => setPinned(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [reduce]);

  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const scrollable = r.height - window.innerHeight;
        if (scrollable <= 0) return;
        const progress = Math.min(1, Math.max(0, -r.top / scrollable));
        setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pinned, steps.length]);

  if (!pinned) {
    return (
      <ol className="space-y-px overflow-hidden rounded-xl border border-line">
        {steps.map((s) => (
          <li key={s.n} className="bg-surface p-6">
            <span className="font-mono text-[0.68rem] tracking-[0.18em] text-accent">{s.n}</span>
            <h3 className="mt-2 font-display text-xl leading-snug">{s.title}</h3>
            <p className="measure mt-2 text-[0.95rem] leading-relaxed text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div ref={ref} style={{ height: `${steps.length * 68}vh` }}>
      <div className="sticky top-24 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Index */}
        <ol className="self-start" aria-label={label}>
          {steps.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.n}>
                <button
                  type="button"
                  aria-current={on ? 'step' : undefined}
                  onClick={() => {
                    const el = ref.current;
                    if (!el) return;
                    const scrollable = el.offsetHeight - window.innerHeight;
                    window.scrollTo({
                      top: window.scrollY + el.getBoundingClientRect().top
                        + (scrollable * (i + 0.5)) / steps.length,
                      behavior: 'smooth',
                    });
                  }}
                  className={`flex w-full items-baseline gap-4 border-l-2 py-3 pl-5 text-left transition-colors ${
                    on ? 'border-accent' : 'border-line hover:border-blue/60'
                  }`}
                >
                  <span className={`font-mono text-[0.68rem] tracking-[0.18em] ${on ? 'text-accent' : 'text-muted'}`}>
                    {s.n}
                  </span>
                  <span className={`font-display text-lg leading-snug transition-colors ${on ? 'text-ink' : 'text-muted'}`}>
                    {s.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Panel */}
        <div className="min-h-[18rem] rounded-xl border border-line bg-surface p-8">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
            ■ {label} · {String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
          </p>
          <h3 className="mt-5 font-display text-[clamp(1.6rem,3.4vw,2.3rem)] leading-[1.06]">
            {steps[active].title}
          </h3>
          <p className="measure mt-4 text-lg leading-relaxed text-muted">{steps[active].body}</p>

          {/* Progress through the section */}
          <div className="mt-8 flex gap-1.5" aria-hidden="true">
            {steps.map((s, i) => (
              <span
                key={s.n}
                className={`h-0.5 flex-1 transition-colors ${i <= active ? 'bg-accent' : 'bg-line'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* The full list stays in the document for anyone not scrolling it. */}
      <ol className="sr-only">
        {steps.map((s) => (
          <li key={s.n}>{s.title}. {s.body}</li>
        ))}
      </ol>
    </div>
  );
}
