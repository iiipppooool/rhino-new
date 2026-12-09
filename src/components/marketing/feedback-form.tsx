'use client';

import { useActionState, useEffect, useId, useRef } from 'react';
import Script from 'next/script';
import { submitFeedback, type FeedbackState } from '@/app/(site)/feedback/actions';
import { SESSION_TYPES } from '@/lib/schemas';
import { Button } from '@/components/ui/button';

const field =
  'w-full rounded-lg border bg-surface px-4 py-3 text-ink placeholder:text-muted focus:border-blue focus:outline-none';

function Field({
  label, name, error, children, hint, required,
}: {
  label: string; name: string; error?: string; children: React.ReactNode; hint?: string; required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && <span className="ml-1 text-accent" aria-hidden="true">*</span>}
        {!required && <span className="ml-1.5 text-xs font-normal text-muted">(optional)</span>}
      </label>
      {hint && <p className="mb-1.5 text-xs text-muted">{hint}</p>}
      {children}
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-sm text-accent">▲ {error}</p>
      )}
    </div>
  );
}

export function FeedbackForm({ turnstileSiteKey }: { turnstileSiteKey: string }) {
  const [state, formAction, pending] = useActionState<FeedbackState, FormData>(submitFeedback, {
    status: 'idle',
  });
  const errorRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const hpId = useId();
  const err = state.fieldErrors ?? {};
  const cls = (n: string) => `${field} ${err[n] ? 'border-accent' : 'border-line'}`;

  useEffect(() => {
    if (state.status === 'error') {
      errorRef.current?.focus();
      try { window.turnstile?.reset(); } catch { /* widget absent */ }
    }
    if (state.status === 'success') successRef.current?.focus();
  }, [state.status]);

  if (state.status === 'success') {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="rounded-xl border border-line bg-surface p-8 sm:p-10">
        <span aria-hidden="true" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-canvas">
          <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 10.5l4 4 8-9" />
          </svg>
        </span>
        <h2 className="mt-5 font-display text-2xl">Thank you, that is genuinely useful.</h2>
        <p className="measure mt-3 text-muted">
          If you said we could quote you, we will only use what you actually wrote, and we will
          not add your name unless you ticked that box too.
        </p>
        <Button href="/" variant="outline" className="mt-7">Back to the site</Button>
      </div>
    );
  }

  return (
    <>
      {turnstileSiteKey && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      )}

      <form action={formAction} noValidate className="space-y-8">
        <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden">
          <label htmlFor={`ref-${hpId}`}>Leave this field empty</label>
          <input id={`ref-${hpId}`} type="text" name="vr_site_ref" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>

        {state.status === 'error' && state.message && (
          <div ref={errorRef} tabIndex={-1} role="alert"
            className="rounded-lg border border-accent/60 bg-accent/10 px-4 py-3 text-sm text-ink">
            {state.message}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" name="name" error={err.name} required>
            <input id="name" name="name" autoComplete="name" className={cls('name')} aria-invalid={!!err.name} />
          </Field>
          <Field label="Email" name="email" error={err.email} required>
            <input id="email" name="email" type="email" autoComplete="email" className={cls('email')} aria-invalid={!!err.email} />
          </Field>
          <Field label="Organisation" name="organisation" error={err.organisation}>
            <input id="organisation" name="organisation" autoComplete="organization" className={cls('organisation')} />
          </Field>
          <Field label="Which session?" name="session_type" error={err.session_type} required>
            <select id="session_type" name="session_type" defaultValue="" className={cls('session_type')} aria-invalid={!!err.session_type}>
              <option value="" disabled>Choose one</option>
              {SESSION_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Date of the session" name="session_date" error={err.session_date}>
            <input id="session_date" name="session_date" type="date" className={cls('session_date')} />
          </Field>
          <Field label="Out of five" name="rating" error={err.rating} hint="Rough is fine.">
            <select id="rating" name="rating" defaultValue="" className={cls('rating')}>
              <option value="">Rather not say</option>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </Field>
        </div>

        <div className="space-y-5 border-t border-line pt-8">
          <Field label="What went well?" name="went_well" error={err.went_well} required>
            <textarea id="went_well" name="went_well" rows={4} className={`${cls('went_well')} resize-y`} aria-invalid={!!err.went_well} />
          </Field>
          <Field
            label="What could have been better?"
            name="could_improve"
            error={err.could_improve}
            hint="This is the one we actually learn from. Be blunt."
          >
            <textarea id="could_improve" name="could_improve" rows={4} className={`${cls('could_improve')} resize-y`} />
          </Field>
        </div>

        <fieldset className="space-y-4 border-t border-line pt-8">
          <legend className="mb-1 text-sm font-medium text-ink">Using what you wrote</legend>
          <p className="measure mb-3 text-sm text-muted">
            Both unticked and this stays private to us.
          </p>

          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
            <input type="checkbox" name="quote_permission" className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[var(--color-accent)]" />
            <span>You may quote what I wrote on your website.</span>
          </label>

          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
            <input type="checkbox" name="name_permission" aria-invalid={!!err.name_permission}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[var(--color-accent)]" />
            <span>
              You may use my name with it.
              <span className="mt-0.5 block text-xs text-muted">
                Only applies if you ticked the box above.
              </span>
            </span>
          </label>
          {err.name_permission && <p role="alert" className="ml-8 text-sm text-accent">{err.name_permission}</p>}
        </fieldset>

        {turnstileSiteKey && (
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-theme="dark" data-response-field-name="turnstileToken" />
        )}

        <Button type="submit" disabled={pending} punch className="w-full py-4 text-base sm:w-auto sm:px-10">
          {pending ? 'Sending…' : 'Send feedback'}
        </Button>
      </form>
    </>
  );
}
