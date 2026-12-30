---
id: F-023
titulo: 'En la presentación, pulsar Espacio sobre un botón pasa de diapositiva en vez de pulsarlo'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `ana`, 1280x800, `Start class`, diapositiva 5.
2. Escribe `were`, lleva el foco con Tab hasta `Check` y pulsa Espacio.

## Qué pasa
Pasa a la diapositiva 6 sin corregir la respuesta. Con Intro sí funciona.

## Qué debería pasar
Espacio pulsa el botón que tiene el foco.

## Pistas
Evento `keydown` de `document` (1237-1241): solo excluye los `INPUT`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: el atajo de teclado se quedaba con Espacio en cualquier botón. Cambio: si se ha llegado al botón con el tabulador, Espacio lo pulsa; si el foco viene de un clic, sigue pasando de diapositiva. Se apunta en `conTab` porque `:focus-visible` no sirve: Chrome lo activa al pulsar cualquier tecla después de un clic. Pasaba en todos los botones de la presentación (opciones, altavoces, números, puntos, `Back`), corregido con lo mismo. Comprobado en Edge: el caso de la ficha (dos veces), opciones, altavoz, número y su tarjeta, `Finish`, e Intro; Espacio y flechas sin foco en un control y justo después de hacer clic en `Next`, `Back`, `Check`, `Show`, una opción, un punto y `Start class`; Espacio escribiendo en un hueco y Escape. Sin errores en la consola. Sin comprobar en Safari de iPad.
- 2026-12-30 revisor: verificado. Con el tabulador, Espacio pulsa `Check` y las opciones del test sin pasar de diapositiva; tras un clic avanza. Flechas, Intro y Escape funcionan. Probado en Edge, no en Safari.
