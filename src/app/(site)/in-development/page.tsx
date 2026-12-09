import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/marketing/page-hero';
import { CtaBand } from '@/components/marketing/cta-band';
import { Reveal } from '@/components/ui/motion';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'In development',
  description:
    'What VRhino is building next, including a VR courtroom for schools and youth groups. Nothing on this page is bookable yet.',
  alternates: { canonical: '/in-development' },
};

function Status({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-flag/50 bg-flag/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-flag">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-flag" />
      {children}
    </span>
  );
}

const roles = [
  { role: 'Barrister', body: 'Open the case, question a witness, make a closing argument to the room.' },
  { role: 'Witness', body: 'Give evidence and hold up under questioning when someone is trying to pick it apart.' },
  { role: 'Juror', body: 'Listen to both sides, weigh what was actually proven, and have to justify the verdict.' },
  { role: 'Judge', body: 'Keep order, rule on objections, and sum up what the jury has to decide.' },
];

const unknowns = [
  'Which cases to use. They need to be gripping without being distressing, and that is harder than it sounds for a fourteen year old audience.',
  'How long a full session runs. A real trial is slow. A VR one that is slow is a bad lesson.',
  'How many young people can take part at once, and what the ones who are not speaking are doing.',
  'Whether it stands on its own or works better alongside a teacher who already covers this.',
  'What it costs to run, which we will not guess at until we have run it properly.',
];

export default function InDevelopmentPage() {
  return (
    <>
      <PageHero
        eyebrow="In development"
        title="What we are building next."
        lead="Nothing on this page is bookable. It is here so you can see where VRhino is going, and tell us if it is useful to you before we build the wrong thing."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <article className="overflow-hidden rounded-xl border border-line bg-surface">
            <div className="border-b border-line p-7 sm:p-10">
              <Status>Early development</Status>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,4.5vw,3rem)] leading-[1.03]">
                The VR courtroom
              </h2>
              <p className="measure mt-5 text-lg leading-relaxed text-muted">
                A working courtroom you can put a class inside. Young people take the roles,
                run a case from opening to verdict, and have to argue in front of a room
                without any of it being real.
              </p>
            </div>

            <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <h3 className="font-display text-xl">Why we are building it</h3>
                <div className="measure mt-4 space-y-4 leading-relaxed text-muted">
                  <p>
                    It is the same idea as the boxing. The thing that stops people is not the
                    skill, it is the cost of getting it wrong in front of everyone. A beginner
                    will not throw a punch if the price is a broken nose, and a fifteen year old
                    will not speak up if the price is the whole class watching them fail.
                  </p>
                  <p>
                    Take that cost away and you can practise the hard part over and over.
                    Standing up, being questioned, holding an argument together while somebody
                    picks at it. Those are the skills, and almost nobody gets to rehearse them.
                  </p>
                  <p>
                    The justice system is also a thing most young people only meet through
                    television. Putting them inside one, having to listen to both sides and
                    justify a verdict, teaches something a worksheet does not.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl">The roles</h3>
                <ul className="mt-4 space-y-4">
                  {roles.map((r) => (
                    <li key={r.role} className="border-t border-line pt-4">
                      <h4 className="font-display text-base text-ink">{r.role}</h4>
                      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{r.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
            <div className="rounded-xl border border-line p-7">
              <h3 className="font-display text-xl">Where it actually is</h3>
              <p className="measure mt-4 leading-relaxed text-muted">
                Early. We are working out the format, not polishing a finished thing. There is no
                launch date, because we would only be making one up, and no price, because we have
                not run it enough times to know.
              </p>
              <p className="measure mt-4 leading-relaxed text-muted">
                If you teach citizenship, law, English or drama, or you run a youth programme and
                this sounds useful, tell us. Groups who talk to us now will shape what it turns
                into, and will be the first ones we bring it to.
              </p>
              <Button href="/book" variant="outline" className="mt-7">Register interest</Button>
            </div>

            <div className="rounded-xl border border-dashed border-line p-7">
              <h3 className="font-display text-xl">What we have not worked out</h3>
              <p className="mt-3 text-sm text-muted">
                Written down honestly, because a page that only lists the good bits is not worth
                reading.
              </p>
              <ul className="mt-5 space-y-3">
                {unknowns.map((u) => (
                  <li key={u} className="flex gap-3 border-t border-line pt-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flag" />
                    <span className="text-[0.95rem] leading-relaxed text-muted">{u}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 rounded-xl border border-line bg-surface/50 p-7">
            <h3 className="font-display text-xl">Also on the bench</h3>
            <p className="measure mt-4 leading-relaxed text-muted">
              VR swim familiarisation is the other specialist thing we keep going. It was our
              first idea, it turned out to be harder to do well than we expected, and it is
              available on request for schools and charities rather than as a main offer. We
              write about both on the{' '}
              <Link href="/blog" className="text-blue-light underline underline-offset-4">journal</Link>.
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
