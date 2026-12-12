# Prompt para las imágenes que faltan

Dos encargos independientes. **Manda cada bloque en un mensaje distinto** y espera a
que termine antes de pedir el siguiente: el modelo pierde el contexto si se le
acumulan listas largas, y entonces empieza a inventar alimentos.

Pídele además que **escriba debajo de cada imagen el nombre del alimento**. Así, si
vuelve a cambiar el orden, se sabe cuál es cada una sin adivinarlo.

---

## Bloque 1 — los 7 alimentos que faltan

> Necesito 7 fotografías de producto para una app de alimentación infantil.
> Genera **una sola imagen por alimento** y **escribe debajo de cada una el nombre
> del alimento** al que corresponde. No añadas ningún alimento que no esté en la
> lista, ni variedades del mismo (nada de "arroz basmati" si pido "arroz").
>
> **Estilo, idéntico en las siete:**
> - Fotografía realista de producto, cenital ligeramente inclinada (unos 45°).
> - Formato cuadrado 1:1, 1024 × 1024 px.
> - Fondo liso color crema **#FAF8F3**, sin textura, sin degradados.
> - Luz natural suave y difusa, sombra propia muy tenue bajo el alimento.
> - El alimento **centrado**, ocupando el 60–70 % del encuadre, con aire alrededor.
>   Importante: la app recorta la misma imagen a una banda apaisada, así que nada
>   relevante debe tocar los bordes.
> - Alimento crudo o en su estado natural de compra, tal cual se reconoce.
> - Sin manos, sin texto, sin logotipos, sin etiquetas de marca, sin utensilios
>   salvo los que indico, sin decoración ni elementos de atrezo.
>
> **Los 7 alimentos:**
> 1. **Tofu** — un bloque de tofu firme entero y, al lado, un par de dados cortados.
> 2. **Queso curado** — una cuña de queso curado y dos o tres lonchas finas delante.
> 3. **Leche de vaca** — un vaso de cristal transparente lleno de leche.
> 4. **Mantequilla** — una pastilla de mantequilla y una porción cortada al lado.
> 5. **Crema de almendra** — un cuenco pequeño de cerámica blanca con crema de
>    almendra (la pasta, no las almendras enteras) y tres o cuatro almendras sueltas
>    al lado del cuenco.
> 6. **Hierbas aromáticas** — un manojo pequeño de hierbas frescas, perejil y
>    albahaca, con las hojas bien visibles.
> 7. **Canela** — dos o tres ramas de canela y un montoncito de canela molida.

---

## Bloque 2 — las 16 imágenes que no son alimentos

Mismo estilo que el bloque 1 (cuadrado 1:1, 1024 px, fondo **#FAF8F3**, luz suave,
sin texto ni manos), con una diferencia: aquí **no** hay que fotografiar un alimento
suelto, sino una escena que represente la idea.

> **4 tipos de comida** (una imagen cada uno, con el nombre debajo):
> desayuno, comida, merienda, cena. Un plato o cuenco infantil visto desde arriba con
> comida propia de ese momento del día, sencilla y reconocible.
>
> **3 portadas de receta:** puré, trozos para coger con la mano, y una tercera
> genérica de plato preparado. Formato **apaisado 16:9**, no cuadrado, porque van de
> cabecera.
>
> **9 categorías de alimento** (una por grupo, con el nombre debajo): frutas,
> verduras, cereales y granos, carne, pescado, huevos, legumbres, lácteos, y otros
> alimentos. Un bodegón pequeño con tres o cuatro piezas representativas del grupo.

---

## Dónde van los archivos

Se sueltan en `src/assets/` y la app los recoge sola, sin tocar código:

| Imagen | Carpeta | Nombre |
| --- | --- | --- |
| Alimento | `src/assets/foods/` | el nombre **en inglés** del catálogo, en minúsculas y con guiones: `cured-cheese.webp` |
| Tipo de comida | `src/assets/meals/` | `breakfast.webp`, `lunch.webp`, `snack.webp`, `dinner.webp` |
| Portada de receta | `src/assets/recipes/` | `puree.webp`, `finger-food.webp`, `other.webp` |
| Categoría | `src/assets/cats/` | `fruits.webp`, `vegetables.webp`, `grains.webp`, `meat.webp`, `fish.webp`, `eggs.webp`, `legumes.webp`, `dairy.webp`, `other.webp` |

Los nombres de archivo de los 7 que faltan son: `soy-tofu`, `cured-cheese`,
`cow-milk`, `butter`, `almond-butter`, `herbs`, `cinnamon`.

Las fotos llegan en JPG y se convierten a WebP de 800 × 800 antes de entrar al
repositorio; ver `docs/prompt-imagenes.md` para el detalle de la conversión y de por
qué viven en `src/assets` y no en `public/`.
