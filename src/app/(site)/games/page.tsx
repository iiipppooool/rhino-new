import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/marketing/page-hero';
import { CtaBand } from '@/components/marketing/cta-band';
import { Reveal, Wipe } from '@/components/ui/motion';
import { Tilt, PlaySpaceCube } from '@/components/three-d/tilt';
import { ScreenshotPlaceholder } from '@/components/ui/placeholder';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'The games',
  description:
    'What you actually play at a VRhino session: boxing, rhythm games, sport, and party games that work for a room full of people taking turns.',
  alternates: { canonical: '/games' },
};

/*
  Categories, not titles. Which specific games run at a session depends on the
  group, the ages and what is licensed at the time, and naming titles we have
  not confirmed would be inventing a catalogue. VRhino fills these in.
*/
const categories = [
  {
    id: 'boxing',
    kicker: 'The lead one',
    name: 'Boxing and combat',
    body: 'Technique, footwork, defence and combinations against something that moves. Full effort, no contact, and the headset tells you what actually landed.',
    shot: 'Boxing: guard up, a combination mid-throw, the score panel visible.',
    href: '/boxing',
  },
  {
    id: 'rhythm',
    kicker: 'Everyone gets this one',
    name: 'Rhythm',
    body: 'Hit things in time to music. It is the one that converts people who said they did not fancy it, because nobody has to be told the rules.',
    shot: 'Rhythm: both arms mid-swing, the track lit up ahead.',
  },
  {
    id: 'sport',
    kicker: 'Properly tiring',
    name: 'Sport and fitness',
    body: 'Racket sports, climbing, running drills. Genuine exercise that does not feel like being made to do exercise.',
    shot: 'Sport: a return shot or a climb, mid-movement.',
  },
  {
    id: 'party',
    kicker: 'Best for events',
    name: 'Party and co-op',
    body: 'Short rounds, easy to explain, funny to watch from outside. Built for a room where people are taking turns and the queue is half the fun.',
    shot: 'Party: the player in the headset and the room laughing behind them.',
    href: '/events',
  },
  {
    id: 'calm',
    kicker: 'For the ones who need it',
    name: 'Calm and creative',
    body: 'Painting, exploring, somewhere quiet. Not every young person wants to be competitive in front of a group, and having somewhere to go matters.',
    shot: 'Creative: a painting or a wide calm environment.',
  },
];

export default function GamesPage() {
  return (
    <>
      <PageHero
        eyebrow="The games"
        title="What you actually play."
        lead="We pick the games around your group, the ages and how long we have. These are the kinds of thing a session is built from."
      >
        <Button href="/book" punch>Book a session</Button>
      </PageHero>

      {/* 3D play space, CSS transforms only. */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_auto] lg:gap-16">
          <Reveal>
            <h2 className="font-display text-[clamp(1.6rem,3.6vw,2.3rem)] leading-[1.08]">
              A session is a room, not a screen
            </h2>
            <p className="measure mt-4 leading-relaxed text-muted">
              Before anyone plays anything, the headset draws a boundary on your floor. That box is
              the play space. Everything happens inside it, the facilitator watches the edges, and
              the rest of the room can see exactly what the person is doing.
            </p>
            <p className="measure mt-4 leading-relaxed text-muted">
              It is why a VRhino session works in a hall rather than needing an arcade. We bring
              the room with us.
            </p>
          </Reveal>
          <div className="flex justify-center lg:justify-end">
            <PlaySpaceCube />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.8rem)]">Five kinds of session</h2>
          <p className="measure mt-4 text-muted">
            Most sessions mix two or three of these. Tell us the group and we will tell you what we
            would run.
          </p>
        </Reveal>

        {/* li is the direct child of ul; the reveal wrapper goes inside it.
            The other way round puts a div between ul and li, which is invalid
            HTML and which axe reports as a serious failure. */}
        <ul className="mt-12 grid gap-6 lg:grid-cols-2">
          {categories.map((c, i) => (
            <li key={c.id} className="h-full">
              <Wipe delay={(i % 2) * 0.07} className="h-full">
                <Tilt className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface">
                    <div className="p-5 pb-0" style={{ transform: 'translateZ(24px)' }}>
                      <ScreenshotPlaceholder brief={c.shot} />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7" style={{ transform: 'translateZ(14px)' }}>
                      <span className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-accent">
                        {c.kicker}
                      </span>
                      <h3 className="mt-2 font-display text-2xl leading-tight">{c.name}</h3>
                      <p className="measure mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{c.body}</p>
                      {c.href && (
                        <Link href={c.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent">
                          More on this
                          <span aria-hidden="true">→</span>
                        </Link>
                      )}
                    </div>
                  </article>
                </Tilt>
              </Wipe>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.2rem)]">
                Why we do not list titles
              </h2>
              <div className="measure mt-4 space-y-4 leading-relaxed text-muted">
                <p>
                  What we can run changes. Licences move, titles get updated, and a game that suits
                  a Year 9 group is not the one we would put in front of a work social.
                </p>
                <p>
                  So we pick per session rather than publishing a catalogue we would have to keep
                  correcting. Ask us what we would run for your group and we will tell you
                  straight, including when the honest answer is that we are not the right fit.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-xl border border-line bg-surface p-6 sm:p-7">
                <h3 className="font-display text-lg">Age ratings</h3>
                <p className="measure mt-3 text-[0.95rem] leading-relaxed text-muted">
                  Every title we run is chosen against the age of the group. For schools and youth
                  sessions we will tell you in advance exactly what is going on the headsets, so
                  your staff can check it against your own policy before the day.
                </p>
                <Link href="/schools" className="mt-5 inline-block text-sm text-blue-light underline underline-offset-4 hover:text-accent">
                  More for schools and youth groups
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Tell us about your group"
        body="Ages, numbers and how long you have. We will tell you what we would put on the headsets."
      />
    </>
  );
}
