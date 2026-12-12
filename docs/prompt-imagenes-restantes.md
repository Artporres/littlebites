# Prompt para las imágenes que faltan

Los 79 alimentos ya tienen foto. Lo que queda son 16 imágenes que no son alimentos,
y conviene saber **dónde sale cada una y a qué tamaño**, porque de eso depende cuánto
vale la pena currárselas:

| Grupo | Dónde sale | Tamaño real | ¿Merece la pena? |
| --- | --- | --- | --- |
| 7 portadas de receta | Cabecera de cada receta | ~340 × 112 px, apaisada | **Sí.** Es la más visible de las tres. |
| 4 tipos de comida | Junto a «Desayuno», «Comida»… | **~23 px**, diminuta | Dudoso: a ese tamaño casi no se lee. |
| 9 categorías | Solo como recambio | 36 px | Opcional: hoy no se ve nunca. |

Son 20 imágenes, no 16: las portadas son **una por cada categoría de receta**, y el
desplegable de «Añadir receta» tiene siete, no tres. Sin su portada, una receta de
desayuno tira de la imagen de «Otras».

Lo de las categorías merece explicación: esa imagen solo aparece cuando un alimento
**no** tiene foto propia. Como los 79 del catálogo ya la tienen, hoy no se vería
ninguna. Solo saldría en los alimentos que creéis vosotros a mano y dejéis sin foto.

Manda **cada bloque en un mensaje aparte** y pídele que escriba debajo de cada imagen
a qué corresponde.

---

## Bloque A — las 7 portadas de receta (las que más se ven)

Una por cada categoría del desplegable de «Añadir receta».

> Necesito 7 imágenes de cabecera para las recetas de una app de alimentación
> infantil. Escribe debajo de cada una a cuál corresponde.
>
> - Fotografía realista, cenital (desde arriba).
> - Formato **apaisado 16:9**, 1920 × 1080 px.
> - Fondo liso color crema **#FAF8F3**, luz natural suave, sombras tenues.
> - La app recorta la imagen a una banda aún más estrecha: deja el motivo
>   **centrado** y sin nada importante cerca del borde superior ni del inferior.
> - Sin texto, sin manos, sin logotipos, sin bebés ni personas.
> - Comida casera y sencilla, de bebé de seis meses en adelante, en vajilla infantil
>   lisa y blanca.
>
> 1. **Desayuno** — un cuenco de papilla de avena con fruta blanda encima.
> 2. **Comida** — un plato con verdura cocida, un poco de pollo desmenuzado y arroz.
> 3. **Cena** — un cuenco de crema de verduras suave, de color claro.
> 4. **Merienda** — fruta blanda en trozos y un cuenco pequeño de yogur natural.
> 5. **Purés** — un cuenco con puré naranja, liso y cremoso, y una cuchara al lado.
> 6. **Para coger con la mano** — un plato con bastoncitos de verdura cocida y trozos
>    blandos de fruta, del tamaño de un dedo, bien separados.
> 7. **Otras** — un cuenco con una comida casera sencilla que no sea ninguna de las
>    anteriores, tipo pasta pequeña con verdura. Es la que se usa de recambio cuando
>    una receta no tiene portada propia, así que conviene que sea la más neutra.

---

## Bloque B — los 4 tipos de comida (salen muy pequeñas)

> Necesito 4 iconos fotográficos para una app de alimentación infantil. Se ven a
> **24 píxeles**, así que han de leerse a tamaño de sello: un solo objeto grande y
> centrado, silueta clara, color fuerte, y **ningún detalle pequeño**.
> Escribe debajo de cada una a cuál corresponde.
>
> - Fotografía realista, cenital, cuadrada 1:1, 1024 × 1024 px.
> - Fondo liso crema **#FAF8F3**. El objeto ocupa el 80 % del encuadre.
> - Sin texto, sin manos, sin cubiertos salvo que lo indique.
>
> 1. **Desayuno** — un cuenco blanco con papilla clara y media fresa encima.
> 2. **Comida** — un plato hondo blanco con puré naranja.
> 3. **Merienda** — media pieza de fruta, manzana o pera, de cara al objetivo.
> 4. **Cena** — un cuenco blanco con crema de verdura verde.

---

## Bloque C — las 9 categorías (opcional)

> Necesito 9 bodegones pequeños para los grupos de alimentos de una app infantil.
> Escribe debajo de cada uno a qué grupo corresponde.
>
> - Fotografía realista, cenital, cuadrada 1:1, 1024 × 1024 px.
> - Fondo liso crema **#FAF8F3**, luz suave, sin texto ni manos.
> - **Tres o cuatro piezas** del grupo, agrupadas en el centro, nada más.
>
> 1. **Frutas** — manzana, plátano y fresas.
> 2. **Verduras** — zanahoria, brócoli y calabacín.
> 3. **Cereales y granos** — un cuenco de arroz, otro de avena y una rebanada de pan.
> 4. **Carne** — un filete, una pechuga y una chuleta, crudos.
> 5. **Pescado** — dos lomos de pescado blanco y uno de salmón, crudos.
> 6. **Huevos** — dos huevos enteros y uno abierto en su cáscara.
> 7. **Legumbres** — tres montoncitos: lentejas, garbanzos y alubias blancas.
> 8. **Lácteos** — un vaso de leche, un cuenco de yogur y una cuña de queso.
> 9. **Otros alimentos** — una aceitera, unas ramas de canela y un cuenco de crema de
>    frutos secos.

---

## Dónde van los archivos

Se sueltan en `src/assets/` y la app los recoge sola, sin tocar código:

| Imagen | Carpeta | Nombre |
| --- | --- | --- |
| Portada de receta | `src/assets/recipes/` | `breakfast.webp`, `lunch.webp`, `dinner.webp`, `snack.webp`, `puree.webp`, `finger-food.webp`, `other.webp` |
| Tipo de comida | `src/assets/meals/` | `breakfast.webp`, `lunch.webp`, `snack.webp`, `dinner.webp` |
| Categoría | `src/assets/cats/` | `fruits.webp`, `vegetables.webp`, `grains.webp`, `meat.webp`, `fish.webp`, `eggs.webp`, `legumes.webp`, `dairy.webp`, `other.webp` |
| Alimento | `src/assets/foods/` | el nombre **en inglés** del catálogo, en minúsculas y con guiones |

Las fotos llegan en JPG y se convierten a WebP antes de entrar al repositorio: 800 ×
800 las cuadradas, 1600 × 900 las portadas. Ver `docs/prompt-imagenes.md` para el
detalle de la conversión y de por qué viven en `src/assets` y no en `public/`.
