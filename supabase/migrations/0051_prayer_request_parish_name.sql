-- Simpler than picking a diocese and parish from lists: just a name, typed by the visitor.
-- (If 0050 was already run, this also removes the diocese/parish picker columns it added.)

alter table public.prayer_requests add column if not exists parish_name text;
alter table public.prayer_requests drop column if exists diocese_id;
alter table public.prayer_requests drop column if exists church_id;
