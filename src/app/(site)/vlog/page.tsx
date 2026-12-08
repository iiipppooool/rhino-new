import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/marketing/page-hero';
import { CtaBand } from '@/components/marketing/cta-band';
import { Reveal, Wipe } from '@/components/ui/motion';
import { PostCard, TagChips, Pagination } from '@/components/blog/post-card';
import { getPublishedPosts, getAllTags, POSTS_PER_PAGE } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Vlog',
  description:
    'Video from VRhino: sessions we have run, what VR boxing actually looks like, and what happens behind the scenes.',
  alternates: { canonical: '/vlog' },
};

export const revalidate = 300;

export default async function VlogPage({
  searchParams,
}: { searchParams: Promise<{ tag?: string; page?: string }> }) {
  const { tag, page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);

  const [{ posts, total, configured }, tags] = await Promise.all([
    getPublishedPosts({ page, tag, kind: 'vlog' }),
    getAllTags('vlog'),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
  const showFeature = page === 1 && !tag && posts.length > 0;
  const featured = showFeature ? posts[0] : undefined;
  const grid = showFeature ? posts.slice(1) : posts;

  return (
    <>
      <PageHero
        eyebrow="Vlog"
        title="See it for yourself."
        lead="Short films from real sessions. What a workshop actually looks like, what the kit does, and what the young people make of it."
      >
        <Link href="/blog" className="text-blue-light underline underline-offset-4 hover:text-accent">
          Prefer to read? The journal is here.
        </Link>
      </PageHero>

      <TagChips tags={tags} active={tag} basePath="/vlog" />

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        {posts.length === 0 ? (
          <Reveal>
            <div className="rounded-xl border border-dashed border-line px-8 py-20 text-center">
              <span aria-hidden="true" className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-line">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-muted"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <h2 className="font-display text-2xl">
                {tag ? `No videos tagged "${tag}" yet` : 'No videos yet'}
              </h2>
              <p className="measure mx-auto mt-3 text-muted">
                {configured
                  ? 'We are filming our next few sessions. Nothing goes up here until there is something real to show.'
                  : 'The vlog is not connected to its database yet.'}
              </p>
              <Link href="/book" className="mt-7 inline-block text-blue-light underline underline-offset-4">
                Book a session instead
              </Link>
            </div>
          </Reveal>
        ) : (
          <>
            {featured && (
              <Wipe className="mb-12">
                <PostCard post={featured} featured />
              </Wipe>
            )}
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {grid.map((p, i) => (
                <Reveal as="li" key={p.id} delay={(i % 3) * 0.07}>
                  <PostCard post={p} />
                </Reveal>
              ))}
            </ul>
            <Pagination page={page} totalPages={totalPages} basePath="/vlog" tag={tag} />
          </>
        )}
      </section>

      <CtaBand heading="Want a session like that?" />
    </>
  );
}
