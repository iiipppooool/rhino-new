import { isTodo, todoHint } from '@/config/site';

/**
 * Renders an unsupplied fact so it is impossible to ship by accident.
 * Used wherever the brief left a [BRACKET] unfilled.
 */
export function Todo({ value, className = '' }: { value: string; className?: string }) {
  // Self-correcting: an unguarded call site would otherwise dress a real,
  // supplied value up as an unfilled placeholder. One such call shipped on the
  // Events page and was invisible until the value was filled in.
  if (!isTodo(value)) return <>{value}</>;

  return (
    <span
      data-todo="true"
      className={`inline-flex items-center gap-1.5 rounded border border-dashed border-flag/70 bg-flag/10 px-2 py-0.5 align-baseline text-[0.8em] font-semibold tracking-tight text-flag ${className}`}
      title="This fact was not supplied. Set it in src/config/site.ts"
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3 w-3 shrink-0 fill-current">
        <path d="M8 1 15 14H1Zm0 4v4.5h0V5Zm-.9 0h1.8v5H7.1Zm0 6h1.8v1.8H7.1Z" />
      </svg>
      {todoHint(value)}
    </span>
  );
}

/**
 * A slot where no suitable photo was found.
 *
 * Deliberately NOT filled with an unrelated stock image. Earlier versions
 * rendered amber hatching, which read as a broken page to a visitor. This
 * reads as a considered empty frame instead: the brand mark, quiet geometry
 * and nothing that pretends to be a photograph.
 *
 * It still carries data-replace="true", and /admin/settings and PHOTOS.md
 * still list every unfilled slot, so nothing is lost by making it calm.
 */
export function PhotoPlaceholder({
  brief,
  className = '',
  ratio = 'aspect-[4/3]',
}: {
  brief: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      data-replace="true"
      data-photo-missing="true"
      role="img"
      aria-label={`Photograph coming soon: ${brief}`}
      title={brief}
      className={`${ratio} relative w-full overflow-hidden rounded-[inherit] border border-line bg-surface ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_35%,rgba(59,130,246,0.12),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--color-ink)_1px,transparent_1px),linear-gradient(90deg,var(--color-ink)_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 fill-muted/50">
          <path d="M4 21 C4 11.5 9.5 4 19.5 2.5 C17 7 15.5 11 15.5 15.5 L15.5 21 Z" />
        </svg>
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted/80">
          Photo coming soon
        </span>
      </div>
    </div>
  );
}

/**
 * A slot for a real in-headset screenshot.
 *
 * Styled as a capture frame rather than a photo frame, so it reads as "a
 * screenshot goes here" instead of looking like a broken image. Every Quest
 * can record and screenshot gameplay, so these are gettable in an afternoon.
 * Nothing AI generated goes in them.
 */
export function ScreenshotPlaceholder({
  brief,
  className = '',
}: {
  brief: string;
  className?: string;
}) {
  return (
    <div
      data-replace="true"
      data-screenshot-missing="true"
      role="img"
      aria-label={`Screenshot coming soon: ${brief}`}
      title={brief}
      className={`relative aspect-video w-full overflow-hidden rounded-lg border border-line bg-canvas ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.09] [background-image:linear-gradient(var(--color-blue)_1px,transparent_1px),linear-gradient(90deg,var(--color-blue)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      {/* Corner marks, like a capture frame. */}
      <span aria-hidden="true" className="absolute left-3 top-3 h-3.5 w-3.5 border-l border-t border-muted/40" />
      <span aria-hidden="true" className="absolute right-3 top-3 h-3.5 w-3.5 border-r border-t border-muted/40" />
      <span aria-hidden="true" className="absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-muted/40" />
      <span aria-hidden="true" className="absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-muted/40" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted/80">
          Screenshot coming soon
        </span>
      </div>
    </div>
  );
}

/**
 * An internal to-do, for ADMIN PAGES ONLY.
 *
 * These were on /boxing and /schools, where visitors read "Nothing goes here
 * until it is real" on a live marketing page. A note to yourself is not
 * content. Outstanding items belong in /admin/settings, which lists them.
 */
export function ProofPlaceholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      data-placeholder="proof"
      className={`flex min-h-32 flex-col justify-center gap-2 rounded-lg border border-dashed border-flag/40 bg-flag/[0.04] p-6 ${className}`}
    >
      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-flag">
        {label}
      </span>
      <span className="text-sm text-muted">
        Nothing goes here until it is real. No invented quotes, numbers or logos.
      </span>
    </div>
  );
}
