import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { PostView, postJsonLd } from '@/components/blog/post-view';
import {
  getPublishedPost, getPublishedPosts, getPublishedSlugs, postPlainText,
} from '@/lib/posts';
import { siteUrl } from '@/lib/env';

const KIND = 'article' as const;
const PATH = '/blog';
const OTHER_PATH = '/vlog';

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs(KIND);
  return slugs.map((s) => ({ slug: s.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post || post.kind !== KIND) return { title: 'Not found' };

  const description = post.excerpt?.trim() || `${postPlainText(post.body).slice(0, 155).trim()}…`;

  return {
    title: post.title,
    description,
    alternates: { canonical: `${PATH}/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description,
      url: `${siteUrl}${PATH}/${post.slug}`,
      publishedTime: post.published_at ?? undefined,
      tags: post.tags,      images: post.cover_image_url ? [{ url: post.cover_image_url }] : undefined,
    },
    twitter: {
      card: post.cover_image_url ? 'summary_large_image' : 'summary',
      title: post.title,
      description,
      images: post.cover_image_url ? [post.cover_image_url] : undefined,
    },
  };
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  // Slugs are unique across both kinds, so a post reached under the wrong
  // section is sent to its real home rather than served at two URLs.
  if (post.kind !== KIND) redirect(`${OTHER_PATH}/${post.slug}`);

  const { posts } = await getPublishedPosts({ page: 1, kind: KIND, perPage: 4 });
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const shareUrl = `${siteUrl}${PATH}/${post.slug}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd(post, shareUrl)) }}
      />
      <PostView post={post} others={others} shareUrl={shareUrl} />
    </>
  );
}
