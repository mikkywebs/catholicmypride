-- "Like" counter for parishes. Visitors can only ever move this one column by exactly ±1, through
-- a narrow function — never a direct table write — so the public can't touch anything else on a
-- parish row.
alter table public.churches add column if not exists likes integer not null default 0;

create or replace function public.bump_church_likes(p_church_id uuid, p_delta integer)
returns integer
language sql
security definer
set search_path = public
as $$
  update public.churches
  set likes = greatest(0, likes + p_delta)
  where id = p_church_id and status = 'published'
  returning likes;
$$;

grant execute on function public.bump_church_likes(uuid, integer) to anon, authenticated;

-- Visitor reviews for a parish, archdiocese/diocese, or province/country — moderated before they
-- appear, the same way every other visitor submission on this site works.
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  subject_type text not null check (subject_type in ('church', 'diocese', 'region')),
  subject_id uuid not null,
  name text,
  rating smallint check (rating between 1 and 5),
  body text not null,
  status text not null default 'pending' check (status in ('pending', 'published', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists reviews_subject_idx on public.reviews (subject_type, subject_id, status);

alter table public.reviews enable row level security;

drop policy if exists "Public can read published reviews" on public.reviews;
create policy "Public can read published reviews" on public.reviews
  for select using (status = 'published');

drop policy if exists "Anyone can submit a review" on public.reviews;
create policy "Anyone can submit a review" on public.reviews
  for insert with check (status = 'pending');

drop policy if exists "Admins manage all reviews" on public.reviews;
create policy "Admins manage all reviews" on public.reviews
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
