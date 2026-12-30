---
id: P-005
titulo: Practicar los verbos irregulares tapando las formas, empezando por los vistos en clase
estado: propuesta
para: alumnos
esfuerzo: bajo
supabase: no
fecha: 2026-12-30
---

## Situación
Leo tiene que aprenderse los verbos de la última clase. En la lección puede tapar y destapar las formas, pero solo de esos pocos verbos, y para llegar tiene que encontrar la clase y abrir la presentación. En la pestaña Irregular verbs está la lista completa con todo a la vista: sirve para consultar, no para comprobar si se los sabe. Tampoco indica cuáles ha dado ya.

## Propuesta
Un botón "Practise" en Irregular verbs. Tapa pasado y participio, y el alumno toca cada casilla para comprobarla, igual que en la presentación. Un filtro "From my classes" deja solo los verbos que han salido en sus lecciones.

**Versión mínima útil:** el botón que tapa y destapa las formas, sin el filtro.

## Qué hay que cambiar
- Supabase: nada. No se guarda qué verbos acierta o falla el alumno; al salir se pierde, a propósito, porque algunos son menores.
- `index.html`, versión mínima: el botón y las casillas tapadas en `renderVerbos()`, más el CSS. La presentación ya tiene el efecto (`.vcell.hid`), pero la tabla usa otras casillas.
- Para el filtro: reunir `contenido.verbs` de las lecciones publicadas del alumno, en sus dos formatos, y cruzarlo con `base`. Requiere una consulta de sus lecciones anteriores.

## Riesgos y dudas
- Con las formas tapadas también hay que ocultar la pronunciación escrita y el altavoz, que darían la respuesta.
- El buscador no debe volver a tapar lo ya destapado, y tampoco debe encontrar un verbo por una forma tapada.
- La pestaña es la misma para Mónica: también podría usarla en clase.

## Historial
- 2026-12-30 proponedor: creada.
