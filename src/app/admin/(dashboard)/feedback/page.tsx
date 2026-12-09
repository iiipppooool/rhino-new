import { requireStaff } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import { updateFeedback, deleteFeedback } from './actions';
import { ConfirmButton } from '@/components/admin/confirm-button';

export const metadata = { title: 'Feedback' };
export const dynamic = 'force-dynamic';

type Row = {
  id: string; name: string; email: string; organisation: string | null;
  session_type: string | null; session_date: string | null; rating: number | null;
  went_well: string | null; could_improve: string | null;
  quote_permission: boolean; name_permission: boolean; published: boolean;
  internal_notes: string | null; created_at: string;
};

function Badge({ tone, children }: { tone: 'good' | 'muted' | 'warn'; children: React.ReactNode }) {
  const styles = {
    good: 'bg-emerald-500/15 text-emerald-300',
    warn: 'bg-flag/15 text-flag',
    muted: 'bg-surface-2 text-muted',
  }[tone];
  return <span className={`rounded px-2 py-0.5 text-xs font-medium ${styles}`}>{children}</span>;
}

export default async function FeedbackPage({
  searchParams,
}: { searchParams: Promise<{ filter?: string }> }) {
  const staff = await requireStaff();
  const { filter } = await searchParams;

  const supabase = await createClient();
  let query = supabase.from('feedback').select('*').order('created_at', { ascending: false }).limit(200);
  if (filter === 'quotable') query = query.eq('quote_permission', true).eq('published', false);

  const { data, error } = await query;
  const rows = (data ?? []) as Row[];
  const quotable = rows.filter((r) => r.quote_permission && !r.published).length;

  return (
    <div className="p-6 sm:p-10">
      <header className="mb-6">
        <h1 className="font-display text-3xl">Feedback</h1>
        <p className="mt-1 text-sm text-muted">
          {rows.length} shown. {quotable} cleared to quote and not yet used.
        </p>
      </header>

      <nav className="mb-6 flex flex-wrap gap-2">
        <a href="/admin/feedback"
          className={`rounded-full border px-3.5 py-1.5 text-xs ${!filter ? 'border-accent bg-accent text-canvas' : 'border-line text-muted hover:border-blue hover:text-ink'}`}>
          All
        </a>
        <a href="/admin/feedback?filter=quotable"
          className={`rounded-full border px-3.5 py-1.5 text-xs ${filter === 'quotable' ? 'border-accent bg-accent text-canvas' : 'border-line text-muted hover:border-blue hover:text-ink'}`}>
          Ready to quote
        </a>
      </nav>

      {error && (
        <p role="alert" className="mb-6 rounded-lg border border-accent/60 bg-accent/10 px-4 py-3 text-sm">
          {error.message}
        </p>
      )}

      {rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line px-8 py-16 text-center">
          <h2 className="font-display text-xl">Nothing yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Send the link to <code className="rounded bg-base px-1.5 py-0.5 text-xs">/feedback</code>{' '}
            after a session. Ask while they are still pleased with you, not three months later.
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {rows.map((r) => (
            <li key={r.id} className="rounded-xl border border-line bg-surface p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="font-display text-lg">{r.name}</h2>
                  <p className="text-xs text-muted">
                    {r.organisation ? `${r.organisation} · ` : ''}{r.email}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {r.session_type}
                    {r.session_date ? ` · ${new Date(r.session_date).toLocaleDateString('en-GB')}` : ''}
                    {r.rating ? ` · ${r.rating}/5` : ''}
                    {` · received ${new Date(r.created_at).toLocaleDateString('en-GB')}`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {r.quote_permission
                    ? <Badge tone="good">May quote</Badge>
                    : <Badge tone="muted">Private</Badge>}
                  {r.quote_permission && (r.name_permission
                    ? <Badge tone="good">May name</Badge>
                    : <Badge tone="warn">Name withheld</Badge>)}
                  {r.published && <Badge tone="muted">On the site</Badge>}
                </div>
              </div>

              {r.went_well && (
                <div className="mt-4">
                  <h3 className="text-xs uppercase tracking-wider text-muted">What went well</h3>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-ink">{r.went_well}</p>
                </div>
              )}
              {r.could_improve && (
                <div className="mt-4">
                  <h3 className="text-xs uppercase tracking-wider text-muted">What could be better</h3>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-ink">{r.could_improve}</p>
                </div>
              )}

              {r.quote_permission && !r.published && (
                <p className="mt-4 rounded border-l-2 border-accent bg-base px-3 py-2 text-xs leading-relaxed text-muted">
                  To publish: add an entry to{' '}
                  <code className="rounded bg-surface px-1 py-0.5">src/config/testimonials.ts</code>{' '}
                  with namePermission set to{' '}
                  <code className="rounded bg-surface px-1 py-0.5">
                    {r.name_permission ? 'confirmed' : 'pending'}
                  </code>
                  , then mark it below. Quote their words exactly.
                </p>
              )}

              <form action={updateFeedback} className="mt-5 flex flex-wrap items-end gap-3">
                <input type="hidden" name="id" value={r.id} />
                <div className="min-w-0 flex-1">
                  <label htmlFor={`notes-${r.id}`} className="mb-1 block text-xs text-muted">Internal notes</label>
                  <input id={`notes-${r.id}`} name="internal_notes" defaultValue={r.internal_notes ?? ''}
                    className="w-full rounded-lg border border-line bg-base px-3 py-2 text-sm focus:border-blue focus:outline-none" />
                </div>
                <input type="hidden" name="published" value={String(!r.published)} />
                <button type="submit" className="rounded-full border border-line px-4 py-2 text-sm hover:border-blue">
                  {r.published ? 'Mark as not used' : 'Mark as used'}
                </button>
              </form>

              {staff.role === 'admin' && (
                <form action={deleteFeedback} className="mt-3">
                  <input type="hidden" name="id" value={r.id} />
                  <ConfirmButton
                    message={`Permanently delete the feedback from ${r.name}? This cannot be undone.`}
                    className="text-xs text-accent underline underline-offset-4"
                  >
                    Delete
                  </ConfirmButton>
                </form>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
