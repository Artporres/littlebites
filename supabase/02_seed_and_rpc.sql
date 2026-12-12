-- ============================================================
-- LittleBites — starter food catalog + bootstrap RPC
-- Run AFTER 01_schema.sql. Safe to re-run.
-- ============================================================

create or replace function public.seed_foods(p_family uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into foods (family_id, name_en, name_es, category, description, tags)
  values
  -- fruits
  (p_family,'Apple','Manzana','fruits','Steamed or grated, a gentle first fruit.','{fiber,vitamin_c}'),
  (p_family,'Pear','Pera','fruits','Soft and naturally sweet when ripe.','{fiber}'),
  (p_family,'Banana','Plátano','fruits','Mashes easily, no cooking needed.','{fiber,potassium}'),
  (p_family,'Avocado','Aguacate','fruits','Creamy texture, rich in healthy fats.','{healthy_fats,fiber}'),
  (p_family,'Peach','Melocotón','fruits','Peel before serving when very ripe.','{vitamin_c}'),
  (p_family,'Plum','Ciruela','fruits','Often helps with digestion.','{fiber}'),
  (p_family,'Melon','Melón','fruits','Very hydrating, serve well ripened.','{vitamin_c}'),
  (p_family,'Watermelon','Sandía','fruits','Remove seeds and rind.','{vitamin_c}'),
  (p_family,'Orange','Naranja','fruits','Citrus; offer in small segments without membrane.','{vitamin_c}'),
  (p_family,'Mandarin','Mandarina','fruits','Easy to peel, remove seeds.','{vitamin_c}'),
  (p_family,'Strawberry','Fresa','fruits','Cut lengthwise for small mouths.','{vitamin_c}'),
  (p_family,'Blueberry','Arándano','fruits','Halve or squash before serving.','{vitamin_c,fiber}'),
  (p_family,'Grape','Uva','fruits','Always quarter lengthwise.','{choking_risk}'),
  (p_family,'Mango','Mango','fruits','Very soft when ripe.','{vitamin_a,vitamin_c}'),
  (p_family,'Kiwi','Kiwi','fruits','Slightly acidic, peel first.','{vitamin_c}'),
  (p_family,'Apricot','Albaricoque','fruits','Peel and remove the stone.','{vitamin_a}'),
  -- vegetables
  (p_family,'Carrot','Zanahoria','vegetables','Cook until very soft.','{vitamin_a,fiber}'),
  (p_family,'Potato','Patata','vegetables','Neutral base for purees.','{}'),
  (p_family,'Sweet potato','Boniato','vegetables','Naturally sweet, soft when roasted.','{vitamin_a,fiber}'),
  (p_family,'Zucchini','Calabacín','vegetables','Mild and easy to digest.','{fiber}'),
  (p_family,'Pumpkin','Calabaza','vegetables','Sweet, blends smoothly.','{vitamin_a}'),
  (p_family,'Green bean','Judía verde','vegetables','Cook until tender, chop small.','{fiber}'),
  (p_family,'Broccoli','Brócoli','vegetables','Steam the florets until soft.','{vitamin_c,fiber}'),
  (p_family,'Cauliflower','Coliflor','vegetables','Mild once steamed.','{vitamin_c}'),
  (p_family,'Spinach','Espinaca','vegetables','Offer in moderation, cooked.','{iron,vitamin_a}'),
  (p_family,'Leek','Puerro','vegetables','Use the white part for broths.','{fiber}'),
  (p_family,'Onion','Cebolla','vegetables','Cook well to soften the flavour.','{}'),
  (p_family,'Tomato','Tomate','vegetables','Peel and deseed.','{vitamin_c}'),
  (p_family,'Pea','Guisante','vegetables','Squash each pea before serving.','{protein,fiber}'),
  (p_family,'Beetroot','Remolacha','vegetables','Can colour the nappy, that is normal.','{fiber}'),
  (p_family,'Cucumber','Pepino','vegetables','Peel and serve in soft sticks.','{}'),
  (p_family,'Red pepper','Pimiento rojo','vegetables','Roast and peel for softness.','{vitamin_c}'),
  -- grains
  (p_family,'Rice','Arroz','grains','Cook soft, a classic first grain.','{}'),
  (p_family,'Oats','Avena','grains','Great for porridge.','{fiber,iron}'),
  (p_family,'Wheat pasta','Pasta de trigo','grains','Contains gluten.','{gluten}'),
  (p_family,'Bread','Pan','grains','Contains gluten; offer in soft strips.','{gluten}'),
  (p_family,'Corn','Maíz','grains','Serve as polenta or well squashed.','{fiber}'),
  (p_family,'Quinoa','Quinoa','grains','Complete plant protein.','{protein,iron}'),
  (p_family,'Millet','Mijo','grains','Soft and gluten free.','{iron}'),
  (p_family,'Couscous','Cuscús','grains','Contains gluten; fluff with broth.','{gluten}'),
  (p_family,'Buckwheat','Trigo sarraceno','grains','Gluten free despite the name.','{iron}'),
  -- meat
  (p_family,'Chicken','Pollo','meat','Shred finely or blend with broth.','{protein,iron}'),
  (p_family,'Turkey','Pavo','meat','Lean and mild.','{protein,iron}'),
  (p_family,'Beef','Ternera','meat','A strong source of iron.','{protein,iron}'),
  (p_family,'Lamb','Cordero','meat','Stronger flavour, cook until tender.','{protein,iron}'),
  (p_family,'Rabbit','Conejo','meat','Very lean, check for bones.','{protein}'),
  (p_family,'Pork','Cerdo','meat','Choose lean cuts, cook through.','{protein}'),
  -- fish
  (p_family,'Hake','Merluza','fish','Low mercury white fish.','{protein,omega3,common_allergen}'),
  (p_family,'Cod','Bacalao','fish','Use fresh or well desalted.','{protein,common_allergen}'),
  (p_family,'Sole','Lenguado','fish','Delicate, check carefully for bones.','{protein,common_allergen}'),
  (p_family,'Salmon','Salmón','fish','Rich in omega 3.','{protein,omega3,common_allergen}'),
  (p_family,'Sea bream','Dorada','fish','Mild white fish.','{protein,common_allergen}'),
  (p_family,'Sardine','Sardina','fish','High in calcium and omega 3.','{calcium,omega3,common_allergen}'),
  -- eggs
  (p_family,'Egg yolk','Yema de huevo','eggs','Often introduced before the white.','{protein,iron,common_allergen}'),
  (p_family,'Whole egg','Huevo entero','eggs','Always fully cooked.','{protein,common_allergen}'),
  -- legumes
  (p_family,'Lentils','Lentejas','legumes','Blend or squash well.','{protein,iron,fiber}'),
  (p_family,'Chickpeas','Garbanzos','legumes','Peel the skins for younger babies.','{protein,iron,fiber}'),
  (p_family,'White beans','Alubias blancas','legumes','Cook until creamy.','{protein,fiber}'),
  (p_family,'Green lentils','Lentejas verdes','legumes','Pairs well with rice.','{protein,iron}'),
  (p_family,'Soy / tofu','Soja / tofu','legumes','Soft tofu is easy to hold.','{protein,calcium,common_allergen}'),
  (p_family,'Peanut','Cacahuete','legumes','Only as smooth thinned butter, never whole.','{protein,common_allergen,choking_risk}'),
  -- dairy
  (p_family,'Plain yoghurt','Yogur natural','dairy','Unsweetened, whole milk.','{calcium,protein,common_allergen}'),
  (p_family,'Fresh cheese','Queso fresco','dairy','Choose a low salt option.','{calcium,protein,common_allergen}'),
  (p_family,'Cured cheese','Queso curado','dairy','Usually high in salt, small amounts.','{calcium,common_allergen}'),
  (p_family,'Cow milk','Leche de vaca','dairy','As an ingredient before 12 months.','{calcium,protein,common_allergen}'),
  (p_family,'Butter','Mantequilla','dairy','A little for cooking.','{healthy_fats,common_allergen}'),
  (p_family,'Kefir','Kéfir','dairy','Plain and unsweetened.','{calcium,protein,common_allergen}'),
  -- other
  (p_family,'Olive oil','Aceite de oliva','other','A drizzle adds energy to purees.','{healthy_fats}'),
  (p_family,'Tahini','Tahini','other','Thin it well before serving.','{healthy_fats,calcium,common_allergen}'),
  (p_family,'Almond butter','Crema de almendra','other','Smooth and thinned only.','{healthy_fats,common_allergen}'),
  (p_family,'Water','Agua','other','Offer in an open cup with meals.','{}'),
  (p_family,'Herbs','Hierbas aromáticas','other','Flavour without salt.','{}'),
  (p_family,'Cinnamon','Canela','other','A pinch for porridge or fruit.','{}'),
  -- nuts and seeds: all of them ground or as a thinned cream
  (p_family,'Almond','Almendra','other','Ground or as thinned cream, never whole.','{healthy_fats,common_allergen,choking_risk}'),
  (p_family,'Walnut','Nuez','other','Ground into porridge, never whole.','{healthy_fats,omega3,common_allergen,choking_risk}'),
  (p_family,'Sunflower seeds','Pipas de girasol','other','Ground, never whole.','{healthy_fats,choking_risk}'),
  (p_family,'Chia seeds','Semillas de chía','other','Soak them until they swell.','{fiber,omega3}'),
  (p_family,'Flax seeds','Semillas de lino','other','Ground, so the seed is of any use.','{fiber,omega3}'),
  (p_family,'Honey','Miel','other','Not before 12 months.','{}')
  on conflict (family_id, lower(name_en)) do nothing;
end $$;

grant execute on function public.seed_foods(uuid) to authenticated;

-- ------------------------------------------------------------
-- family_is_full / ensure_profile: called by the app right after
-- sign in. Creates the profile, and on the first ever run creates
-- the family, the baby profile and the starter food catalog.
-- Both parents land in the same family (single family app).
--
-- The family takes exactly two accounts. From the third sign-up on
-- the call is refused with `family_closed`, so a public address
-- cannot be used by a stranger to walk into the family.
-- ------------------------------------------------------------

create or replace function public.family_is_full()
returns boolean
language sql
stable
security definer
set search_path = public
as $$ select count(*) >= 2 from profiles $$;

grant execute on function public.family_is_full() to authenticated;
create or replace function public.ensure_profile(
  p_display_name text default null,
  p_locale text default 'es'
)
returns profiles
language plpgsql
security definer
set search_path = public
as $$
declare
  v_profile profiles;
  v_family uuid;
  v_uid uuid := auth.uid();
  v_email text;
begin
  if v_uid is null then
    raise exception 'not authenticated';
  end if;

  select * into v_profile from profiles where id = v_uid;
  if found then
    if p_display_name is not null and p_display_name <> '' and v_profile.display_name = '' then
      update profiles set display_name = p_display_name
        where id = v_uid returning * into v_profile;
    end if;
    return v_profile;
  end if;

  -- a new account: only the first two may ever join
  if public.family_is_full() then
    raise exception 'family_closed';
  end if;

  select email into v_email from auth.users where id = v_uid;

  -- join the existing family, or create the first one
  select id into v_family from families order by created_at asc limit 1;
  if v_family is null then
    insert into families (name) values ('LittleBites') returning id into v_family;
    insert into babies (family_id, name) values (v_family, 'Baby');
    perform seed_foods(v_family);
  end if;

  insert into profiles (id, family_id, display_name, email, locale)
  values (v_uid, v_family,
          coalesce(nullif(p_display_name,''), split_part(coalesce(v_email,'parent'),'@',1)),
          v_email, coalesce(p_locale,'es'))
  returning * into v_profile;

  return v_profile;
end $$;

grant execute on function public.ensure_profile(text, text) to authenticated;

-- ------------------------------------------------------------
-- Storage bucket for meal / food / reaction photos
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media read" on storage.objects;
create policy "media read" on storage.objects for select
  using (bucket_id = 'media');

drop policy if exists "media insert" on storage.objects;
create policy "media insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media');

drop policy if exists "media update" on storage.objects;
create policy "media update" on storage.objects for update to authenticated
  using (bucket_id = 'media') with check (bucket_id = 'media');

drop policy if exists "media delete" on storage.objects;
create policy "media delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media');
