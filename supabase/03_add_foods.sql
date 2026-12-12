-- ============================================================
-- LittleBites — seven foods added after the catalog was first seeded
-- Run this in the Supabase SQL editor (Project -> SQL -> New query).
-- Safe to re-run: a food already there is left untouched.
--
-- 01 and 02 already carry these seven, so a family created from now
-- on gets them at sign up. This file is for the family that already
-- exists, whose catalog was seeded before they were written.
-- ============================================================

insert into foods (family_id, name_en, name_es, category, description, tags)
select f.id, v.name_en, v.name_es, v.category::food_category, v.description, v.tags
from families f
cross join (values
  ('Kefir','Kéfir','dairy','Plain and unsweetened.','{calcium,protein,common_allergen}'::text[]),
  ('Almond','Almendra','other','Ground or as thinned cream, never whole.','{healthy_fats,common_allergen,choking_risk}'::text[]),
  ('Walnut','Nuez','other','Ground into porridge, never whole.','{healthy_fats,omega3,common_allergen,choking_risk}'::text[]),
  ('Sunflower seeds','Pipas de girasol','other','Ground, never whole.','{healthy_fats,choking_risk}'::text[]),
  ('Chia seeds','Semillas de chía','other','Soak them until they swell.','{fiber,omega3}'::text[]),
  ('Flax seeds','Semillas de lino','other','Ground, so the seed is of any use.','{fiber,omega3}'::text[]),
  ('Honey','Miel','other','Not before 12 months.','{}'::text[])
) as v(name_en, name_es, category, description, tags)
on conflict (family_id, lower(name_en)) do nothing;

-- What the family has now, by group.
select category, count(*) from foods group by category order by category;
