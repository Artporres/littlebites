# Prompt para generar las imágenes

Para pedírselas a una IA de imagen. El bloque de estilo va **entero en cada
petición**: es lo que mantiene las 88 coherentes entre sí. Lo único que cambia
de una a otra es la línea `SUBJECT`.

Las líneas de SUBJECT están en inglés a propósito: los generadores responden
mejor, y los nombres en inglés ya están en nuestro catálogo.

## Bloque de estilo

```
Realistic food photography for a family's baby complementary-feeding diary app.

SUBJECT: <pega aquí la línea de la tabla>

Framing: square, 1:1. The subject is centred and fills roughly the middle 55%
of the frame's height. Keep the top and bottom 20% empty: the app also crops
this same image to a wide 2.3:1 letterbox, and anything near those edges is
cut off.

Camera: soft natural daylight from the upper left, as if on a kitchen counter
beside a window. Slightly above the subject, about 30 degrees. Shallow but not
extreme depth of field. No harsh shadow, no spotlight, no flash.

Background: flat, uniform, warm off-white, hex #FAF8F3, with one soft diffuse
shadow under the subject. No table edge, no horizon line, no backdrop texture,
no vignette, no gradient.

Palette: natural food colour, a touch desaturated and warm. This sits next to
a muted sage green #526F5B and a soft terracotta #D99A7B, so avoid saturated
primary red and blue and anything that looks plastic.

Mood: calm, warm, domestic, honest. Home kitchen, not a restaurant plate and
not a supermarket catalogue. Appetising but plain.

Do not include: text, letters, numbers, labels, packaging or branding; people,
hands, faces or babies; patterned plates, cutlery, napkins, chopping boards or
props; baby bottles, feeding equipment or anything medical; steam, splashes,
glitter, motion blur; watermark, frame or border.

Output: square 1:1, at least 1024x1024, photographic, sharp on the subject.
```

## 1. Los 72 alimentos

Cada fila: el archivo que hay que guardar, y la línea `SUBJECT`.

### Frutas (16)

| Archivo | SUBJECT |
|---|---|
| `foods/apple.webp` | one whole ripe apple beside one cut half, flesh facing the camera |
| `foods/pear.webp` | one whole ripe pear beside one cut half, flesh facing the camera |
| `foods/banana.webp` | one whole ripe banana beside one cut half, flesh facing the camera |
| `foods/avocado.webp` | one whole ripe avocado beside one cut half, flesh facing the camera |
| `foods/peach.webp` | one whole ripe peach beside one cut half, flesh facing the camera |
| `foods/plum.webp` | one whole ripe plum beside one cut half, flesh facing the camera |
| `foods/melon.webp` | one whole ripe melon beside one cut half, flesh facing the camera |
| `foods/watermelon.webp` | one whole ripe watermelon beside one cut half, flesh facing the camera |
| `foods/orange.webp` | one whole ripe orange beside one cut half, flesh facing the camera |
| `foods/mandarin.webp` | one whole ripe mandarin beside one cut half, flesh facing the camera |
| `foods/strawberry.webp` | one whole ripe strawberry beside one cut half, flesh facing the camera |
| `foods/blueberry.webp` | one whole ripe blueberry beside one cut half, flesh facing the camera |
| `foods/grape.webp` | one whole ripe grape beside one cut half, flesh facing the camera |
| `foods/mango.webp` | one whole ripe mango beside one cut half, flesh facing the camera |
| `foods/kiwi.webp` | one whole ripe kiwi beside one cut half, flesh facing the camera |
| `foods/apricot.webp` | one whole ripe apricot beside one cut half, flesh facing the camera |

### Verduras (16)

