import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/marketing/page-hero';
import { CtaBand } from '@/components/marketing/cta-band';
import { Testimonials } from '@/components/marketing/testimonials';
import { Reveal, Wipe } from '@/components/ui/motion';
import { Photo } from '@/components/ui/photo';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'In development',
  description:
    'What VRhino is building next, including a VR courtroom for schools and youth groups. Nothing on this page is bookable yet.',
  alternates: { canonical: '/in-development' },
};

/** Where the courtroom actually is. Moving the marker is a decision, not a tweak. */
const STAGES = [
  { name: 'Idea', done: true },
  { name: 'Format', done: true, current: true },
  { name: 'Pilot', done: false },
  { name: 'Open to book', done: false },
];

const roles = [
  { role: 'Barrister', body: 'Open the case, question a witness, make a closing argument to the room.' },
  { role: 'Witness', body: 'Give evidence and hold up under questioning when someone is trying to pick it apart.' },
  { role: 'Juror', body: 'Listen to both sides, weigh what was actually proven, and justify the verdict out loud.' },
  { role: 'Judge', body: 'Keep order, rule on objections, and sum up what the jury has to decide.' },
];

const unknowns = [
  'Which cases to use. They need to grip a fourteen year old without distressing one, and that is a narrow gap.',
  'How long a session runs. A real trial is slow, and a VR one that is slow is a bad lesson.',
  'How many can take part at once, and what the ones who are not speaking are doing.',
  'Whether it stands on its own or works better alongside a teacher who already covers this.',
  'What it costs to run, which we will not guess at until we have run it properly.',
];

/** Abstract line drawing, not a photograph. Nothing here claims to be real. */
function CourtroomMotif() {
  return (
    <svg viewBox="0 0 400 220" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id="cm-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-blue)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--color-blue)" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <g stroke="url(#cm-fade)" strokeWidth="1.25" fill="none" strokeLinecap="round">
        {/* Back wall panelling, symmetrical: a courtroom reads as symmetry first. */}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={40 + i * 40} y1="22" x2={40 + i * 40} y2="104" />
        ))}
        <line x1="20" y1="104" x2="380" y2="104" />
        {/* Bench */}
        <path d="M120 104 h160 v34 h-160 z" />
        <line x1="112" y1="138" x2="288" y2="138" />
        {/* Raised dais */}
        <path d="M100 138 h200 v16 h-200 z" />
        {/* Two counsel tables */}
        <path d="M30 170 h120 v26 h-120 z" />
        <path d="M250 170 h120 v26 h-120 z" />
        {/* Jury box, off to one side */}
        <path d="M14 118 h58 v40 h-58 z" />
      </g>
      {/* The one warm mark: where whoever is speaking stands. */}
      <circle cx="200" cy="178" r="4.5" fill="var(--color-accent)" />
      <circle cx="200" cy="178" r="13" stroke="var(--color-accent)" strokeOpacity="0.35" fill="none" />
    </svg>
  );
}

