import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/marketing/page-hero';
import { CtaBand } from '@/components/marketing/cta-band';
import { Reveal, Wipe } from '@/components/ui/motion';
import { PostCard, TagChips, Pagination } from '@/components/blog/post-card';
import { getPublishedPosts, getAllTags, POSTS_PER_PAGE } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Journal',
  description:
    'Notes from VRhino: events we have run, what works in VR boxing, and what we are learning along the way.',
  alternates: { canonical: '/blog' },
};

export const revalidate = 300;

export default async function BlogPage({
  searchParams,
}: { searchParams: Promise<{ tag?: string; page?: string }> }) {
  const { tag, page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);

  const [{ posts, total, configured }, tags] = await Promise.all([
    getPublishedPosts({ page, tag, kind: 'article' }),
    getAllTags('article'),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
  const showFeature = page === 1 && !tag && posts.length > 0;
  const featured = showFeature ? posts[0] : undefined;
  const grid = showFeature ? posts.slice(1) : posts;

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="What we are learning."
        lead="Sessions we have run, things that worked, things that did not, and the occasional opinion about VR."
      >
        <Link href="/vlog" className="text-blue-light underline underline-offset-4 hover:text-accent">
          Looking for the videos?
        </Link>
      </PageHero>

      <TagChips tags={tags} active={tag} basePath="/blog" />

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        {posts.length === 0 ? (
          <Reveal>
            <div className="rounded-xl border border-dashed border-line px-8 py-20 text-center">
              <h2 className="font-display text-2xl">
                {tag ? `Nothing tagged "${tag}" yet` : 'No posts yet'}
              </h2>
              <p className="measure mx-auto mt-3 text-muted">
                {configured
                  ? 'We are only just getting going. Check back soon, or come and see us at an event.'
                  : 'The journal is not connected to its database yet.'}
              </p>
              <Link href="/book" className="mt-7 inline-block text-blue-light underline underline-offset-4">
                Book an event instead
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
            <Pagination page={page} totalPages={totalPages} basePath="/blog" tag={tag} />
          </>
        )}
      </section>

      <CtaBand heading="Want us at your place?" />
    </>
  );
}