| Archivo | SUBJECT |
|---|---|
| `foods/carrot.webp` | one or two fresh carrot, one of them cut open so the inside shows |
| `foods/potato.webp` | one or two fresh potato, one of them cut open so the inside shows |
| `foods/sweet-potato.webp` | one or two fresh sweet potato, one of them cut open so the inside shows |
| `foods/zucchini.webp` | one or two fresh zucchini, one of them cut open so the inside shows |
| `foods/pumpkin.webp` | one or two fresh pumpkin, one of them cut open so the inside shows |
| `foods/green-bean.webp` | one or two fresh green bean, one of them cut open so the inside shows |
| `foods/broccoli.webp` | one or two fresh broccoli, one of them cut open so the inside shows |
| `foods/cauliflower.webp` | one or two fresh cauliflower, one of them cut open so the inside shows |
| `foods/spinach.webp` | one or two fresh spinach, one of them cut open so the inside shows |
| `foods/leek.webp` | one or two fresh leek, one of them cut open so the inside shows |
| `foods/onion.webp` | one or two fresh onion, one of them cut open so the inside shows |
| `foods/tomato.webp` | one or two fresh tomato, one of them cut open so the inside shows |
| `foods/pea.webp` | one or two fresh pea, one of them cut open so the inside shows |
| `foods/beetroot.webp` | one or two fresh beetroot, one of them cut open so the inside shows |
| `foods/cucumber.webp` | one or two fresh cucumber, one of them cut open so the inside shows |
| `foods/red-pepper.webp` | one or two fresh red pepper, one of them cut open so the inside shows |

### Cereales (9)

| Archivo | SUBJECT |
|---|---|
| `foods/rice.webp` | a small plain white ceramic bowl of rice, cooked and ready to eat, with a little of the raw grain scattered beside the bowl |
| `foods/oats.webp` | a small plain white ceramic bowl of oats, cooked and ready to eat, with a little of the raw grain scattered beside the bowl |
| `foods/wheat-pasta.webp` | a small plain white ceramic bowl of wheat pasta, cooked and ready to eat, with a little of the raw grain scattered beside the bowl |
| `foods/bread.webp` | three soft slices of white sandwich bread, one leaning against the others |
| `foods/corn.webp` | a small plain white ceramic bowl of corn, cooked and ready to eat, with a little of the raw grain scattered beside the bowl |
| `foods/quinoa.webp` | a small plain white ceramic bowl of quinoa, cooked and ready to eat, with a little of the raw grain scattered beside the bowl |
| `foods/millet.webp` | a small plain white ceramic bowl of millet, cooked and ready to eat, with a little of the raw grain scattered beside the bowl |
| `foods/couscous.webp` | a small plain white ceramic bowl of couscous, cooked and ready to eat, with a little of the raw grain scattered beside the bowl |
| `foods/buckwheat.webp` | a small plain white ceramic bowl of buckwheat, cooked and ready to eat, with a little of the raw grain scattered beside the bowl |

### Carne (6)

| Archivo | SUBJECT |
|---|---|
| `foods/chicken.webp` | a single raw, trimmed, lean portion of chicken on the surface, no bone, no blood, no packaging |
| `foods/turkey.webp` | a single raw, trimmed, lean portion of turkey on the surface, no bone, no blood, no packaging |
| `foods/beef.webp` | a single raw, trimmed, lean portion of beef on the surface, no bone, no blood, no packaging |
| `foods/lamb.webp` | a single raw, trimmed, lean portion of lamb on the surface, no bone, no blood, no packaging |
| `foods/rabbit.webp` | a single raw, trimmed, lean portion of rabbit on the surface, no bone, no blood, no packaging |
| `foods/pork.webp` | a single raw, trimmed, lean portion of pork on the surface, no bone, no blood, no packaging |

### Pescado (6)

| Archivo | SUBJECT |
|---|---|
| `foods/hake.webp` | a single fresh skinless hake fillet on the surface, no head, no scales, no ice |
| `foods/cod.webp` | a single fresh skinless cod fillet on the surface, no head, no scales, no ice |
| `foods/sole.webp` | a single fresh skinless sole fillet on the surface, no head, no scales, no ice |
| `foods/salmon.webp` | a single fresh skinless salmon fillet on the surface, no head, no scales, no ice |
| `foods/sea-bream.webp` | a single fresh skinless sea bream fillet on the surface, no head, no scales, no ice |
| `foods/sardine.webp` | a single fresh skinless sardine fillet on the surface, no head, no scales, no ice |

### Huevos (2)

