---
id: F-009
titulo: 'Si falla la subida al crear una clase, la clase queda creada pero no aparece'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&fallo=storage`, usuario `profe`, 1280x800.
2. El 1 de diciembre, crea una clase para Ana con un título y un PDF, y guarda. Sale el error.
3. Pulsa `Cancel`: "No classes scheduled for this day".
4. Crea otra vez la clase, sin archivo.

## Qué pasa
Sale "This student already has a class on that date", aunque la pantalla diga que ese día no hay ninguna.

## Qué debería pasar
Tras un guardado a medias, la pantalla muestra lo que hay guardado, o no queda nada creado.

## Pistas
`guardarClase()` (766) crea la clase antes de subir los archivos, y el caso `cancel` (835) no llama a `loadMonth()`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: la clase se crea antes de subir los archivos y, tras el fallo, `Cancel` pintaba los datos cargados antes de guardar. Cambio: el guardado fallido marca la edición con `aMedias`, y `Cancel` recarga entonces el mes antes de cerrar; si esa recarga falla, el editor sigue abierto y se puede volver a pulsar. Pasaba también al editar una clase existente (el título nuevo quedaba guardado y se veía el antiguo), corregido con lo mismo. Comprobado con el script de F-001: crear con fallo de subida y cancelar (aparecen la clase, su punto en el calendario y los recursos guardados), dos fallos seguidos y reintento con `Save class` (una sola clase y cada recurso una vez, tanto si falla la subida como la fila del recurso), doble `Cancel` con respuesta lenta, `Save class` justo después de `Cancel`, y cancelar sin haber guardado (no hace peticiones). Sin errores nuevos en la consola. Queda igual: si el servidor guarda un recurso pero la respuesta se pierde por el camino, reintentar lo crearía otra vez (no se ha simulado).
- 2026-12-30 revisor: verificado. Tras el fallo de la subida, `Cancel` muestra la clase creada y su punto en el calendario. Con dos fallos y un tercer intento queda una sola clase con un solo recurso.
