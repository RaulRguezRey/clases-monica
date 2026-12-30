---
id: F-025
titulo: 'En el móvil, el calendario del alumno ensancha los paneles y se pierde el margen derecho'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuarios `ana` y `leo`, 390x844.

## Qué pasa
Los paneles llegan a 388 px con `ana` y a 392 con `leo` (desplazamiento horizontal), con 16 px de margen a la izquierda.

## Qué debería pasar
Mismo margen a los dos lados y sin desplazamiento.

## Pistas
Las siete columnas de `.day` con `min-height:44px` y `aspect-ratio:1` (61) no pueden encoger, y `.layout` usa `1fr` (246). Captura: `mejora/capturas/movil-leo-inicio.png`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: siete días de 44 px más seis huecos de 4 (332 px) no caben en el panel, y como las columnas `1fr` no encogen por debajo de su contenido, ensanchaban la página; con el tema infantil también se salían 2 px a 1280. Cambio: columnas `minmax(0,1fr)`, hueco horizontal de 1 px y, hasta 600 px, 12 px de relleno lateral en el panel del calendario. Comprobado con `ana`, `leo` y `profe` a 1280, 820, 600, 390 y 375 px: días de 44 px o más, mismo margen a los dos lados y sin desplazamiento. A 360 px tampoco hay desplazamiento, pero los días se salen 1-2 px sobre el relleno del panel, sin que se note. Sin errores en la consola.
- 2026-12-30 revisor: verificado. Con `ana`, `leo` y `profe` en los tres tamaños, los días miden al menos 44 px, no hay desplazamiento y los márgenes son iguales (16 px a cada lado en 390).
