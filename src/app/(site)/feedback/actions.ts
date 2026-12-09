'use server';

import { headers } from 'next/headers';
import { feedbackSchema } from '@/lib/schemas';
import { createAdminClient } from '@/lib/supabase/admin';
import { checkRateLimit, clientIp } from '@/lib/rate-limit';
import { verifyTurnstile } from '@/lib/turnstile';
import { isSupabaseConfigured } from '@/lib/env';

export type FeedbackState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
  fieldErrors?: Record<string, string>;
};

export async function submitFeedback(
  _prev: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, unknown>;
  raw.quote_permission = formData.get('quote_permission') === 'on';
  raw.name_permission = formData.get('name_permission') === 'on';

  // Honeypot. Answer as though it worked so a bot cannot tell it was caught.
  if (typeof raw.vr_site_ref === 'string' && raw.vr_site_ref.trim() !== '') {
    return { status: 'success' };
  }

  const parsed = feedbackSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[issue.path.join('.') || 'form'] ??= issue.message;
    }
    return { status: 'error', message: 'Some details need another look.', fieldErrors };
  }
  const data = parsed.data;

  const hdrs = await headers();
  const ip = clientIp(hdrs);

  const rl = await checkRateLimit({
    bucket: 'feedback',
    identifier: ip,
    limit: 5,
    windowSeconds: 60 * 60,
  });
  if (!rl.allowed) {
    return { status: 'error', message: 'That is a few submissions in a short time. Please try again later.' };
  }

  const turnstile = await verifyTurnstile(data.turnstileToken, ip);
  if (!turnstile.ok) {
    return { status: 'error', message: 'We could not verify that you are human. Please refresh and try again.' };
  }

  if (!isSupabaseConfigured) {
    return { status: 'error', message: 'The feedback form is not connected yet. Please email us instead.' };
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from('feedback').insert({
    name: data.name,
    email: data.email,
    organisation: data.organisation ?? null,
    session_type: data.session_type,
    session_date: data.session_date ?? null,
    rating: data.rating ?? null,
    went_well: data.went_well,
    could_improve: data.could_improve ?? null,
    quote_permission: data.quote_permission,
    // Enforced in the database too, but keep the row sane on the way in.
    name_permission: data.quote_permission && data.name_permission,
  });

  if (error) {
    console.error('[feedback] insert failed:', error.message);
    return { status: 'error', message: 'Something went wrong saving that. Please try again.' };
  }

  return { status: 'success' };
}
