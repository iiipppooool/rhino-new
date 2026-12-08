import Link from 'next/link';
import NextImage from 'next/image';
import { CtaBand } from '@/components/marketing/cta-band';
import { Button } from '@/components/ui/button';
import { VideoEmbed } from '@/components/vlog/video-embed';
import { formatDuration } from '@/lib/video';
import {
  renderPostBody, readingTime, formatDate,
  type PostWithAuthor, type PostCard as PostCardData,
} from '@/lib/posts';

/** Full post page, shared by an article at /blog and a vlog at /vlog. */
export function PostView({
  post, others, shareUrl,
}: { post: PostWithAuthor; others: PostCardData[]; shareUrl: string }) {
  const isVlog = post.kind === 'vlog';
  const section = isVlog ? { path: '/vlog', label: 'vlog' } : { path: '/blog', label: 'journal' };
  const html = renderPostBody(post.body);
  const mins = readingTime(post.body);
  const duration = formatDuration(post.video_seconds);
  const author = post.author?.full_name ?? 'VRhino';

  return (
    <>
      <article>
        <header className="mx-auto max-w-3xl px-5 pb-10 pt-32 sm:px-8 sm:pt-40">
          <Link href={section.path} className="text-sm text-muted underline underline-offset-4 hover:text-ink">
            Back to the {section.label}
          </Link>

          {post.tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <li key={t}>
                  <Link href={`${section.path}?tag=${encodeURIComponent(t)}`}
                    className="inline-block rounded-full border border-line px-3 py-1 text-xs text-muted hover:border-blue hover:text-ink">
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <h1 className="mt-5 font-display text-[clamp(2.2rem,5.5vw,3.8rem)] leading-[1] tracking-[-0.03em]">
            {post.title}
          </h1>
          {post.excerpt && <p className="mt-5 text-lg leading-relaxed text-muted">{post.excerpt}</p>}

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-6 text-sm text-muted">
            <span className="flex items-center gap-2.5">
              <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-2 font-display text-xs text-ink">
                {author.slice(0, 1).toUpperCase()}
              </span>
              <span className="text-ink">{author}</span>
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.published_at ?? undefined}>{formatDate(post.published_at)}</time>
            <span aria-hidden="true">·</span>
            <span>{isVlog ? (duration ? `${duration} watch` : 'Video') : `${mins} min read`}</span>
          </div>
        </header>

        {isVlog && post.video_url ? (
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <VideoEmbed videoUrl={post.video_url} poster={post.cover_image_url} title={post.title} />
          </div>
        ) : (
          post.cover_image_url && (
            <div className="mx-auto max-w-5xl px-5 sm:px-8">
              <div className="relative aspect-[21/9] overflow-hidden rounded-xl">
                <NextImage src={post.cover_image_url} alt="" fill priority sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
              </div>
            </div>
          )
        )}

        {html && (
          <div
            className="prose prose-invert mx-auto max-w-[68ch] px-5 py-14 sm:px-8
              prose-headings:font-display prose-headings:tracking-[-0.02em]
              prose-p:leading-relaxed prose-p:text-muted
              prose-li:text-muted prose-strong:text-ink
              prose-a:text-blue-light prose-a:underline prose-a:underline-offset-4
              prose-blockquote:border-l-accent prose-blockquote:not-italic prose-blockquote:text-ink
              prose-img:rounded-xl prose-hr:border-line"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )}

        <div className="mx-auto max-w-[68ch] px-5 pb-14 pt-6 sm:px-8">
          <div className="flex flex-wrap items-center gap-4 border-y border-line py-6 text-sm">
            <span className="text-muted">Share</span>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank" rel="noopener" className="text-blue-light underline underline-offset-4">LinkedIn</a>
            <a href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}`}
              target="_blank" rel="noopener" className="text-blue-light underline underline-offset-4">WhatsApp</a>
            <a href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(shareUrl)}`}
              className="text-blue-light underline underline-offset-4">Email</a>
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
          <h2 className="font-display text-2xl">More from the {section.label}</h2>
          <ul className="mt-7 grid gap-6 sm:grid-cols-3">
            {others.map((p) => (
              <li key={p.id}>
                <Link href={`${section.path}/${p.slug}`} className="group block rounded-xl border border-line bg-surface p-6 transition-colors hover:border-blue/60">
                  <h3 className="font-display text-lg leading-snug">{p.title}</h3>
                  <p className="mt-2 text-xs text-muted">{formatDate(p.published_at)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto max-w-[68ch] px-5 pb-20 sm:px-8">
        <div className="rounded-xl border border-line bg-surface p-8 text-center">
          <h2 className="font-display text-2xl">Fancy trying it?</h2>
          <p className="mt-3 text-muted">We bring the headsets and a host to your venue.</p>
          <Button href="/book" punch className="mt-6">Book an event</Button>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

/** Schema.org payload for a post, Article or VideoObject as appropriate. */
export function postJsonLd(post: PostWithAuthor, shareUrl: string) {
  const base = {
    '@context': 'https://schema.org',
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: { '@type': 'Organization', name: 'VRhino' },
    publisher: { '@type': 'Organization', name: 'VRhino' },
    ...(post.cover_image_url && { thumbnailUrl: post.cover_image_url, image: post.cover_image_url }),
  };

  if (post.kind === 'vlog') {
    return {
      ...base,
      '@type': 'VideoObject',
      name: post.title,
      description: post.excerpt ?? post.title,
      uploadDate: post.published_at,
      contentUrl: post.video_url ?? undefined,
      embedUrl: post.video_url ?? undefined,
      url: shareUrl,
    };
  }

  return {
    ...base,
    '@type': 'BlogPosting',
    headline: post.title,
    mainEntityOfPage: shareUrl,
  };
}
