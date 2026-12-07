#!/usr/bin/env node
/**
 * Checks that .env points at a Supabase project where the LittleBites SQL has run.
 *   npm run check
 * Uses only the anon public key, exactly like the app does.
 */
import { readFileSync, existsSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'

const ok = (m) => console.log('  \x1b[32m✓\x1b[0m ' + m)
const bad = (m) => console.log('  \x1b[31m✗\x1b[0m ' + m)
const warn = (m) => console.log('  \x1b[33m!\x1b[0m ' + m)

function readEnv() {
  const env = {}
  for (const file of ['.env', '.env.local']) {
    if (!existsSync(file)) continue
    for (const line of readFileSync(file, 'utf8').split('\n')) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
      if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '').trim()
    }
  }
  return env
}

const env = readEnv()
const url = env.VITE_SUPABASE_URL ?? process.env.VITE_SUPABASE_URL
const key = env.VITE_SUPABASE_ANON_KEY ?? process.env.VITE_SUPABASE_ANON_KEY

console.log('\nLittleBites · Supabase check\n')

if (!url || !key) {
  bad('No credentials found. Copy .env.example to .env and fill both values.')
  process.exit(1)
}
if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url)) {
  warn(`VITE_SUPABASE_URL looks unusual: ${url}`)
} else {
  ok(`Project URL ${url}`)
}
if (key.includes('service_role')) {
  bad('That looks like the service role key. Use the anon public key only.')
  process.exit(1)
}

const supabase = createClient(url, key)
let failures = 0

// 1. the project answers and accepts the key
// (/rest/v1/ root is deliberately not used: it only accepts secret keys)
try {
  const res = await fetch(url.replace(/\/$/, '') + '/auth/v1/health', { headers: { apikey: key } })
  if (res.ok) ok('Project reachable and the key is accepted')
  else if (res.status === 401) { bad('The key was rejected. Use the publishable (or legacy anon) key.'); failures++ }
  else { bad(`Project answered ${res.status}. Check the URL and the key.`); failures++ }
} catch (e) {
  bad('Could not reach the project: ' + e.message)
  process.exit(1)
}

// 2. the tables exist (RLS returns no rows to an anonymous caller — that is expected)
const tables = ['families', 'profiles', 'babies', 'foods', 'recipes', 'recipe_ingredients',
  'meals', 'meal_items', 'consumptions', 'reactions', 'shopping_items']
const missing = []
for (const t of tables) {
  const { error } = await supabase.from(t).select('*').limit(1)
  if (error && (error.code === '42P01' || /does not exist|schema cache/i.test(error.message))) missing.push(t)
}
if (missing.length) {
  bad(`Tables missing: ${missing.join(', ')} — run supabase/00_all_in_one.sql in the SQL editor.`)
  failures++
} else {
  ok(`All ${tables.length} tables are there`)
}

// 3. row level security is actually on (anon must not read rows)
const { data: leak } = await supabase.from('foods').select('id').limit(1)
if (leak && leak.length) { bad('foods is readable without signing in — row level security is off.'); failures++ }
else ok('Row level security is blocking anonymous reads')

// 4. the bootstrap function exists
const { error: rpcErr } = await supabase.rpc('ensure_profile', { p_display_name: '', p_locale: 'es' })
if (rpcErr && /PGRST202|could not find the function/i.test(rpcErr.message + rpcErr.code)) {
  bad('ensure_profile() is missing — run supabase/02_seed_and_rpc.sql.')
  failures++
} else {
  ok('ensure_profile() is installed')
}

// 5. the family lock
const { error: lockErr } = await supabase.rpc('family_is_full')
if (lockErr && /PGRST202|could not find the function/i.test(lockErr.message + lockErr.code)) {
  bad('family_is_full() is missing — the family is open to any new sign-up.')
  failures++
} else {
  ok('family_is_full() is installed (only two accounts can ever join)')
}

// 6. the photo bucket
try {
  const res = await fetch(url.replace(/\/$/, '') + '/storage/v1/object/public/media/__probe__',
    { headers: { apikey: key, Authorization: `Bearer ${key}` } })
  const body = await res.text()
  if (/bucket not found/i.test(body)) { bad('Storage bucket "media" is missing — rerun the SQL.'); failures++ }
  else ok('Storage bucket "media" exists')
} catch { warn('Could not check the storage bucket') }

console.log(
  failures === 0
    ? '\n\x1b[32mReady.\x1b[0m Run `npm run dev`. On a fresh project, the first account to sign up\ncreates the family, the baby profile and the food catalog.\n'
    : `\n\x1b[31m${failures} problem(s) above.\x1b[0m\n`,
)
process.exit(failures ? 1 : 0)
