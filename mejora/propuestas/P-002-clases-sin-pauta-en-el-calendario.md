---
id: P-002
titulo: Ver en el calendario qué clases futuras no tienen pauta o han fallado al generarse
estado: propuesta
para: Mónica
esfuerzo: bajo
supabase: no
fecha: 2026-12-30
---

## Situación
Mónica prepara la semana el domingo. Para saber qué clases le faltan tiene que abrir los días uno a uno, porque el punto del calendario es igual con pauta que sin ella. Si se salta una, a las 14:00 no se genera nada y lo descubre al ir a dar la clase. Tampoco se ve desde el calendario si una generación ha fallado.

Comprobado con `profe` y `?reset&ahora=2026-11-30T17:20`: la clase de `leo` del 2 de diciembre tiene la pauta con error y la de `ana` del 7 no tiene pauta. Los dos puntos son normales.

## Propuesta
Una lista "Next 7 days" con las clases que necesitan atención: alumno, día y motivo ("No plan" o "Generation failed"). Al pulsar una, se abre ese día.

**Versión mínima útil:** en el calendario de Mónica, punto hueco para las clases de hoy en adelante sin pauta ni recursos, y punto con aviso para las que han fallado. La leyenda explica los dos.

## Qué hay que cambiar
- Supabase: nada. No se guardan datos nuevos.
- `index.html`, versión mínima: `renderCal()`, su leyenda y algo de CSS. `loadMonth()` ya trae las pautas y los recursos. Hay que repintar el calendario después de `guardarPauta()`, que ahora no lo hace.
- La lista necesita además una consulta de los próximos siete días, porque a final de mes pueden no estar todos cargados.

## Riesgos y dudas
- Hoy los puntos se agrupan por color. Si dos alumnos comparten color el mismo día, debe ganar el aviso.
- Una clase con recursos subidos a mano y sin pauta se da por preparada. Mónica tiene que confirmar que es así como trabaja.
- La diferencia no puede depender solo del color, porque el color ya identifica al alumno.

## Historial
- 2026-12-30 proponedor: creada.
