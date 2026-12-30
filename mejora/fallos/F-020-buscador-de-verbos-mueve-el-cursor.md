---
id: F-020
titulo: 'El buscador de verbos manda el cursor al final tras cada letra'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `ana`, 1280x800, pestaña `Irregular verbs`.
2. Escribe `se`, pulsa Inicio y escribe `ab`.

## Qué pasa
Queda `aseb` en vez de `abse`.

## Qué debería pasar
El cursor se queda donde se escribe.

## Pistas
Evento `input` de `otherPanel` (1001-1005): repinta el campo y usa `setSelectionRange` con el final.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: con cada letra se sustituía el panel entero, también el campo de búsqueda, y se ponía el cursor al final. Cambio: `renderVerbos()` usa `pintar()` (de F-007), que cambia la tabla y deja el campo en su sitio, así que ya no hace falta mover el cursor. Comprobado a 1280x800: el caso de la ficha (`abse`), borrar en medio, sustituir todo, deshacer, vaciar, escribir HTML (no se interpreta), cambiar de pestaña y volver, escuchar un verbo y salir y entrar con otro usuario; a 390x844, escribir al principio. Sin errores en la consola. No se ha probado en Safari de iPad.
- 2026-12-30 revisor: verificado. Queda `abse` en los tres tamaños; filtrar y vaciar el buscador funciona.
