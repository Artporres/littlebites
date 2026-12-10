/**
 * The pictures that ship with the app, looked up by name.
 *
 * `import.meta.glob` reads the folder at build time, so only files that are
 * actually there are referenced: a picture that has not been drawn yet costs
 * nothing and simply leaves the emoji in place. Dropping a file into the
 * folder is the whole of adding one.
 *
 * Foods are keyed by their English catalogue name, slugified, because that is
 * the one name a food keeps in both languages. A photo the family uploaded
 * themselves lives in `image_url` and always wins over these.
 */
const sets = {
  food: import.meta.glob('../assets/foods/*.webp', { eager: true, import: 'default' }),
  meal: import.meta.glob('../assets/meals/*.webp', { eager: true, import: 'default' }),
  recipe: import.meta.glob('../assets/recipes/*.webp', { eager: true, import: 'default' }),
  category: import.meta.glob('../assets/cats/*.webp', { eager: true, import: 'default' }),
} as Record<string, Record<string, unknown>>

type Kind = keyof typeof sets

const byKind: Record<string, Record<string, string>> = {}
for (const [kind, files] of Object.entries(sets)) {
  const map: Record<string, string> = {}
  for (const [path, url] of Object.entries(files)) {
    const name = path.split('/').pop()?.replace(/\.webp$/, '')
    if (name && typeof url === 'string') map[name] = url
  }
  byKind[kind] = map
}

/** `Olive oil` and `Soy / tofu` become `olive-oil` and `soy-tofu`. */
export function imageSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/\s*\/\s*/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function pictureFor(kind: Kind, key: string | null | undefined) {
  if (!key) return null
  return byKind[kind]?.[imageSlug(key)] ?? null
}
