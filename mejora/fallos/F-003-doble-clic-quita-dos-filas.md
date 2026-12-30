---
id: F-003
titulo: 'Un doble clic en la ✕ quita dos recursos, o dos días del horario'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800.
2. Pulsa `Edit` en la clase de Ana (6 recursos) y haz doble clic en la ✕ del primero.
3. Aparte, en `Schedule` (2 filas), haz doble clic en la ✕ de la primera.

## Qué pasa
En el editor quedan 4 recursos en vez de 5; al guardar se borran también sus archivos. En `Schedule` se borran los dos horarios, que además no piden confirmación.

## Qué debería pasar
Un doble clic quita solo la fila pulsada.

## Pistas
Al repintar, la fila siguiente ocupa el lugar de la borrada y recibe el segundo clic. Caso `del-res` (830) con `renderEditor()`; caso `del-h` (939) con `renderSchedule()`. En el editor ocurre siempre. En el horario depende de que el servidor responda antes del segundo clic: el simulador responde al instante.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: al repintar, la fila siguiente ocupa el sitio de la borrada y recibe el segundo clic. Cambio: `del-res` y `del-h` ignoran el clic si llega menos de 600 ms después del anterior (`clicSeguido`, añadido en F-002: si se deshace aquel commit, hay que deshacer este antes). El mismo error estaba en la ✕ de los festivos (`del-f`), también corregido. Comprobado: el doble clic quita una fila en el editor (de 6 a 5), en `Schedule` (de 2 a 1, también con `retardo=100`) y en festivos; dos clics separados 750 ms quitan dos. Sin errores en la consola. Los horarios siguen sin pedir confirmación, y si el servidor tarda más de 600 ms, volver a pulsar justo después de que se repinte quita la fila siguiente.
- 2026-12-30 revisor: verificado. El doble clic en la ✕ quita una sola fila en el editor (6 a 5), en `Schedule` (2 a 1) y en festivos; un clic posterior separado quita otra. El editor, también a 820x1180 y 390x844.
