---
id: F-027
titulo: 'Los puntos para saltar de diapositiva miden 12 px, difíciles de acertar en el iPad'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `ana`, 820x1180, `Start class`.

## Qué pasa
Cada punto mide 12x12 px, con 6 px de separación.

## Qué debería pasar
Zona de toque de al menos 44 px, como pide `CLAUDE.md`.

## Pistas
`.dots-nav button` (140). Captura: `mejora/capturas/ipad-ana-deck1.png`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: el botón medía lo mismo que el punto que se ve, 12 px. Cambio: botones de 44x44 sin separación, con el punto de 12 px dibujado en `::before`; hasta 600 px los puntos van en una fila propia encima de `Back` y `Next`. Comprobado con `ana` y `leo` a 1280x800, 820x1180, 601, 600, 390x844 y 360 px: al tocar junto al borde de la zona se abre la diapositiva correcta, Espacio tras un clic pasa de diapositiva, con el tabulador pulsa el punto enfocado (F-023), las flechas funcionan y el foco se ve como un círculo alrededor del punto. La barra mide lo mismo que antes desde 601 px; por debajo es 42 px más alta. En 390 px caben 8 puntos por fila; con más, pasan a una segunda. Sin errores en la consola.
- 2026-12-30 revisor: verificado. Los puntos miden 44x44 y caben con `ana`, `leo` y `profe` en los tres tamaños; al tocar el borde de la zona se abre la diapositiva correcta.
