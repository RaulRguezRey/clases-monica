---
id: F-035
titulo: 'El botón del altavoz mide 40 px en la presentación y 36 en la pestaña de verbos'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `ana`, 820x1180.
2. Mira el altavoz en la diapositiva de verbos y en la pestaña `Irregular verbs`.

## Qué pasa
Mide 40 px en la presentación y 36 en la pestaña de verbos.

## Qué debería pasar
Al menos 44 px, como pide `CLAUDE.md`.

## Pistas
Relacionado con F-026: la celda reserva sitio para el altavoz.

## Historial
- 2026-12-30 director: abierto. Lo midió el corrector al preparar F-026.
- 2026-12-30 corrector: corregido. Causa: `.say` tenía 40 px fijos y la pestaña de verbos los bajaba a 36. Cambio: 44 px en los dos sitios; en la presentación el botón se acerca 4 px al borde y la celda sigue reservando 52, así que no crece. Comprobado con `ana` y `leo` a 1280x800, 820x1180 y 390x844 en la presentación y en la pestaña, y en la presentación también a 744, 701, 600 y 360 px con verbos largos: mide 44x44, no pisa el texto y la presentación no se ensancha respecto a antes. Las filas de la pestaña crecen un poco. Sin errores en la consola. Siguen igual que antes: entre 701 y 743 px, un verbo con las tres formas tan largas como misunderstood no cabe entero en la presentación; y en el móvil la tabla de la pestaña se desplaza dentro de su recuadro.
- 2026-12-30 revisor: verificado. Mide 44x44 en la presentación y en la pestaña con `ana`, `leo` y `profe` en los tres tamaños, sin pisar la palabra.
