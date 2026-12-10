# Las imágenes que vienen con la app

Suelta aquí los archivos `.webp` y aparecen solos: `src/lib/images.ts` lee la
carpeta al compilar, así que no hay ninguna lista que mantener. Lo que no esté
se queda con el emoji de ahora, sin errores ni huecos.

| Carpeta | Nombre del archivo | Ejemplo |
|---|---|---|
| `foods/` | el nombre en inglés del catálogo, en minúsculas y con guiones | `olive-oil.webp`, `soy-tofu.webp` |
| `cats/` | la categoría | `fruits.webp` … `other.webp` |
| `meals/` | el tipo de comida | `breakfast.webp`, `lunch.webp`, `snack.webp`, `dinner.webp` |
| `recipes/` | la categoría de receta | `puree.webp`, `finger-food.webp`, `other.webp` |

La lista completa y los prompts están en `docs/imagenes.md` y
`docs/prompt-imagenes.md`.

Una foto que suba la familia (en `foods.image_url` o `recipes.photo_url`) va a
Supabase Storage y siempre manda sobre la imagen de aquí.
