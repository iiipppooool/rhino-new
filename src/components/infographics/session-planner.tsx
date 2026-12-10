'use client';

import { useId, useState } from 'react';

/**
 * Interactive session planner.
 *
 * This is arithmetic on the visitor's own numbers, not a claim about VRhino.
 * That distinction is the whole reason it exists: the site carries no
 * statistics, because there are none yet and inventing them is out, but a
 * calculator is honest at any stage because the visitor supplies the inputs
 * and can check the sums themselves.
 *
 * It answers the question a head teacher actually has, which is not "is VR
 * good" but "will my thirty two children each get a proper go".
 */

const fmt = (n: number) =>
  n >= 10 ? Math.round(n).toString() : (Math.round(n * 10) / 10).toString();

function Slider({
  id, label, unit, value, min, max, step = 1, onChange,
}: {
  id: string; label: string; unit: string; value: number;
  min: number; max: number; step?: number; onChange: (n: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
          {label}
        </label>
        <span className="font-display text-2xl tabular-nums text-ink">
          {value}
          <span className="ml-1 text-sm font-normal text-muted">{unit}</span>
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-[var(--color-accent)]"
      />
    </div>
  );
}

export function SessionPlanner() {
  const uid = useId();
  const [group, setGroup] = useState(30);
  const [headsets, setHeadsets] = useState(6);
  const [minutes, setMinutes] = useState(60);
  const [briefing, setBriefing] = useState(10);

  const playMinutes = Math.max(0, minutes - briefing);
  const rotations = Math.ceil(group / headsets);
  const minutesPerRotation = rotations > 0 ? playMinutes / rotations : 0;
  const minutesEach = group > 0 ? (headsets * playMinutes) / group : 0;

  // Under four minutes in a headset is not a go, it is a queue.
  const thin = minutesEach > 0 && minutesEach < 4;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid lg:grid-cols-[1fr_1.15fr]">
        {/* Inputs */}
        <div className="space-y-7 border-b border-line p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent">
            ■ Plan your session
          </p>
          <Slider id={`${uid}-g`} label="People taking part" unit="" value={group} min={4} max={60} onChange={setGroup} />
          <Slider id={`${uid}-h`} label="Headsets we bring" unit="" value={headsets} min={1} max={12} onChange={setHeadsets} />
          <Slider id={`${uid}-m`} label="Session length" unit="min" value={minutes} min={30} max={180} step={5} onChange={setMinutes} />
          <Slider id={`${uid}-b`} label="Briefing and safety" unit="min" value={briefing} min={0} max={30} step={5} onChange={setBriefing} />
        </div>

        {/* Results */}
        <div className="p-6 sm:p-8">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
            ■ What that works out as
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-6" aria-live="polite">
            <div>
              <dd className={`font-display text-[clamp(1.9rem,5vw,2.8rem)] leading-none tabular-nums ${thin ? 'text-accent' : 'text-ink'}`}>
                {fmt(minutesEach)}<span className="ml-1 text-base font-normal text-muted">min</span>
              </dd>
              <dt className="mt-1.5 text-xs leading-snug text-muted">In a headset, each person</dt>
            </div>
            <div>
              <dd className="font-display text-[clamp(1.9rem,5vw,2.8rem)] leading-none tabular-nums text-ink">
                {rotations}
              </dd>
              <dt className="mt-1.5 text-xs leading-snug text-muted">Rotations through the group</dt>
            </div>
            <div>
              <dd className="font-display text-[clamp(1.9rem,5vw,2.8rem)] leading-none tabular-nums text-ink">
                {fmt(minutesPerRotation)}<span className="ml-1 text-base font-normal text-muted">min</span>
              </dd>
              <dt className="mt-1.5 text-xs leading-snug text-muted">Each rotation lasts</dt>
            </div>
            <div>
              <dd className="font-display text-[clamp(1.9rem,5vw,2.8rem)] leading-none tabular-nums text-ink">
                {fmt(group * 2 * 2)}<span className="ml-1 text-base font-normal text-muted">m²</span>
              </dd>
              <dt className="mt-1.5 text-xs leading-snug text-muted">
                Floor needed, at 2m × 2m a headset plus room to queue
              </dt>
            </div>
          </dl>

          {/* One dot per person, grouped into rotations. */}
          <div className="mt-7">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
              Each dot is one person, shaded by which rotation they are in
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-hidden="true">
              {Array.from({ length: group }, (_, i) => {
                const rot = Math.floor(i / headsets);
                const shade = rotations <= 1 ? 1 : 1 - (rot / rotations) * 0.75;
                return (
                  <li
                    key={i}
                    className="h-2.5 w-2.5 rounded-full bg-accent"
                    style={{ opacity: Math.max(0.2, shade) }}
                  />
                );
              })}
            </ul>
          </div>

          {thin && (
            <p role="status" className="mt-6 border-l-2 border-accent bg-canvas px-4 py-3 text-sm leading-relaxed text-ink">
              Under four minutes each is a queue, not a session. Either bring more headsets, give
              us longer, or split the group across two visits. We would rather say that now than
              on the day.
            </p>
          )}

          <p className="mt-6 text-xs leading-relaxed text-muted">
            Rough planning figures, not a quote. Real sessions run in rounds with watching and
            coaching between turns, which is the point rather than dead time.
          </p>
        </div>
      </div>
    </div>
  );
}
