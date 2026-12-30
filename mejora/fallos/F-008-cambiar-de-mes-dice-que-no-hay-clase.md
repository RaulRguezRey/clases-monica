---
id: F-008
titulo: 'Al cambiar de mes, el panel dice que no hay clase un día que sí tiene'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `ana`, 1280x800. Se ve la clase del 30 de noviembre.
2. Pulsa el mes anterior.

## Qué pasa
El panel sigue en "Monday 30 November", pero dice "No class on this day". Con `profe` dice "No classes", cuando hay dos.

## Qué debería pasar
El panel conserva la clase seleccionada, o deja de mostrar ese día.

## Pistas
`cambiarMes` (570) recarga `state.clases` con otro rango pero mantiene `state.selected`; `renderAlumno()` (624) y `renderAdminDia()` (688) buscan el día en los datos del mes nuevo.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: `cambiarMes` recargaba solo el mes nuevo y el panel buscaba en él el día seleccionado, que ya no estaba. Cambio: si el día seleccionado queda fuera del calendario visible, `loadMonth()` pide también ese día. Comprobado con `ana` y `profe` en varios meses atrás y adelante: el panel conserva la clase, y desde otro mes se puede empezar la clase, cambiar y generar la pauta, editar, guardar y borrar. También con una de las dos peticiones fallida (mes y panel se quedan como estaban) y con respuestas desordenadas. Sin errores nuevos en la consola.
- 2026-12-30 revisor: verificado. Con `ana` y `profe`, el panel conserva la clase tras siete cambios de mes, y desde otro mes funcionan `Start class` y generar. En los tres tamaños.
