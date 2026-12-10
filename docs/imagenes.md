# Imágenes que necesita LittleBites

Lista para ir tachando. Los nombres de archivo son una propuesta: lo que cuenta
es que haya una imagen por cada línea. Las líneas de prompt para cada una
están en prompt-imagenes.md.

Los archivos van en `src/assets/`, y basta con soltarlos ahí: la app los coge
sola. Ver `src/assets/README.md`.

## 1. Alimentos (72)

Una por alimento del catálogo. Van en `foods.image_url`, que ya existe y hoy
está vacío en los 72. Cuando falta, la app enseña el emoji de la categoría.

### Frutas (16)

- [ ] Manzana — `foods/apple.webp`
- [ ] Pera — `foods/pear.webp`
- [ ] Plátano — `foods/banana.webp`
- [ ] Aguacate — `foods/avocado.webp`
- [ ] Melocotón — `foods/peach.webp`
- [ ] Ciruela — `foods/plum.webp`
- [ ] Melón — `foods/melon.webp`
- [ ] Sandía — `foods/watermelon.webp`
- [ ] Naranja — `foods/orange.webp`
- [ ] Mandarina — `foods/mandarin.webp`
- [ ] Fresa — `foods/strawberry.webp`
- [ ] Arándano — `foods/blueberry.webp`
- [ ] Uva — `foods/grape.webp`
- [ ] Mango — `foods/mango.webp`
- [ ] Kiwi — `foods/kiwi.webp`
- [ ] Albaricoque — `foods/apricot.webp`

### Verduras (16)

- [ ] Zanahoria — `foods/carrot.webp`
- [ ] Patata — `foods/potato.webp`
- [ ] Boniato — `foods/sweet-potato.webp`
- [ ] Calabacín — `foods/zucchini.webp`
- [ ] Calabaza — `foods/pumpkin.webp`
- [ ] Judía verde — `foods/green-bean.webp`
- [ ] Brócoli — `foods/broccoli.webp`
- [ ] Coliflor — `foods/cauliflower.webp`
- [ ] Espinaca — `foods/spinach.webp`
- [ ] Puerro — `foods/leek.webp`
- [ ] Cebolla — `foods/onion.webp`
- [ ] Tomate — `foods/tomato.webp`
- [ ] Guisante — `foods/pea.webp`
- [ ] Remolacha — `foods/beetroot.webp`
- [ ] Pepino — `foods/cucumber.webp`
- [ ] Pimiento rojo — `foods/red-pepper.webp`

### Cereales (9)

- [ ] Arroz — `foods/rice.webp`
- [ ] Avena — `foods/oats.webp`
- [ ] Pasta de trigo — `foods/wheat-pasta.webp`
- [ ] Pan — `foods/bread.webp`
- [ ] Maíz — `foods/corn.webp`
- [ ] Quinoa — `foods/quinoa.webp`
- [ ] Mijo — `foods/millet.webp`
- [ ] Cuscús — `foods/couscous.webp`
- [ ] Trigo sarraceno — `foods/buckwheat.webp`

### Carne (6)

- [ ] Pollo — `foods/chicken.webp`
- [ ] Pavo — `foods/turkey.webp`
- [ ] Ternera — `foods/beef.webp`
- [ ] Cordero — `foods/lamb.webp`
- [ ] Conejo — `foods/rabbit.webp`
- [ ] Cerdo — `foods/pork.webp`

### Pescado (6)

- [ ] Merluza — `foods/hake.webp`
- [ ] Bacalao — `foods/cod.webp`
- [ ] Lenguado — `foods/sole.webp`
- [ ] Salmón — `foods/salmon.webp`
- [ ] Dorada — `foods/sea-bream.webp`
- [ ] Sardina — `foods/sardine.webp`

### Huevos (2)

- [ ] Yema de huevo — `foods/egg-yolk.webp`
- [ ] Huevo entero — `foods/whole-egg.webp`

### Legumbres (6)

- [ ] Lentejas — `foods/lentils.webp`
- [ ] Garbanzos — `foods/chickpeas.webp`
- [ ] Alubias blancas — `foods/white-beans.webp`
- [ ] Lentejas verdes — `foods/green-lentils.webp`
- [ ] Soja / tofu — `foods/soy-tofu.webp`
- [ ] Cacahuete — `foods/peanut.webp`

### Lácteos (5)

- [ ] Yogur natural — `foods/plain-yoghurt.webp`
- [ ] Queso fresco — `foods/fresh-cheese.webp`
- [ ] Queso curado — `foods/cured-cheese.webp`
- [ ] Leche de vaca — `foods/cow-milk.webp`
- [ ] Mantequilla — `foods/butter.webp`

### Otros (6)

- [ ] Aceite de oliva — `foods/olive-oil.webp`
- [ ] Tahini — `foods/tahini.webp`
- [ ] Crema de almendra — `foods/almond-butter.webp`
- [ ] Agua — `foods/water.webp`
- [ ] Hierbas aromáticas — `foods/herbs.webp`
- [ ] Canela — `foods/cinnamon.webp`

## 2. Tipos de comida (4)

Hoy son emoji en la tarjeta de comida, en Inicio y en el planificador.

- [ ] Desayuno — `meals/breakfast.webp` (hoy 🌅)
- [ ] Comida — `meals/lunch.webp` (hoy 🍽️)
- [ ] Merienda — `meals/snack.webp` (hoy 🍏)
- [ ] Cena — `meals/dinner.webp` (hoy 🌙)

## 3. Categorías de receta (3 nuevas)

Son siete, pero cuatro son las mismas de arriba. Solo faltan estas tres,
y sirven de portada cuando una receta no tiene foto (hoy, un 🥣 para todas).

- [ ] Puré — `recipes/puree.webp`
- [ ] Para coger con la mano — `recipes/finger-food.webp`
- [ ] Otra — `recipes/other.webp`

## 4. Categorías de alimento (9)

El respaldo para un alimento sin imagen propia: los que añadáis vosotros
no tendrán foto hasta que se la pongáis.

- [ ] Frutas — `cats/fruits.webp`
- [ ] Verduras — `cats/vegetables.webp`
- [ ] Cereales — `cats/grains.webp`
- [ ] Carne — `cats/meat.webp`
- [ ] Pescado — `cats/fish.webp`
- [ ] Huevos — `cats/eggs.webp`
- [ ] Legumbres — `cats/legumes.webp`
- [ ] Lácteos — `cats/dairy.webp`
- [ ] Otros — `cats/other.webp`

---

**Total: 72 + 4 + 3 + 9 = 88 imágenes.**
