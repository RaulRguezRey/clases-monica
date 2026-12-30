---
id: F-032
titulo: 'El calendario no muestra las clases recién regeneradas si ya se ha pasado a Classes'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800, con `regenerar_clases` retrasada 1,5 s.
2. En `Schedule`, pulsa `Regenerate future classes`, ve a `Classes` y pasa a diciembre.

## Qué pasa
Sale "Done: 7 classes created.", pero el calendario sigue con 3 días marcados. Al volver a pulsar `Classes` aparecen 7.

## Qué debería pasar
El calendario se actualiza al terminar.

## Pistas
Caso `regen`: no recarga el mes si la pestaña abierta es `Classes`.

## Historial
- 2026-12-30 director: abierto. Lo encontró y reprodujo el corrector al arreglar F-030.
- 2026-12-30 corrector: corregido. Reproducido retrasando la llamada `regenerar_clases` (3 días marcados y 7 al volver a pulsar `Classes`). Causa: el caso `regen` solo mostraba el resultado, porque contaba con que `Classes` se recarga al entrar, y no con que ya estuviera abierta. Cambio: al terminar, recarga el mes si `Classes` está abierta o si se acaba de pulsar y su carga se pidió antes de terminar. Si falla esa recarga, el aviso dice que las clases se han creado pero el calendario no se ha podido actualizar. Comprobado: el caso de la ficha, `Classes` pulsada justo antes de terminar, quedarse en `Schedule` o pasar a `Students` (`Schedule` sin peticiones de más), el fallo de la recarga y salir a mitad. No corta lo que se escribe en el editor ni en la pauta, y se puede guardar una clase a la vez. Sin errores en la consola, salvo el provocado.
- 2026-12-30 revisor: verificado. Con la regeneración retrasada, diciembre pasa de 3 a 7 días marcados al terminar, igual que al volver a entrar. No corta lo que se escribe en el editor.
