---
id: F-028
titulo: 'Si se cambia el tipo de un recurso y luego se quita, su archivo no se borra'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800.
2. Edita la clase de Ana, cambia `Past simple worksheet` de PDF a `Link`, quítalo con la ✕ y guarda.

## Qué pasa
Se borra la fila, pero no se llama a `storage.remove`: el PDF queda en el almacenamiento sin que se pueda ver ni borrar desde la web.

## Qué debería pasar
El archivo se borra con el recurso.

## Pistas
`apartarArchivo` (861) pasa la ruta a `oldPath` y `guardarClase()` (770) solo mira `storage_path`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: al cambiar el tipo o el archivo, la ruta anterior pasa a `oldPaths`, y al quitar el recurso solo se miraba `storage_path`. Cambio: se borran las dos cosas, siempre después de la base de datos. El mismo olvido estaba en otro caso, reproducido: si el archivo se subía pero fallaba el guardado de su fila, al quitar esa fila con la ✕ y volver a guardar el archivo se quedaba en el almacenamiento. También se borra ahora, igual que si la fila se deja vacía. Comprobado con el script de F-001 y el registro de llamadas: el caso de la ficha; fallo de la base de datos (no se llama a `storage.remove`, y al reintentar se borra); fallo de `storage.remove`; cambiar el archivo y quitar el recurso; quitar, cambiar de tipo y cambiar de archivo por separado; cancelar (no borra nada) y reintentar tras fallar la fila. Sin errores en la consola, salvo los provocados. No recupera los archivos que ya hubieran quedado sueltos en el almacenamiento real.
- 2026-12-30 revisor: verificado. Al cambiar el tipo y quitar el recurso se borra la fila y después su PDF. Cancelar no hace peticiones. Cambiar el tipo sin quitarlo también borra el PDF.
