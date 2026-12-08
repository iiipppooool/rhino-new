'use client';

import { useActionState, useState } from 'react';
import { signIn, requestPasswordReset, signInWithGoogle, type AuthState } from './actions';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';

const field =
  'w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink placeholder:text-muted focus:border-blue focus:outline-none';

export function LoginForm({ next, initialError }: { next?: string; initialError?: string }) {
  const [mode, setMode] = useState<'signin' | 'reset'>('signin');
  const [signInState, signInAction, signingIn] = useActionState<AuthState, FormData>(signIn, {
    error: initialError,
  });
  const [resetState, resetAction, resetting] = useActionState<AuthState, FormData>(
    requestPasswordReset,
    {},
  );
  const [googleState, googleAction, googleBusy] = useActionState<AuthState, FormData>(
    signInWithGoogle,
    {},
  );

  const state = mode === 'signin' ? (googleState.error ? googleState : signInState) : resetState;

  return (
    <div className="w-full max-w-sm">
      <div className="mb-9 flex justify-center text-ink">
        <Logo />
      </div>

      <div className="rounded-xl border border-line bg-surface p-7">
        <h1 className="font-display text-2xl">
          {mode === 'signin' ? 'Sign in' : 'Reset your password'}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {mode === 'signin'
            ? 'VRhino admin. Accounts are created by an administrator, including for Google sign-in.'
            : 'We will email you a link to set a new password.'}
        </p>

        {state.error && (
          <p role="alert" className="mt-5 rounded-lg border border-accent/60 bg-accent/10 px-4 py-3 text-sm text-ink">
            {state.error}
          </p>
        )}
        {state.notice && (
          <p role="status" className="mt-5 rounded-lg border border-blue/50 bg-blue/10 px-4 py-3 text-sm text-ink">
            {state.notice}
          </p>
        )}

        {mode === 'signin' && (
          <>
            <form action={googleAction} className="mt-6">
              {next && <input type="hidden" name="next" value={next} />}
              <button
                type="submit"
                disabled={googleBusy}
                className="flex w-full items-center justify-center gap-3 rounded-full border border-line bg-surface-2 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-blue disabled:opacity-55"
              >
                <svg viewBox="0 0 18 18" aria-hidden="true" className="h-4.5 w-4.5 shrink-0">
                  <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z" />
                  <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18Z" />
                  <path fill="#FBBC05" d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33Z" />
                  <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.9 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58Z" />
                </svg>
                {googleBusy ? 'Redirecting…' : 'Continue with Google'}
              </button>
            </form>

            <div className="my-5 flex items-center gap-3" aria-hidden="true">
              <span className="h-px flex-1 bg-line" />
              <span className="text-xs text-muted">or</span>
              <span className="h-px flex-1 bg-line" />
            </div>
          </>
        )}

        {mode === 'signin' ? (
          <form action={signInAction} className="space-y-4">
            {next && <input type="hidden" name="next" value={next} />}
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
              <input id="email" name="email" type="email" autoComplete="username" required className={field} />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium">Password</label>
              <input id="password" name="password" type="password" autoComplete="current-password" required className={field} />
            </div>
            <Button type="submit" disabled={signingIn} className="w-full">
              {signingIn ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
        ) : (
          <form action={resetAction} className="space-y-4">
            <div>
              <label htmlFor="reset-email" className="mb-1.5 block text-sm font-medium">Email</label>
              <input id="reset-email" name="email" type="email" autoComplete="username" required className={field} />
            </div>
            <Button type="submit" disabled={resetting} className="w-full">
              {resetting ? 'Sending…' : 'Send reset link'}
            </Button>
          </form>
        )}

        <button
          type="button"
          onClick={() => setMode(mode === 'signin' ? 'reset' : 'signin')}
          className="mt-5 text-sm text-muted underline underline-offset-4 hover:text-ink"
        >
          {mode === 'signin' ? 'Forgot your password?' : 'Back to sign in'}
        </button>
      </div>
    </div>
  );
}
