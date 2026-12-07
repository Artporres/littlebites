# LittleBites 🥄

A private, mobile-first PWA for Arturo and Ainhoa to share one baby feeding
diary: foods tried, meals planned, recipes saved and everything actually eaten.
Interface in **Spanish and English**, switchable at any time.

- **Home** — today's meals by type, feeding overview, upcoming meals, quick actions
- **Foods** — catalog of 72 starter foods + your own, introduction status, consumptions, reactions
- **Planner** — weekly calendar, plan vs. actual, copy / move meals
- **Recipes** — your own recipe book, straight into the planner or the shopping list
- **History** — chronological timeline of everything the baby really ate
- **Shopping list** — shared, reachable from Home and the Planner

Both parents sign in with their own account, share one family workspace, and
every change shows up on the other device through Supabase realtime.

---

## 1. Create the Supabase project

1. Go to <https://supabase.com>, create a project, and wait for it to finish provisioning.
2. Open **SQL Editor → New query**, paste the whole of
   `supabase/00_all_in_one.sql` and press **Run**. That one file creates the
   tables, row level security and realtime, the 72-food starter catalog, the
   `ensure_profile` bootstrap function and the `media` storage bucket for photos.
   (The same thing split in two, if you prefer: `supabase/01_schema.sql` then
   `supabase/02_seed_and_rpc.sql`. Re-running any of them is safe.)
3. In **Authentication → Providers → Email**, make sure email sign-up is enabled.
4. In **Authentication → URL Configuration**, set **Site URL** to the address the
   app is actually served from — `http://localhost:5178` while developing. This is
   where the confirmation link in the sign-up email sends you; the default
   (`http://localhost:3000`) would land on a dead page. When you deploy, put the
   real address there and add `http://localhost:5178` to **Redirect URLs** so both
   keep working.

The family takes exactly two accounts: the first creates it, the second joins it,
and every later sign-up is refused. See *Closing the family* below.

## 2. Point the app at it

Copy `.env.example` to `.env` and fill in the two values from
**Project Settings → API**:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

Only the **anon public** key goes here. Never the service role key.

## 3. Check the connection

```bash
npm run check
```

It uses the anon key, exactly like the app: it confirms the project answers,
that all eleven tables exist, that row level security really is blocking
anonymous reads, that `ensure_profile()` is installed and that the `media`
bucket is there. Each line tells you what to fix if it fails.

## 4. Run it

```bash
npm install
npm run dev
```

Open the address Vite prints (default <http://localhost:5178>).

The **first account to sign up creates the family**, the baby profile and the
food catalog. The **second account automatically joins that same family** — no
invitations, no codes. So: Arturo signs up, then Ainhoa signs up, and both see
the same diary.

## 5. Build and deploy

```bash
npm run build     # outputs dist/
npm run preview   # serve the production build locally
```

`dist/` is a static site — Netlify, Vercel, Cloudflare Pages or any static host
will do. Add a rewrite of all paths to `/index.html` so the client-side routes
work on refresh.

Once it is served over HTTPS, open it on each phone and use the browser's
**Add to home screen**: it installs as a standalone app and keeps working
offline for everything already cached.

---

## How a few things work

**Planned vs. actual.** A planned meal keeps its original ingredient list
forever. When you tap *Mark as eaten*, the sheet opens pre-filled with the
planned foods; you confirm or adjust them, add a note or a photo, and the app
stores the result as a second, separate list. Nothing is typed twice, and the
history always shows what was really eaten.

**Food status is yours.** Eating a food for the first time moves it from
*Not introduced* to *Introduced* and records the date. It never becomes
*Well tolerated* on its own — that is always an explicit choice by a parent, as
is *Needs review*.

**Reactions are a record, not a diagnosis.** The reaction form stores symptoms,
a descriptive intensity, notes and an optional photo, with a visible warning that
the app does not diagnose allergies or establish any cause. Nothing is inferred
or classified automatically.

**Who did what.** Every meal, consumption and reaction records the parent who
created it, and the meal card shows it.

**Staying in sync.** A realtime channel on the family's tables refreshes the
other parent's screen as soon as something changes, so duplicate records are
unlikely even when you are both in the app.

## Closing the family

`ensure_profile()` puts the first account into a new family and the second into
that same family — which is what lets the second parent join with no invitation
code. From the **third** sign-up on it raises `family_closed`, no profile is
created, and the app shows a "this family is closed" screen with a sign-out
button rather than hanging.

This matters the moment the app lives on a public address: without it, anyone who
found the page and signed up would land inside your family and see every meal,
photo and note. The guard is `family_is_full()`:

```sql
select count(*) >= 2 from profiles
```

To run the app for a different family, use a separate Supabase project. To change
the limit, edit `family_is_full()` in `supabase/02_seed_and_rpc.sql` and re-run
that file — it is written to be re-runnable.

> Row level security is the other half of this: even if someone did get an
> account, every table is scoped to `my_family_id()`, so there is nothing for a
> stranger's session to read.

## Data model

`families` → `profiles` (both parents) and `babies`. Everything else hangs off
`family_id`: `foods`, `recipes` + `recipe_ingredients`, `meals` + `meal_items`
(`kind` is `planned` or `actual`), `consumptions`, `reactions`, `shopping_items`.

Row level security is on for every table: a row is only readable and writable by
members of its own family, resolved through the `my_family_id()` helper. The
architecture already supports several babies per family — the UI just uses the
first one for now.

## Stack

React 18 · TypeScript · Vite 6 · Tailwind CSS 4 · React Router · TanStack Query ·
Supabase (auth, Postgres, storage, realtime) · vite-plugin-pwa
