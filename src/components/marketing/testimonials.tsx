import { Reveal } from '@/components/ui/motion';
import { testimonials, type Testimonial } from '@/config/testimonials';

function attributionOf(t: Testimonial) {
  return t.namePermission === 'confirmed' && t.name ? t.name : t.withheld;
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-xl border border-line bg-surface p-6 sm:p-7">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0 fill-accent/70">
        <path d="M9.5 5c-3 1.6-5 4.6-5 8.3V19h6v-6H7c0-2.4 1-4.3 2.9-5.4Zm9 0c-3 1.6-5 4.6-5 8.3V19h6v-6H16c0-2.4 1-4.3 2.9-5.4Z" />
      </svg>
      <blockquote className="mt-4 flex-1">
        <p className="text-[1.05rem] leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-5 border-t border-line pt-4 text-sm">
        <span className="block font-medium text-ink">{attributionOf(t)}</span>
        <span className="block text-muted">{t.context} · {t.date}</span>
      </figcaption>
    </figure>
  );
}

/**
 * Testimonials block.
 *
 * `note` exists so a page can say what the quotes are actually about. On the
 * in-development page that matters: the quotes are about work already
 * delivered, and running them under an unreleased product without saying so
 * would imply someone has used a thing that does not exist yet.
 */
export function Testimonials({
  heading = 'What people say',
  lead,
  note,
  className = '',
}: {
  heading?: string;
  lead?: string;
  note?: string;
  className?: string;
}) {
  if (testimonials.length === 0) return null;

  return (
    <section className={`mx-auto max-w-7xl px-5 py-20 sm:px-8 ${className}`}>
      <Reveal>
        <h2 className="font-display text-[clamp(1.8rem,4vw,2.6rem)]">{heading}</h2>
        {lead && <p className="measure mt-3 text-muted">{lead}</p>}
        {note && (
          <p className="measure mt-4 border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">
            {note}
          </p>
        )}
      </Reveal>

      <ul className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal as="li" key={t.id} delay={(i % 3) * 0.07}>
            <TestimonialCard t={t} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
