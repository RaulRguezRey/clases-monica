---
id: F-036
titulo: 'Si se pierde la respuesta al crear una clase, reintentar da error, y con otra fecha crea una segunda clase'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800.
2. El 1 de diciembre, `New class` para Ana con un título.
3. Haz que el `insert` de `clases` se guarde pero su respuesta se pierda (ejecutar la petición y devolver "Failed to fetch", como en F-034). Pulsa `Save class`.
4. Sin más fallos, pulsa `Save class` otra vez.
5. Cambia la fecha al 3 de diciembre y guarda.

## Qué pasa
En el paso 4 sale "This student already has a class on that date", aunque Mónica no ha visto que se creara ninguna. En el 5 se crea otra clase: Ana queda con una el día 1, sin recursos, y otra el día 3. Lo mismo si se cambia la fecha nada más salir el error de red, sin el paso 4. Si se cambia el alumno en vez de la fecha, queda una clase para cada uno.

## Qué debería pasar
El reintento reconoce la clase que ya se creó y la actualiza, sin error y sin crear otra.

## Pistas
`guardarClase()`: `d.id` sigue vacío tras perder la respuesta y se repite el `insert`. `buscarEnviados()` (F-034) resuelve lo mismo para los recursos.

Si tras el error se pulsa `Cancel`, la clase creada aparece y se puede editar o borrar.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia, con y sin el paso 4 y cambiando el alumno.
- 2026-12-30 corrector: corregido. Causa: si se perdía la respuesta del `insert` de `clases`, el editor no sabía que la clase existía y la creaba otra vez. Cambio: el editor recuerda la clase enviada y, al reintentar, `buscarClaseEnviada()` la busca por el alumno y la fecha con que se envió, usa su `id` y la actualiza. Para no confundirla con otra que ya existía, antes de crear se comprueba que ese alumno no tiene clase ese día (si la tiene, sale el aviso y no se envía nada), y solo se reconoce una clase con los mismos hora, título y tema y sin recursos; si no coincide, sale el aviso y no se toca. Crear una clase hace una consulta más. No supone columnas ni restricciones nuevas. Comprobado a 1280x800 perdiendo la respuesta de verdad: reintento igual (dos veces), cambiando fecha, alumno, mes y título, con hora, tema y PDF, perdiendo después también la del recurso, cambio a una fecha ocupada y luego a otra libre, fallo de la consulta, `insert` que no llega a guardarse y `Cancel`. Fecha ocupada de verdad, también con una clase idéntica creada en otro sitio: sale el aviso y esa clase no cambia. Repetidos los casos principales de F-001, F-004, F-006, F-009, F-029, F-033 y F-034, sin errores nuevos en la consola. Sin resolver: si la petición perdida se guarda después de la consulta del reintento y se ha cambiado la fecha o el alumno, aún quedarían dos clases; y si antes de reintentar se añaden recursos a la clase por otro lado (por ejemplo, la lección automática), sigue saliendo el aviso.
- 2026-12-30 revisor: verificado. Con la respuesta del `insert` perdida, el reintento deja una sola clase: igual, con otra fecha, y cambiando alumno, título y mes con un PDF; también pasando antes por una fecha ocupada. Con `Cancel`, la clase creada se ve. En una fecha ocupada de verdad (también por una clase idéntica) avisa y no cambia nada. Reintento y cambio de fecha, también a 820x1180 y 390x844.
