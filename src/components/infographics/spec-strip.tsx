import { site } from '@/config/site';
import { CountUp } from './count-up';

/**
 * The big-figure row, in the manner of a technical spec sheet.
 *
 * Every figure here is a SPECIFICATION, not a result: how the sessions are
 * built, not how well they went. That distinction is what makes the treatment
 * usable at all. A row of impressive-looking performance numbers is what most
 * sites put here, and VRhino has none, so nothing of that kind is invented.
 *
 * When there are real results worth showing, add them as their own row and
 * label the source.
 */
export function SpecStrip() {
  // Checked by prefix rather than with isTodo: that is a type guard, and with
  // `as const` it narrows the false branch to never, so the value cannot be read.
  const ageRaw: string = site.ageGuidance;
  const age = ageRaw.startsWith('TODO:') ? null : ageRaw.replace(/\s*and over\s*/i, '+');

  const specs: { figure: string; unit?: string; label: string }[] = [
    { figure: '0', label: 'Contact between participants. Nobody gets hit, ever.' },
    { figure: site.sessions.schoolsWorkshopLength.replace(/\D/g, ''), unit: 'min', label: 'The standard school workshop, start to finish.' },
    { figure: '2×2', unit: 'm', label: 'Marked floor per headset. The boundary is drawn on your floor.' },
    ...(age ? [{ figure: age, label: 'Age guidance for our main programmes.' }] : []),
  ];

  return (
    <section aria-label="Session specifications" className="border-y border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="pt-7 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
          ■ How a session is built
        </p>
        <dl className="grid grid-cols-2 gap-px pb-9 pt-6 lg:grid-cols-4">
          {specs.map((s) => (
            <div key={s.label} className="pr-6 lg:border-r lg:border-line lg:last:border-r-0 lg:pl-6 lg:first:pl-0">
              <dd className="font-display text-[clamp(2.2rem,6vw,3.6rem)] leading-none tracking-[-0.03em] tabular-nums text-ink">
                <CountUp value={s.figure} />
                {s.unit && <span className="ml-1 text-xl font-normal text-muted">{s.unit}</span>}
              </dd>
              <dt className="mt-3 max-w-[22ch] text-[0.82rem] leading-snug text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
        <p className="pb-7 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
          Specifications, not results. We publish no performance figures until we have real ones.
        </p>
      </div>
    </section>
  );
}
