-- Vlogs: a post can be an article or a video.
--
-- Kept on the posts table rather than a separate table, because a vlog shares
-- everything an article has (slug, excerpt, cover, tags, status, publish date)
-- and differs only by carrying a video. A second table would duplicate the
-- RLS, the revalidation and the admin UI for no gain.

create type public.post_kind as enum ('article', 'vlog');

alter table public.posts
  add column kind public.post_kind not null default 'article',
  add column video_url text,
  -- Rough length in seconds, shown on cards. Optional.
  add column video_seconds integer;

-- A vlog without a video is not a vlog. Enforced here as well as in the form,
-- so a bad write cannot create one.
alter table public.posts
  add constraint posts_vlog_needs_video
    check (kind <> 'vlog' or (video_url is not null and length(trim(video_url)) > 0));

alter table public.posts
  add constraint posts_video_seconds_sane
    check (video_seconds is null or (video_seconds > 0 and video_seconds <= 86400));

create index posts_kind_idx on public.posts (kind, published_at desc)
  where status = 'published';

comment on column public.posts.video_url is
  'Full YouTube or Vimeo watch URL. Parsed and validated in src/lib/video.ts.';
