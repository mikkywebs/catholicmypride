-- Lets the contact form quietly set aside messages that look like cold-outreach marketing
-- pitches (SEO/"grow your rankings" spam etc.), without deleting them, so Michael can still
-- check the Spam tab if something genuine ever gets caught by mistake.
alter table public.contact_messages add column if not exists is_spam boolean not null default false;
create index if not exists contact_messages_spam_idx on public.contact_messages (is_spam, created_at);
