---
id: F-004
titulo: 'Si falla el borrado o el guardado, los archivos ya se han perdido y la clase sigue apuntando a ellos'
estado: verificado
gravedad: alta
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&fallo=recursos`, usuario `profe`, 1280x800.
2. Pulsa `Edit` en la clase de Ana, quita `Past simple worksheet` con la ✕ y pulsa `Save class`.
3. Sale "Simulated error in recursos". Pulsa `Cancel`.
4. Variante: con el script de F-001, `__hook = (op, t) => op === "delete" && t === "clases" ? { fail: 1 } : {}`, y borra la clase.

## Qué pasa
El orden de llamadas registrado es `storage.remove` y después el `delete` que falla. El recurso (o la clase entera) sigue en la base de datos con su `storage_path`, pero el archivo ya no existe. Cancelar no lo recupera.

## Qué debería pasar
Un fallo a medias no debe hacer perder archivos: primero la base de datos y después el almacenamiento.

## Pistas
`guardarClase()` (769-773) y `borrarClase()` (801-805). Al cambiar un archivo por otro pasa lo mismo, también reproducido: la línea 783 borra el antiguo antes del `update` de la 791. El simulador abre un PDF de muestra aunque el archivo se haya borrado, así que la prueba es el orden de las llamadas.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: `guardarClase()` y `borrarClase()` llamaban a `storage.remove` antes de escribir en la base de datos. Cambio: en los tres casos (borrar clase, quitar recurso, cambiar archivo) primero se escribe en la base de datos y después se borra el archivo con `borrarArchivos()`. Si falla ese último borrado, el guardado termina con normalidad y solo queda un aviso en la consola, con el archivo sobrante en el almacenamiento. `oldPath` pasa a ser la lista `oldPaths`, para no olvidar el archivo original si se elige otro tras un guardado fallido. Comprobado con el script de F-001 y el registro de llamadas: fallo de la base de datos en los tres casos (no se llama a `storage.remove`, y reintentar funciona sin duplicar), fallo de `storage.remove` (editor cerrado, datos correctos) y guardado normal, sin errores nuevos en la consola. Sin comprobar en el Supabase real: que sus permisos de almacenamiento dejen borrar un archivo cuando su fila ya no existe.
- 2026-12-30 revisor: verificado. Fallando la base de datos al quitar un recurso, al borrar la clase y al cambiar un archivo, no se llama a `storage.remove`. Reintentar el borrado y el cambio funciona, y el archivo se borra después de la base de datos.
