---
id: F-015
titulo: 'La pauta dice "Will be generated at 14:00" cuando se está generando o cuando ya pasaron las 14:00'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800. Escribe `Colours` en la pauta de Leo y pulsa fuera.
2. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&retardo=2000`: pulsa `Regenerate now` en la clase de Ana y, a los 2,5 segundos, pulsa el día 29 y vuelve al 30.

## Qué pasa
1. A las 17:20 pone "Will be generated on Mon 30 Nov at 14:00", una hora ya pasada.
2. Con la generación en marcha pone lo mismo y el botón vuelve a estar activo, así que se puede lanzar dos veces.

## Qué debería pasar
Pasadas las 14:00 indica que hay que generarla a mano. Durante la generación, muestra "Generating…" y no deja repetir.

## Pistas
`estadoPauta()` (653-659) no mira la hora; `guardarPauta()` (670) pone `pendiente` y `generarAhora()` (674) solo marca el progreso en el botón. La función real quizá guarde `generando`, pero la web no lo leería hasta recargar el mes.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: `estadoPauta()` no miraba la hora, y que se estaba generando solo se apuntaba en el botón, que se perdía al repintar. Cambio: desde las 14:00 de Madrid del día de la clase pone "It's past 14:00: press Generate now (o Regenerate now) to create the lesson"; `generando` guarda las clases en marcha, y mientras dura se ve "Generating…" con el botón desactivado aunque se cambie de día o de pestaña. Comprobado a las 13:59, 14:00 y 17:20, con el dispositivo en Canarias y Nueva York, una clase futura, dos generaciones a la vez (una llamada por clase) y fallo de la función. Sin errores en la consola. Límites: si se recarga la página durante la generación, el botón vuelve a estar activo; y entre las 14:00 y el final de la generación automática se pide generarla a mano si la función no ha guardado aún `generando`.
- 2026-12-30 revisor: verificado. A las 17:20 pide generarla a mano; a las 13:59 aún dice 14:00 y a las 14:00 cambia, también en Canarias. Durante la generación, al volver al día 30 sigue "Generating…" con el botón desactivado, y hay una sola llamada. Si falla la función, el botón vuelve.
