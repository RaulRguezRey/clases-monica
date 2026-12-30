---
id: F-022
titulo: 'Añadir un festivo que ya existe muestra un error de base de datos'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800, pestaña `Schedule`.
2. Añade un festivo el 25/12/2026, que ya existe.

## Qué pasa
"duplicate key value violates unique constraint".

## Qué debería pasar
Un mensaje que diga que ese día ya es festivo.

## Pistas
Caso `add-f` (945): no trata el código `23505`, como sí hace `guardarClase()` (797). La restricción se supone en el simulador; falta confirmarla en la tabla real.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: `add-f` no trataba el código `23505` y mostraba el mensaje de la base de datos. Cambio: con ese código avisa "That day is already a holiday"; los demás errores se muestran como antes. Comprobado: el caso de la ficha (dos veces, conserva lo escrito), cambiar la fecha y volver a pulsar `Add` (se añade), otro error distinto y pasar a otra pestaña antes de la respuesta. Sin errores en la consola. Sin confirmar en el Supabase real que la tabla `festivos` impida repetir la fecha: si no lo impide, este aviso no saldría y el festivo se añadiría dos veces.
- 2026-12-30 revisor: verificado. Sale "That day is already a holiday" y se conserva lo escrito; con otra fecha se añade. Que la tabla real impida repetir la fecha sigue sin comprobar.
