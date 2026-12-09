'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireStaff, requireAdmin } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

export async function updateFeedback(formData: FormData) {
  await requireStaff();
  const id = z.uuid().safeParse(formData.get('id'));
  if (!id.success) return;

  const supabase = await createClient();
  const patch: Record<string, unknown> = {};
  if (formData.has('published')) patch.published = formData.get('published') === 'true';
  const notes = formData.get('internal_notes');
  if (typeof notes === 'string') patch.internal_notes = notes.slice(0, 10_000) || null;
  if (Object.keys(patch).length === 0) return;

  const { error } = await supabase.from('feedback').update(patch).eq('id', id.data);
  if (error) console.error('[feedback] update failed:', error.message);
  revalidatePath('/admin/feedback');
}

export async function deleteFeedback(formData: FormData) {
  // Admin only, and the route for honouring a deletion request.
  await requireAdmin();
  const id = z.uuid().safeParse(formData.get('id'));
  if (!id.success) return;

  const supabase = await createClient();
  const { error } = await supabase.from('feedback').delete().eq('id', id.data);
  if (error) console.error('[feedback] delete failed:', error.message);
  revalidatePath('/admin/feedback');
}
