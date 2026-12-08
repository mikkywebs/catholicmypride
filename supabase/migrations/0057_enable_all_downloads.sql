-- Turns the "Download MP3" button on for every song, prayer, chaplet, novena and blog post that
-- has audio. An earlier migration (0035) had switched new uploads to download-off by default;
-- this reverses that site-wide, at Michael's request, to encourage people to download a track
-- instead of streaming it repeatedly.
update public.songs    set allow_download = true;
update public.posts    set allow_download = true;
update public.prayers  set allow_download = true;
update public.chaplets set allow_download = true;
update public.novenas  set allow_download = true;

-- New uploads from here on default to download-on too.
alter table public.songs    alter column allow_download set default true;
alter table public.posts    alter column allow_download set default true;
alter table public.prayers  alter column allow_download set default true;
alter table public.chaplets alter column allow_download set default true;
alter table public.novenas  alter column allow_download set default true;
