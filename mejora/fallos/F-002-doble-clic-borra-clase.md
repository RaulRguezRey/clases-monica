---
id: F-002
titulo: 'Un doble clic en Delete borra la clase sin llegar a confirmar'
estado: verificado
gravedad: alta
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800.
2. Haz doble clic en `Delete` de la clase de Ana.

## Qué pasa
La clase desaparece con sus recursos y archivos. El primer clic cambia el botón a `Sure?` y el segundo, en el mismo sitio, ya cuenta como confirmación. No se puede deshacer.

## Qué debería pasar
Un doble clic no basta para borrar: el segundo clic inmediato se ignora.

## Pistas
Caso `del` en los eventos de `mainPanel` (825-828) y `borrarClase()` (801).

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: el segundo clic de un doble clic contaba como confirmación. Cambio: `clicSeguido` indica si han pasado menos de 600 ms desde el clic anterior, y el caso `del` no borra si es así; el botón se queda en `Sure?`. Comprobado: dobles clics con 0, 200 y 450 ms entre pulsaciones y `Enter` mantenido no borran; dos clics separados 750 ms, o confirmar después de un doble clic, sí borran. Sin errores en la consola. Sin probar en un iPad real.
- 2026-12-30 corrector: ajuste. La regla de los 600 ms ignoraba también dos pulsaciones rápidas en sitios distintos (por ejemplo `Edit` y enseguida una ✕). Ahora solo cuenta como doble clic si además es en el mismo sitio (menos de 30 px). Repetidas todas las comprobaciones de F-002 y F-003, con el mismo resultado, y tres ✕ seguidas en filas distintas quitan las tres.
- 2026-12-30 revisor: verificado. El doble clic, dos clics con 350 ms y dos `Enter` seguidos no borran; confirmar pasados 700 ms sí borra la clase, sus recursos y sus archivos. Igual con doble clic a 820x1180 y 390x844.
