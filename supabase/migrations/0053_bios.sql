-- Biography / background text for the parish directory, at every level: province, archdiocese/diocese,
-- deanery, and parish. Admin-editable everywhere; parishes can also be updated by the public through the
-- existing "Add your parish" / church_submissions review flow.

alter table public.dioceses add column if not exists bio text;
-- One line per deanery: "Ikeja Deanery: Founded in 1950, this deanery covers ..." — same format as the
-- existing deanery_regions field, so it looks up the same loose way ("Ikeja Deanery" matches "Ikeja").
alter table public.dioceses add column if not exists deanery_bios text;

alter table public.directory_regions add column if not exists bio text;

alter table public.churches add column if not exists bio text;
alter table public.church_submissions add column if not exists bio text;