| Archivo | SUBJECT |
|---|---|
| `foods/egg-yolk.webp` | a single raw egg yolk in a small white dish beside an empty half eggshell |
| `foods/whole-egg.webp` | two whole brown hen eggs, one of them hard boiled and halved to show the yolk |

### Legumbres (6)

| Archivo | SUBJECT |
|---|---|
| `foods/lentils.webp` | a small plain white ceramic bowl of cooked lentils, with a few dry ones scattered beside the bowl |
| `foods/chickpeas.webp` | a small plain white ceramic bowl of cooked chickpeas, with a few dry ones scattered beside the bowl |
| `foods/white-beans.webp` | a small plain white ceramic bowl of cooked white beans, with a few dry ones scattered beside the bowl |
| `foods/green-lentils.webp` | a small plain white ceramic bowl of cooked green lentils, with a few dry ones scattered beside the bowl |
| `foods/soy-tofu.webp` | a block of firm white tofu, one corner cut into a cube, beside a few soy beans |
| `foods/peanut.webp` | a small plain white ceramic bowl of smooth peanut butter beside three shelled peanuts |

### Lácteos (5)

| Archivo | SUBJECT |
|---|---|
| `foods/plain-yoghurt.webp` | plain yoghurt, a simple portion in or beside a plain white ceramic dish |
| `foods/fresh-cheese.webp` | fresh cheese, a simple portion in or beside a plain white ceramic dish |
| `foods/cured-cheese.webp` | cured cheese, a simple portion in or beside a plain white ceramic dish |
| `foods/cow-milk.webp` | a small clear glass of whole milk, no froth |
| `foods/butter.webp` | a cut block of butter on a small white dish, one pat beside it |

### Otros (6)

| Archivo | SUBJECT |
|---|---|
| `foods/olive-oil.webp` | a small clear glass bowl of golden olive oil beside two green olives |
| `foods/tahini.webp` | a small plain white ceramic bowl of pale sesame paste, beside a few sesame seeds |
| `foods/almond-butter.webp` | a small plain white ceramic bowl of smooth almond butter beside three whole almonds |
| `foods/water.webp` | a small clear open glass of still water, half full, no ice, no bubbles, no straw |
| `foods/herbs.webp` | a small loose bunch of fresh green kitchen herbs: parsley, basil and thyme |
| `foods/cinnamon.webp` | two cinnamon sticks beside a small pile of ground cinnamon |

## 2. Los 4 tipos de comida

**Aquí cambia el encargo.** Estas se enseñan a 18–20 px, al lado del nombre de
la comida. Una foto realista a ese tamaño es una mancha. Pídelas con el mismo
bloque de estilo pero **cambiando la línea de Framing** por esta:

```
Framing: square, 1:1. A single simple object, large and centred, filling
about 70% of the frame, read clearly at very small size. Simple silhouette,
no small details, strong separation from the background.
```

| Archivo | SUBJECT |
|---|---|
| `meals/breakfast.webp` | a small bowl of porridge with a few blueberries on top, seen from slightly above |
| `meals/lunch.webp` | a shallow bowl of orange vegetable puree, seen from slightly above |
| `meals/snack.webp` | half a pear and a few soft fruit pieces |
| `meals/dinner.webp` | a small bowl of soft cooked vegetables and rice, seen from slightly above |

Si al verlas a tamaño real no se distinguen, no insistas con fotos: para esos
cuatro huecos funciona mejor un icono, y ahí los emoji de ahora ya cumplen.

## 3. Las 3 categorías de receta

Estas sí van grandes, de portada de receta sin foto: 112 px de alto en la
rejilla y 192 px en la ficha, a todo el ancho. **Pídelas apaisadas**,
cambiando el Framing por:

```
Framing: landscape 16:9. The subject centred, filling about 60% of the
width, with calm empty background around it.
```

| Archivo | SUBJECT |
|---|---|
| `recipes/puree.webp` | a shallow bowl of smooth vegetable puree, softly swirled |
| `recipes/finger-food.webp` | soft cooked vegetable sticks and fruit pieces laid in a loose row |
| `recipes/other.webp` | a plain empty white ceramic bowl beside a wooden spoon |

## 4. Las 9 categorías de alimento

