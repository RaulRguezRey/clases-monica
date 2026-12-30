---
id: F-029
titulo: 'Si la clase se guarda pero falla la recarga del mes, el editor se queda en "Saving…"'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800, con el script de F-001.
2. Edita la clase de Ana, haz que falle solo la lectura (`select`) de `clases` y pulsa `Save class`.

## Qué pasa
La clase se guarda, pero el editor se queda en "Saving…" y sale "Cannot read properties of null (reading 'alumno_id')".

## Qué debería pasar
El editor se cierra y el aviso deja claro que se ha guardado y que lo que falla es la recarga.

## Pistas
`guardarClase()` vacía `state.editing` antes de `loadMonth()`, y el `catch` pinta el editor sin datos. Cerca de F-006, F-009, F-011 y F-012.

## Historial
- 2026-12-30 director: abierto. Lo encontró y reprodujo el corrector al arreglar F-004; ya pasaba antes de ese arreglo.
- 2026-12-30 corrector: corregido. Causa: la recarga estaba dentro del mismo `try` que el guardado, así que su fallo se trataba como un guardado fallido, con `state.editing` ya vacío. Cambio: la recarga va aparte; si falla, el editor se cierra, la lista muestra lo que se acaba de guardar (`guardada`) y sale "Class saved, but the calendar could not be refreshed". El editor sigue bloqueado hasta que acaba la recarga. Comprobado con el script de F-001: editar (quitando y añadiendo recursos) y crear con la recarga fallida, volver a editar y guardar después sin duplicar ni volver a los datos antiguos, y pulsar `Classes` durante la recarga. Repetidas las pruebas de F-004 y F-006; en la consola solo sale el fallo provocado. Hasta la siguiente recarga, la clase guardada sale la última del día aunque su hora sea anterior.
- 2026-12-30 revisor: verificado. Si falla solo la recarga, el editor se cierra, sale "Class saved, but the calendar could not be refreshed" y la lista muestra lo guardado. Pasa igual al crear; volver a editar y guardar no duplica nada.
