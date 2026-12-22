-- 0059: migration 0028 corrected Marian feasts, Guardian Angels and a couple of apostles' days that had
-- been auto-saved as kind='saint'. It missed the fixed-date feasts of the Lord himself and a few others
-- in the same General Roman Calendar file (data/saints/saints.json) — Christmas chief among them, which
-- is why "The Nativity of the Lord (Christmas)" was still showing as "Saint of the Day" instead of
-- "Feast of the Day". This repeats 0028's fix with the complete list. Safe to run more than once.
alter table public.saints add column if not exists kind text not null default 'saint';
update public.saints set kind = 'celebration' where slug in (
  'mary-the-holy-mother-of-god',
  'our-lady-of-lourdes',
  'our-lady-of-fatima',
  'the-visitation-of-the-blessed-virgin-mary',
  'our-lady-of-mount-carmel',
  'the-assumption-of-the-blessed-virgin-mary',
  'the-queenship-of-the-blessed-virgin-mary',
  'the-nativity-of-the-blessed-virgin-mary',
  'the-most-holy-name-of-mary',
  'our-lady-of-sorrows',
  'our-lady-of-the-rosary',
  'the-presentation-of-the-blessed-virgin-mary',
  'the-immaculate-conception-of-the-blessed-virgin-mary',
  'our-lady-of-loreto',
  'our-lady-of-guadalupe',
  'the-holy-guardian-angels',
  'the-conversion-of-saint-paul',
  'the-chair-of-saint-peter',
  'the-nativity-of-saint-john-the-baptist',
  'the-passion-of-saint-john-the-baptist',
  -- Missed by 0028 — feasts of the Lord and a few others:
  'the-nativity-of-the-lord-christmas',
  'the-annunciation-of-the-lord',
  'the-presentation-of-the-lord',
  'the-transfiguration-of-the-lord',
  'the-exaltation-of-the-holy-cross',
  'the-most-holy-name-of-jesus',
  'the-commemoration-of-all-the-faithful-departed-all-souls',
  'the-dedication-of-the-basilica-of-saint-mary-major',
  'the-dedication-of-the-basilicas-of-saints-peter-and-paul',
  'the-dedication-of-the-lateran-basilica'
);
notify pgrst, 'reload schema';
