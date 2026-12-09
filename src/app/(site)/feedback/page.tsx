import type { Metadata } from 'next';
import { PageHero } from '@/components/marketing/page-hero';
import { FeedbackForm } from '@/components/marketing/feedback-form';
import { Reveal } from '@/components/ui/motion';
import { turnstileSiteKey } from '@/lib/env';
import { site } from '@/config/site';

export const metadata: Metadata = {
  title: 'How did we do?',
  description: 'Tell VRhino how your session went. It takes a minute and it genuinely shapes what we run next.',
  alternates: { canonical: '/feedback' },
  robots: { index: false, follow: true },
};

export default function FeedbackPage() {
  return (
    <>
      <PageHero
        eyebrow="After your session"
        title="How did we do?"
        lead="A minute of your time, and it genuinely changes what we run next. The awkward answers are the useful ones."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <Reveal>
            <FeedbackForm turnstileSiteKey={turnstileSiteKey} />
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="space-y-8 lg:sticky lg:top-32 lg:self-start">
              <div className="rounded-xl border border-line bg-surface p-6">
                <h2 className="font-display text-lg">About the last two questions</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  We only put something on our website if the person who wrote it said we could.
                  Those two boxes are how you say so, and they are separate on purpose: you can let
                  us use what you wrote without your name attached.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Leave both unticked and this stays private to us. It is still worth sending.
                </p>
              </div>

              <div className="rounded-xl border border-line p-6">
                <h2 className="font-display text-lg">Changed your mind?</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Email{' '}
                  <a href={`mailto:${site.email}`} className="text-blue-light underline underline-offset-4">
                    {site.email}
                  </a>{' '}
                  and we will take it down. No explanation needed.
                </p>
              </div>

              <div className="rounded-xl border border-line p-6">
                <h2 className="font-display text-lg">Something went wrong?</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  If it is serious, email us rather than putting it here, and we will deal with it
                  properly. Our terms say we reply within{' '}
                  {site.replyWithinWorkingDays} working day.
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
