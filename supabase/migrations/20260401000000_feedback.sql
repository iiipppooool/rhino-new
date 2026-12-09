-- Post-session feedback.
--
-- Separate from enquiries because it is a different thing at a different
-- point: an enquiry is someone asking, feedback is someone who has already
-- had a session. Mixing them would make the admin inbox useless.
--
-- The two permission columns are the point of this table. A quote is only
-- publishable with the customer's agreement, and their NAME needs its own
-- agreement on top of that, because publishing it is processing their
-- personal data for a new purpose. Capturing both at the moment they are
-- feeling positive is far easier than chasing it months later.

create table public.feedback (
  id                uuid primary key default gen_random_uuid(),
  name              text not null,
  email             text not null,
  organisation      text,
  session_type      text,
  session_date      date,
  rating            smallint,
  went_well         text,
  could_improve     text,

  /** May we quote this publicly at all. */
  quote_permission  boolean not null default false,
  /** May we attach their name to the quote. Meaningless without the above. */
  name_permission   boolean not null default false,

  /** Set by staff once the quote has actually been put on the site. */
  published         boolean not null default false,
  internal_notes    text,
  created_at        timestamptz not null default now(),

  constraint feedback_rating_range check (rating is null or (rating between 1 and 5)),
  -- Naming someone without permission to quote them at all makes no sense.
  constraint feedback_name_needs_quote check (not name_permission or quote_permission)
);

create index feedback_recent_idx on public.feedback (created_at desc);
create index feedback_quotable_idx on public.feedback (created_at desc)
  where quote_permission and not published;

alter table public.feedback enable row level security;

-- No anon policy, for the same reason as enquiries: granting anon INSERT would
-- expose the table on the public REST endpoint, where anyone could flood it
-- and bypass validation, Turnstile and rate limiting. Writes go through a
-- server action using the service-role key.
create policy "feedback: staff read"
  on public.feedback for select to authenticated
  using (public.is_staff());

create policy "feedback: staff update"
  on public.feedback for update to authenticated
  using (public.is_staff()) with check (public.is_staff());

create policy "feedback: admins delete"
  on public.feedback for delete to authenticated
  using (public.is_admin());

comment on table public.feedback is
  'Post-session feedback. quote_permission and name_permission are what make a testimonial publishable; see src/config/testimonials.ts.';
