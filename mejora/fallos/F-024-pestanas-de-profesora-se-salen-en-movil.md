---
id: F-024
titulo: 'En el móvil, las pestañas de la profesora se salen de la pantalla'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 390x844.

## Qué pasa
Las pestañas llegan a 425 px y toda la página se desplaza en horizontal.

## Qué debería pasar
Todo cabe en 390 px.

## Pistas
`.tabs` (45) no baja de línea ni se desplaza. Captura: `mejora/capturas/movil-profe-inicio.png`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: `.tabs` no podía pasar a otra línea y sus cuatro botones no caben en 390 px. Cambio: las pestañas bajan de línea cuando no caben y los botones miden 44 px de alto en todos los tamaños (antes 40 desde 600 px y para los alumnos). Comprobado con `profe`, `profe` con `.theme-kids`, `ana` y `leo` a 320, 360, 390, 430, 600, 601, 700, 768 y 1280 px: ninguna pestaña se sale ni se parte el texto, y desde 600 px siguen en una sola fila. Sin errores en la consola. La página todavía se desplaza en horizontal a 320 y 360 px, y 2 px a 390 con el tema infantil, por el calendario (F-025); la pestaña de verbos es F-026.
- 2026-12-30 revisor: verificado. Con `profe`, `ana` y `leo` en los tres tamaños, las pestañas caben, miden 44 px de alto y la página no se desplaza. Con `profe`, tampoco en `Schedule`, `Students` ni el editor.
