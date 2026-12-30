---
id: F-033
titulo: 'Si se sube un archivo, falla su guardado y se cancela, el archivo queda suelto'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800, con el script de F-001.
2. Edita la clase de Ana, añade un recurso con un PDF, haz fallar el `insert` de `recursos`, guarda y pulsa `Cancel`.

## Qué pasa
Se llama a `upload` pero nunca a `remove`: el archivo queda en el almacenamiento sin que se pueda ver ni borrar desde la web.

## Qué debería pasar
Al cancelar se borra lo que se subió y no quedó guardado en la base de datos.

## Pistas
El caso `cancel` no borra lo subido. Relacionado con F-009 y F-028.

## Historial
- 2026-12-30 director: abierto. Lo encontró el corrector al arreglar F-028 (reproducido una vez).
- 2026-12-30 corrector: corregido. Causa: el editor no apuntaba qué archivos había subido, así que `Cancel` no podía borrarlos. Cambio: cada subida se apunta en `subidos` y, al cancelar, `borrarSinUsar()` pregunta a `recursos` qué rutas están en uso y borra solo las demás; si esa consulta falla, no borra nada. Comprobado con el script de F-001 y el registro de llamadas: el caso de la ficha (dos veces), clase nueva, dos archivos con solo el segundo fallido (el primero se conserva), fila guardada con la respuesta perdida (no se borra), fallo de la consulta (no se borra), fallo del borrado, fallo de la subida, sustituir un archivo existente (se conserva el original), reintentar en vez de cancelar, cancelar sin haber guardado (ninguna petición), doble `Cancel` y salir a mitad. Sin errores en la consola. Siguen quedando sueltos los archivos si, tras el fallo, se sale o se cierra la página en vez de cancelar. No se puede descartar del todo que una petición dada por perdida se guarde después de la consulta.
- 2026-12-30 revisor: verificado. Al cancelar se borra el archivo subido sin fila. Con dos archivos se conserva el que sí se guardó; con la respuesta perdida o si falla la consulta no se borra nada. Al sustituir un archivo, si falla el guardado se conserva el original. Quedan archivos sueltos en otros casos: F-037.
