---
id: F-034
titulo: 'Reintentar un guardado puede duplicar un recurso, y al quitar el duplicado se pierde el archivo'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800. Edita la clase de Ana y añade un recurso con un PDF.
2. Haz que el `insert` de `recursos` se guarde pero su respuesta se pierda (hay que ejecutar la petición y devolver "Failed to fetch"; el script de F-001 no lo cubre tal cual).
3. Pulsa `Save class` otra vez.
4. Edita la clase, quita una de las dos filas con la ✕ y guarda.

## Qué pasa
Tras el paso 3 hay dos filas con el mismo `storage_path`. Tras el 4 se borra el archivo y la fila que queda apunta a un archivo que ya no existe.

## Qué debería pasar
Reintentar no duplica, y nunca se borra un archivo que otra fila usa.

## Pistas
`guardarClase()` repite el `insert` porque `r.id` sigue vacío, y borra las rutas de `d.borrados` sin mirar si otra fila las usa. `borrarSinUsar()` (F-033) serviría para lo segundo.

## Historial
- 2026-12-30 director: abierto. Lo encontró y reprodujo dos veces el corrector al arreglar F-033; ya pasaba antes.
- 2026-12-30 corrector: corregido. Causa: si se perdía la respuesta del `insert`, el editor no sabía que la fila existía y la creaba otra vez; y los archivos se borraban sin mirar si otra fila los usaba. Cambio: el editor recuerda la fila enviada y, antes de reintentar, `buscarEnviados()` busca en la clase una fila igual que no conozca y usa su `id`; todo borrado de archivos (quitar o cambiar un recurso y borrar la clase, donde pasaba lo mismo) pasa por `borrarSinUsar()`, que si no puede preguntar no borra nada. No supone columnas ni restricciones nuevas. Comprobado a 1280x800 perdiendo la respuesta de verdad: reintentar con PDF, enlace y lección, cambiar el archivo o el nombre antes de reintentar, quitar el recurso y reintentar, vaciarlo, cancelar, dos enlaces iguales a propósito, `insert` que falla sin guardarse, fallo de la consulta, y filas ya duplicadas (quitar una, cambiarle el archivo, borrar la clase). Sin errores en la consola. Sin resolver: si la petición perdida se guarda después de la consulta del reintento, aún se duplicaría. Clase nueva cuya creación pierde la respuesta: no se duplica, pero el reintento da "This student already has a class on that date" y hay que cancelar y editar la clase, que ya aparece; no se ha tocado.
- 2026-12-30 revisor: verificado. Con la respuesta del `insert` perdida, reintentar deja una sola fila (PDF, enlace, dos recursos, cambiando nombre y archivo, o quitando filas antes). Con filas que ya comparten archivo, quitar una o borrar la clase lo conserva; se borra con la última que lo usa. También a 820x1180 y 390x844.
