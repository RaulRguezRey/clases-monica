---
id: F-026
titulo: 'En el móvil, la tabla de verbos de la presentación no cabe a lo ancho'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 390x844.
2. El 29 de noviembre, crea una clase para Leo con un recurso `Lesson (sample)`, pulsa `Start class` y ve a la diapositiva 2.
3. Descubre todos los verbos.

## Qué pasa
El contenido mide 94 px más que la pantalla y hay que desplazarse para ver los participios. Con la lección de Ana sobran 7 px.

## Qué debería pasar
Las tres columnas caben en la pantalla.

## Pistas
`.verbs` (156) y `.vcell` (159-161), con 52 px reservados para el altavoz. Captura: `mejora/capturas/movil-muestra-1.png`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: las columnas `1fr` no encogen por debajo de su contenido y cada celda reservaba 52 px a la derecha para el altavoz. Cambio: hasta 700 px, columnas `minmax(0,1fr)`, menos margen y letra, y el altavoz debajo de la palabra; las palabras de 10 letras o más llevan la clase `larga`, con letra más pequeña. Por encima de 700 px todo sigue igual. Comprobado con los pasos de la ficha (390 px, lección de muestra con Leo) y con `ana` y `leo` a 1280, 820, 801, 744, 700, 600, 430, 390, 375, 360 y 320 px, con los verbos normales y con otros largos (misunderstood, understood, forgotten, learned / learnt): no sobra ancho, nada se pisa y ninguna palabra se parte desde 360 px. La pronunciación de misunderstand ocupa dos líneas a 390 px o menos, y a 320 px se parten las palabras más largas. Sin errores en la consola.
- 2026-12-30 revisor: verificado. Con los pasos de la ficha y con las lecciones de `ana` y `leo`, los verbos descubiertos caben a 390x844, 820x1180 y 1280x800; tampoco se sale ninguna otra diapositiva.
