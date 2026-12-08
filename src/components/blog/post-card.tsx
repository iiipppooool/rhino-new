import Link from 'next/link';
import Image from 'next/image';
import { formatDate, type PostCard as PostCardData } from '@/lib/posts';
import { formatDuration } from '@/lib/video';

/** Shared card for the journal and the vlog listings. */
export function PostCard({ post, featured = false }: { post: PostCardData; featured?: boolean }) {
  const isVlog = post.kind === 'vlog';
  const duration = formatDuration(post.video_seconds);

  return (
    <Link
      href={`/${isVlog ? 'vlog' : 'blog'}/${post.slug}`}
      className={`group flex h-full overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-blue/60 ${
        featured ? 'flex-col lg:grid lg:grid-cols-2' : 'flex-col'
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]' : 'aspect-[16/10]'}`}>
        {post.cover_image_url ? (
          <Image
            src={post.cover_image_url}
            alt=""
            fill
            sizes={featured ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
            className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
          />
        ) : (
          <div className="h-full w-full bg-surface-2" />
        )}

        {isVlog && (
          <>
            <span aria-hidden="true" className="absolute inset-0 bg-canvas/25" />
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent transition-transform duration-300 motion-safe:group-hover:scale-110"
            >
              <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-canvas"><path d="M8 5v14l11-7z" /></svg>
            </span>
            {duration && (
              <span className="absolute bottom-2.5 right-2.5 rounded bg-canvas/85 px-1.5 py-0.5 text-xs font-medium tabular-nums text-ink">
                {duration}
              </span>
            )}
          </>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${featured ? 'justify-center p-7 sm:p-10' : 'p-6'}`}>
        <span className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-accent">
          {featured ? 'Latest' : isVlog ? 'Video' : (post.tags[0] ?? 'Journal')}
        </span>
        <h2 className={`mt-2 font-display leading-snug ${featured ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>
          {post.title}
        </h2>
        {post.excerpt && (
          <p className={`flex-1 leading-relaxed text-muted ${featured ? 'measure mt-4' : 'mt-2.5 text-sm'}`}>
            {post.excerpt}
          </p>
        )}
        <p className={`text-muted ${featured ? 'mt-5 text-sm' : 'mt-5 text-xs'}`}>
          {formatDate(post.published_at)}
          {isVlog && duration ? ` · ${duration}` : ''}
        </p>
      </div>
    </Link>
  );
}

/** Tag filter chips, shared by both listings. */
export function TagChips({
  tags, active, basePath,
}: { tags: string[]; active?: string; basePath: string }) {
  if (tags.length === 0) return null;
  const chip = (href: string, label: string, on: boolean) => (
    <li key={href + label}>
      <Link
        href={href}
        aria-current={on ? 'true' : undefined}
        className={`inline-block rounded-full border px-4 py-1.5 text-sm transition-colors ${
          on ? 'border-accent bg-accent text-canvas' : 'border-line text-muted hover:border-blue hover:text-ink'
        }`}
      >
        {label}
      </Link>
    </li>
  );
  return (
    <nav aria-label="Filter by tag" className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
      <ul className="flex flex-wrap gap-2">
        {chip(basePath, 'All', !active)}
        {tags.map((t) => chip(`${basePath}?tag=${encodeURIComponent(t)}`, t, active === t))}
      </ul>
    </nav>
  );
}

/** Previous/next links, shared by both listings. */
export function Pagination({
  page, totalPages, basePath, tag,
}: { page: number; totalPages: number; basePath: string; tag?: string }) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-3">
      {page > 1 && (
        <Link href={{ pathname: basePath, query: { ...(tag && { tag }), page: page - 1 } }}
          className="rounded-full border border-line px-5 py-2.5 text-sm hover:border-blue">
          Previous
        </Link>
      )}
      <span className="text-sm text-muted">Page {page} of {totalPages}</span>
      {page < totalPages && (
        <Link href={{ pathname: basePath, query: { ...(tag && { tag }), page: page + 1 } }}
          className="rounded-full border border-line px-5 py-2.5 text-sm hover:border-blue">
          Next
        </Link>
      )}
    </nav>
  );
}
