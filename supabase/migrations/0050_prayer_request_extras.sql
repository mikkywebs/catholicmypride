-- Prayer requests: optional "which parish" tag, and the submitter's own Amen tap.

alter table public.prayer_requests add column if not exists diocese_id uuid references public.dioceses(id) on delete set null;
alter table public.prayer_requests add column if not exists church_id uuid references public.churches(id) on delete set null;
alter table public.prayer_requests add column if not exists amen_clicked boolean not null default false;

-- The person who just submitted taps Amen on their own thank-you screen. Anyone could in
-- principle call this with a guessed id, but all it does is flip one harmless flag.
create or replace function public.prayer_amen(p_id uuid)
returns void language sql security definer set search_path = public as $$
  update prayer_requests set amen_clicked = true where id = p_id;
$$;

grant execute on function public.prayer_amen(uuid) to anon, authenticated;
