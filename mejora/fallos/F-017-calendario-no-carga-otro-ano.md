---
id: F-017
titulo: 'Al cambiar solo el año de la fecha, el calendario no carga las clases y dice que no hay'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800.
2. Edita la clase de Ana, pon la fecha 30/11/2027 y guarda.
3. Pulsa `+ New class`, pon la fecha 30/11/2026 y pulsa `Cancel`.

## Qué pasa
El calendario vuelve a noviembre de 2026 sin ningún punto y el día 30 dice "No classes", aunque la clase de Leo está ahí.

## Qué debería pasar
Se cargan las clases del mes y año mostrados.

## Pistas
`onEditorInput()` (854-855) compara solo `state.month`, no `state.year`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: `onEditorInput()` solo recargaba si cambiaba el mes. Cambio: compara también el año. Comprobado con los pasos de la ficha (vuelven los puntos y la clase del día 30) y cambiando la fecha con el teclado, sin errores en la consola. El clic en un día del calendario hace una comparación parecida, pero los días que se ven nunca son del mismo mes de otro año.
- 2026-12-30 revisor: verificado. Al volver a noviembre de 2026 y cancelar, salen los puntos y la clase de Leo.
