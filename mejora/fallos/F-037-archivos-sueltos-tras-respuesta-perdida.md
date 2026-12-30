---
id: F-037
titulo: 'Si se pierde una respuesta al guardar, o se sale a mitad de un borrado, quedan archivos sueltos'
estado: abierto
gravedad: baja
fecha: 2026-12-30
---

## Pasos
`http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800. "Perder la respuesta" es ejecutar la petición y devolver "Failed to fetch", como en F-034. Cuatro casos, cada uno desde una carga limpia:

1. Edita la clase de Ana, añade un recurso con un PDF, pierde la respuesta de la subida, guarda y vuelve a pulsar `Save class` sin fallos.
2. Edita la clase de Ana, quita `Past simple worksheet` con la ✕, pierde la respuesta del `delete` de `recursos`, guarda y pulsa `Cancel`.
3. Edita la clase de Ana, cambia el archivo de `Past simple worksheet`, pierde la respuesta del `update` de esa fila, guarda y pulsa `Cancel`.
4. Borra la clase de Ana con el `delete` de `clases` retrasado 900 ms y pulsa `Log out` mientras pone "Deleting…".

## Qué pasa
Ninguna fila usa ya el archivo, pero no se llama a `storage.remove`: en el 1 queda la primera copia subida; en el 2 y el 3, el PDF original; en el 4, los dos archivos de la clase. No se pueden ver ni borrar desde la web.

## Qué debería pasar
Se borran los archivos que ninguna fila use, como en F-028 y F-033.

## Pistas
1: `subidos` solo se revisa en `cancel`, no al acabar bien el guardado. 2 y 3: `cancel` revisa `subidos`, pero no las rutas de `d.borrados` ni `oldPaths`. 4: `q()` corta con `CADUCADA` antes de `borrarSinUsar()`.

Si en el caso 2 o el 3 se reintenta en vez de cancelar, el archivo sí se borra. No se pierde ningún archivo en uso.

## Historial
- 2026-12-30 revisor: abierto. Reproducidos los cuatro casos dos veces desde una carga limpia. Es el mismo resultado que F-033 por otros caminos.