export default function InDevelopmentPage() {
  return (
    <>
      <PageHero
        eyebrow="In development"
        title="What we are building next."
        lead="Nothing on this page is bookable. It is here so you can see where VRhino is going, and tell us if it is useful before we build the wrong thing."
      />

      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 sm:pt-16">
        <Wipe>
          <figure className="overflow-hidden rounded-2xl">
            <Photo name="courtroom" ratio="aspect-[21/8]" sizes="100vw" className="rounded-2xl" />
            <figcaption className="mt-3 text-xs text-muted">
              Civic architecture, not one of our sessions. The VR courtroom does not exist yet.
            </figcaption>
          </figure>
        </Wipe>
      </section>

      {/* --- The courtroom ---------------------------------------------- */}
      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 sm:pt-16">
        <Wipe>
          <article className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="grid lg:grid-cols-[1.15fr_1fr]">
              <div className="order-2 p-7 sm:p-10 lg:order-1">
                <span className="inline-flex items-center gap-2 rounded-full border border-flag/50 bg-flag/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-flag">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-flag" />
                  Not bookable yet
                </span>
                <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.4rem)] leading-[0.98] tracking-[-0.03em]">
                  The VR courtroom
                </h2>
                <p className="measure mt-5 text-lg leading-relaxed text-muted">
                  A working courtroom you can put a class inside. Young people take the roles, run
                  a case from opening to verdict, and have to argue in front of a room without any
                  of it being real.
                </p>

                <ol className="mt-9 flex flex-wrap items-center gap-x-2 gap-y-3">
                  {STAGES.map((s, i) => (
                    <li key={s.name} className="flex items-center gap-2">
                      <span
                        className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
                          s.current
                            ? 'bg-accent text-canvas'
                            : s.done
                              ? 'bg-surface-2 text-ink'
                              : 'border border-line text-muted'
                        }`}
                      >
                        {s.done && !s.current && (
                          <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3 w-3 fill-blue-light">
                            <path d="M6.2 11.6 2.8 8.2l1.1-1.1 2.3 2.3 5.9-5.9 1.1 1.1z" />
                          </svg>
                        )}
                        {s.name}
                        {s.current && <span className="sr-only"> (current stage)</span>}
                      </span>
                      {i < STAGES.length - 1 && (
                        <span aria-hidden="true" className="h-px w-4 bg-line sm:w-6" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="order-1 relative min-h-56 border-b border-line bg-canvas/40 p-6 lg:order-2 lg:border-b-0 lg:border-l">
                <CourtroomMotif />
              </div>
            </div>
          </article>
        </Wipe>
      </section>

      {/* --- Why, and the roles ------------------------------------------ */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <Reveal>
            <h2 className="font-display text-[clamp(1.7rem,3.6vw,2.4rem)] leading-[1.05]">
              Why we are building it
            </h2>
            <div className="measure mt-5 space-y-4 leading-relaxed text-muted">
              <p>
                It is the same idea as the boxing. What stops people is not the skill, it is the
                cost of getting it wrong in front of everyone. A beginner will not throw a punch if
                the price is a broken nose, and a fifteen year old will not speak up if the price is
                the whole class watching them fail.
              </p>
              <p>
                Take that cost away and the hard part becomes practisable. Standing up, being
                questioned, holding an argument together while somebody picks at it. Those are the
                skills, and almost nobody gets to rehearse them.
              </p>
              <p>
                The justice system is also something most young people only meet through
                television. Putting them inside one, having to weigh both sides and justify a
                verdict out loud, teaches something a worksheet does not.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="font-display text-[clamp(1.7rem,3.6vw,2.4rem)] leading-[1.05]">
              Four roles, one room
            </h2>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {roles.map((r) => (
                <li key={r.role} className="bg-surface p-5 sm:p-6">
                  <h3 className="font-display text-lg text-ink">{r.role}</h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{r.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* --- Status and open questions ----------------------------------- */}
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
            <Reveal>
              <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.2rem)]">Where it actually is</h2>
              <p className="measure mt-4 leading-relaxed text-muted">
                Early. We are working out the format, not polishing a finished thing. No launch
                date, because we would be making one up. No price, because we have not run it
                enough times to know one.
              </p>
              <p className="measure mt-4 leading-relaxed text-muted">
                If you teach citizenship, law, English or drama, or you run a youth programme, tell
                us what you would want from it. Groups who talk to us now shape what it becomes,
                and are the first we bring it to.
              </p>
              <Button href="/book" punch className="mt-7">Register interest</Button>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-xl border border-dashed border-line p-6 sm:p-7">
                <h2 className="font-display text-[clamp(1.4rem,3vw,1.8rem)]">
                  What we have not worked out
                </h2>
                <p className="mt-3 text-sm text-muted">
                  Written down because a page that lists only the good parts is not worth reading.
                </p>
                <ul className="mt-6 space-y-4">
                  {unknowns.map((u) => (
                    <li key={u} className="flex gap-3 border-t border-line pt-4">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flag" />
                      <span className="text-[0.95rem] leading-relaxed text-muted">{u}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/*
        The quotes are about work already delivered. Running them under an
        unreleased product without saying so would imply somebody has used a
        thing that does not exist, so the note says what they are about.
      */}
      <Testimonials
        heading="What people say about working with us"
        note="These are about sessions and training we have already delivered. Nobody has used the courtroom yet, because it does not exist yet."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <Reveal>
          <div className="rounded-xl border border-line bg-surface/50 p-7">
            <h2 className="font-display text-xl">Also on the bench</h2>
            <p className="measure mt-4 leading-relaxed text-muted">
              VR swim familiarisation is the other specialist thing we keep going. It was our first
              idea, it turned out harder to do well than we expected, and it is available on
              request for schools and charities rather than as a main offer. We write about both on
              the <Link href="/blog" className="text-blue-light underline underline-offset-4">journal</Link>.
            </p>
            <Link href="/schools#swim" className="mt-5 inline-block text-blue-light underline underline-offset-4 hover:text-accent">
              Read about swim familiarisation
            </Link>
          </div>
        </Reveal>
      </section>

      <CtaBand
        heading="Want in early?"
        body="Tell us what you teach and what you would want from it. We would rather build the right thing than a clever one."
      />
    </>
  );
}
