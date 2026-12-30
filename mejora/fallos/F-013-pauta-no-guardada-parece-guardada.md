---
id: F-013
titulo: 'Si falla el guardado de la pauta, sigue poniendo "Lesson generated ✓" y el texto se pierde'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&fallo=pautas`, usuario `profe`, 1280x800.
2. Cambia la pauta de Ana y pulsa fuera del campo. Espera 5 segundos.
3. Pulsa el día 29 y vuelve al 30.

## Qué pasa
El aviso dura 4 segundos. Después, el texto nuevo sigue en el campo junto a "Lesson generated ✓", sin señal de que no se guardó. Al volver al día aparece la pauta antigua.

## Qué debería pasar
El estado indica que no se ha guardado y el texto no se pierde.

## Pistas
Evento `change` de `mainPanel` (839-845) y `guardarPauta()` (669): si falla, no se actualiza `plan-status`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: el estado mostrado salía de los datos ya guardados y el texto nuevo solo existía en el campo. Cambio: mientras se escribe pone "Not saved yet"; si el guardado falla, "Not saved. To try again, tap the text and then outside it", en rojo. El texto (`borradores`) y el fallo (`noGuardadas`) sobreviven a cambiar de día, mes o pestaña, y se borran al guardar o al cerrar sesión. Entrar y salir del campo reintenta el guardado (evento `focusout`, porque `change` no salta si el texto no cambia); pulsar `Regenerate now` también. Comprobado: fallo, vuelta al día, mes y pestaña, reintento fallido y bueno, escribir y deshacer (no guarda nada), fallo al generar y salida y nueva entrada (no queda el texto). Los errores de consola son los provocados. Al recargar la página el texto sin guardar sí se pierde.
- 2026-12-30 revisor: verificado. A los 5 segundos sigue "Not saved…" con el texto nuevo, también al cambiar de día y de pestaña. Entrar y salir del campo lo guarda cuando ya no hay fallo. Al salir y volver a entrar no queda el borrador.
