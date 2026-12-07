-- ============================================================
-- LittleBites — complete setup in one paste.
-- Supabase dashboard -> SQL Editor -> New query -> paste -> Run.
-- Safe to run more than once.
-- ============================================================

-- ============================================================
-- LittleBites — schema
-- Run this in the Supabase SQL editor (Project -> SQL -> New query).
-- Safe to re-run.
-- ============================================================

create extension if not exists pgcrypto;

-- ---------- enums ----------
do $$ begin
  create type food_category as enum
    ('fruits','vegetables','grains','meat','fish','eggs','legumes','dairy','other');
exception when duplicate_object then null; end $$;

do $$ begin
  create type food_status as enum
    ('not_introduced','introduced','well_tolerated','needs_review');
exception when duplicate_object then null; end $$;

do $$ begin
  create type meal_type as enum ('breakfast','lunch','snack','dinner');
exception when duplicate_object then null; end $$;

do $$ begin
  create type meal_status as enum ('planned','completed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type item_kind as enum ('planned','actual');
exception when duplicate_object then null; end $$;

-- ---------- core ----------
create table if not exists families (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Family',
  created_at timestamptz not null default now()
);

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  family_id uuid references families(id) on delete cascade,
  display_name text not null default '',
  email text,
  locale text not null default 'es',
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists babies (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references families(id) on delete cascade,
  name text not null default 'Baby',
  birth_date date,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists foods (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references families(id) on delete cascade,
  name_en text not null,
  name_es text not null,
  category food_category not null default 'other',
  description text,
  tags text[] not null default '{}',
  image_url text,
  status food_status not null default 'not_introduced',
  first_introduced_at date,
  last_consumed_at date,
  is_custom boolean not null default false,
  created_by uuid references profiles(id) on delete set null,
  introduced_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create unique index if not exists foods_family_name_unique
  on foods (family_id, lower(name_en));
create index if not exists foods_family_idx on foods (family_id, category);

create table if not exists recipes (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references families(id) on delete cascade,
  name text not null,
  description text,
  instructions text,
  prep_minutes int,
  category text not null default 'other',
  notes text,
  photo_url text,
  is_favorite boolean not null default false,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists recipes_family_idx on recipes (family_id);

create table if not exists recipe_ingredients (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid not null references recipes(id) on delete cascade,
  food_id uuid not null references foods(id) on delete cascade,
  quantity text,
  position int not null default 0,
  unique (recipe_id, food_id)
);

create table if not exists meals (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references families(id) on delete cascade,
  baby_id uuid references babies(id) on delete cascade,
  date date not null,
  meal_type meal_type not null,
  name text not null default '',
  status meal_status not null default 'planned',
  recipe_id uuid references recipes(id) on delete set null,
  notes text,
  photo_url text,
  observations text,
  completed_at timestamptz,
  created_by uuid references profiles(id) on delete set null,
  completed_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists meals_family_date_idx on meals (family_id, date);

create table if not exists meal_items (
  id uuid primary key default gen_random_uuid(),
  meal_id uuid not null references meals(id) on delete cascade,
  food_id uuid not null references foods(id) on delete cascade,
  kind item_kind not null default 'planned',
  quantity text,
  unique (meal_id, food_id, kind)
);
create index if not exists meal_items_meal_idx on meal_items (meal_id);

create table if not exists consumptions (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references families(id) on delete cascade,
  food_id uuid not null references foods(id) on delete cascade,
  baby_id uuid references babies(id) on delete cascade,
  meal_id uuid references meals(id) on delete cascade,
  date date not null default current_date,
  preparation text,
  texture text,
  notes text,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists consumptions_food_idx on consumptions (food_id, date desc);
create unique index if not exists consumptions_meal_food_unique
  on consumptions (meal_id, food_id) where meal_id is not null;

create table if not exists reactions (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references families(id) on delete cascade,
  food_id uuid not null references foods(id) on delete cascade,
  baby_id uuid references babies(id) on delete cascade,
  occurred_at timestamptz not null default now(),
  symptoms text[] not null default '{}',
  severity text,
  notes text,
  photo_url text,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists reactions_food_idx on reactions (food_id, occurred_at desc);

create table if not exists shopping_items (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references families(id) on delete cascade,
  label text not null,
  food_id uuid references foods(id) on delete set null,
  quantity text,
  checked boolean not null default false,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists shopping_family_idx on shopping_items (family_id, checked);

-- ---------- helper ----------
create or replace function public.my_family_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$ select family_id from profiles where id = auth.uid() $$;

grant execute on function public.my_family_id() to authenticated;

-- ---------- row level security ----------
alter table families        enable row level security;
alter table profiles        enable row level security;
alter table babies          enable row level security;
alter table foods           enable row level security;
alter table recipes         enable row level security;
alter table recipe_ingredients enable row level security;
alter table meals           enable row level security;
alter table meal_items      enable row level security;
alter table consumptions    enable row level security;
alter table reactions       enable row level security;
alter table shopping_items  enable row level security;

-- families: members can read / update their own family
drop policy if exists families_select on families;
create policy families_select on families for select to authenticated
  using (id = public.my_family_id());
drop policy if exists families_update on families;
create policy families_update on families for update to authenticated
  using (id = public.my_family_id()) with check (id = public.my_family_id());

-- profiles: see family members, edit yourself
drop policy if exists profiles_select on profiles;
create policy profiles_select on profiles for select to authenticated
  using (id = auth.uid() or family_id = public.my_family_id());
drop policy if exists profiles_update on profiles;
create policy profiles_update on profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

-- generic family-scoped policies
do $$
declare t text;
begin
  foreach t in array array['babies','foods','recipes','meals','consumptions','reactions','shopping_items']
  loop
    execute format('drop policy if exists %I_all on %I', t, t);
    execute format(
      'create policy %I_all on %I for all to authenticated
         using (family_id = public.my_family_id())
         with check (family_id = public.my_family_id())', t, t);
  end loop;
end $$;

-- child tables are scoped through their parent
drop policy if exists recipe_ingredients_all on recipe_ingredients;
create policy recipe_ingredients_all on recipe_ingredients for all to authenticated
  using (exists (select 1 from recipes r where r.id = recipe_id and r.family_id = public.my_family_id()))
  with check (exists (select 1 from recipes r where r.id = recipe_id and r.family_id = public.my_family_id()));

drop policy if exists meal_items_all on meal_items;
create policy meal_items_all on meal_items for all to authenticated
  using (exists (select 1 from meals m where m.id = meal_id and m.family_id = public.my_family_id()))
  with check (exists (select 1 from meals m where m.id = meal_id and m.family_id = public.my_family_id()));

-- ---------- API privileges ----------
-- PostgREST talks to the database as `authenticated`; row level security above
-- still decides which rows that role may touch. `anon` gets nothing.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
alter default privileges in schema public
  grant select, insert, update, delete on tables to authenticated;

-- ---------- realtime ----------
do $$
declare t text;
begin
  foreach t in array array['foods','recipes','recipe_ingredients','meals','meal_items',
                           'consumptions','reactions','shopping_items','babies','profiles']
  loop
    begin
      execute format('alter publication supabase_realtime add table %I', t);
    exception when duplicate_object then null;
             when undefined_object then null;
    end;
  end loop;
end $$;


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
  -- other
  (p_family,'Olive oil','Aceite de oliva','other','A drizzle adds energy to purees.','{healthy_fats}'),
  (p_family,'Tahini','Tahini','other','Thin it well before serving.','{healthy_fats,calcium,common_allergen}'),
  (p_family,'Almond butter','Crema de almendra','other','Smooth and thinned only.','{healthy_fats,common_allergen}'),
  (p_family,'Water','Agua','other','Offer in an open cup with meals.','{}'),
  (p_family,'Herbs','Hierbas aromáticas','other','Flavour without salt.','{}'),
  (p_family,'Cinnamon','Canela','other','A pinch for porridge or fruit.','{}')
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