El respaldo de un alimento sin foto propia, en el hueco cuadrado de 36–48 px.
Mismo bloque de estilo que los alimentos. Son bodegones pequeños de tres o
cuatro piezas del grupo:

| Archivo | SUBJECT |
|---|---|
| `cats/fruits.webp` | three pieces of mixed fresh fruit: an apple, a pear and a banana |
| `cats/vegetables.webp` | three mixed fresh vegetables: a carrot, a courgette and a broccoli floret |
| `cats/grains.webp` | a small white bowl of cooked rice beside a few oat flakes and a slice of bread |
| `cats/meat.webp` | two small lean raw portions of poultry and beef, no bone |
| `cats/fish.webp` | two fresh skinless white fish fillets |
| `cats/eggs.webp` | three whole brown hen eggs, one halved hard boiled |
| `cats/legumes.webp` | three small piles of dry lentils, chickpeas and white beans |
| `cats/dairy.webp` | a small bowl of plain yoghurt, a piece of fresh cheese and a small glass of milk |
| `cats/other.webp` | a small glass of water, a drizzle of olive oil in a dish and a sprig of fresh herbs |


---

## Formato y dónde van

| | Alimentos y categorías | Categorías de receta |
|---|---|---|
| Proporción | cuadrada 1:1 | apaisada 16:9 |
| Generar a | 1024 × 1024 | 1280 × 720 |
| Guardar a | 800 × 800 | 1000 × 563 |
| Formato | WebP, calidad 80 | WebP, calidad 80 |
| Peso objetivo | ≤ 40 KB | ≤ 50 KB |

Por qué 800 px de ancho: la cabecera de la ficha de alimento ocupa todo el
ancho de la pantalla, 375 px, que en una pantalla retina son 750 px reales.
Por debajo de eso se vería borrosa.

Convertir y redimensionar, si las recibes en PNG:

```bash
cd src/assets/foods
for f in *.png; do
  sips -Z 800 "$f" --out "${f%.png}-tmp.png" >/dev/null
  cwebp -q 80 "${f%.png}-tmp.png" -o "${f%.png}.webp" >/dev/null
  rm "${f%.png}-tmp.png" "$f"
done
```

(`cwebp` se instala con `brew install webp`.)

Dónde se guardan, dentro del repo:

```
src/assets/
  foods/apple.webp        … 72, el nombre en inglés del catálogo
  meals/breakfast.webp    … 4
  recipes/puree.webp      … 3
  cats/fruits.webp        … 9
```

**No hay ninguna lista que tocar.** `src/lib/images.ts` lee esas cuatro
carpetas al compilar, así que soltar el archivo es todo lo que hay que hacer.
Lo que falte se queda con el emoji de ahora, sin huecos ni errores. El orden
en el que busca cada alimento es: foto que hayáis subido vosotros, imagen
propia del alimento, imagen de su categoría, emoji.

Van en `src/assets/` y no en `public/` para que Vite las procese: así solo se
referencian las que existen de verdad (nada de 404 por las que falten), y cada
una lleva su hash en el nombre, que es lo que permite cachearlas para siempre.

Van en el repo y no en Supabase Storage porque son fijas, iguales para
cualquiera que instale la app, y así viajan con el despliegue sin gastar
almacenamiento ni ancho de banda del proyecto. Las fotos que hagáis vosotros
de una comida o una receta siguen yendo a Storage, como hasta ahora.

Un detalle del service worker: `.webp` no está en `globPatterns`, así que estas
88 imágenes **no** entran en la precarga de la app instalada. Es lo que
queremos: la precarga de hoy son 748 KB y 88 imágenes la triplicarían. Se
descargan la primera vez que se ven y se quedan en la caché del navegador.

## Las siete raras

Siete de la lista no son «una foto de un alimento» en el mismo sentido que una
manzana, y por eso llevan una línea `SUBJECT` escrita a mano arriba:

agua, canela, hierbas aromáticas, aceite de oliva, tahini, crema de almendra y
soja / tofu (que además son dos cosas en una ficha).

Si alguna no acaba de salir, no pasa nada por dejarla sin foto: la app enseña
el color y el emoji de su categoría, que es justo para esto.
