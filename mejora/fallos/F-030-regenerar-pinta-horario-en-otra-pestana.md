---
id: F-030
titulo: 'Al terminar de regenerar las clases, el horario aparece dentro de otra pestaña'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&retardo=500`, usuario `profe`, 1280x800, pestaña `Schedule`.
2. Pulsa `Regenerate future classes` y pasa enseguida a `Students`.

## Qué pasa
La pestaña activa es `Students`, pero el contenido es "Weekly schedule".

## Qué debería pasar
Cada pestaña muestra su contenido, termine cuando termine la petición.

## Pistas
El caso `regen` llama a `renderSchedule()` sin mirar qué pestaña está abierta. Revisar si `add-f`, `del-f`, `del-h` y los demás casos de `otherPanel` hacen lo mismo.

## Historial
- 2026-12-30 director: abierto. Lo encontró y reprodujo el corrector al arreglar F-012; ya pasaba antes.
- 2026-12-30 corrector: corregido. Causa: los botones de `Schedule` llamaban a `renderSchedule()` al terminar sin mirar qué pestaña estaba abierta. Pasaba en los cinco: `regen`, `add-h`, `del-h`, `add-f` y `del-f`. Cambio: solo repintan si la pestaña sigue siendo `Schedule`; el resultado de `regen` sale como aviso si se está en otra. Al revisar los demás manejadores apareció otro caso, reproducido: guardar una clase y pasar a `Schedule` borraba el festivo a medio escribir al terminar el guardado. `guardarClase()` y `cancel` usan ahora `refrescar()`, que no toca otra pestaña. El resto ya lo comprobaba. Comprobado con `retardo=400`: los cinco botones cambiando a `Students`, `regen` sin cambiar de pestaña, y guardar y cancelar cambiando de pestaña, sin errores en la consola.
- 2026-12-30 revisor: verificado. Los cinco botones de `Schedule`, pasando a `Students` antes de terminar, dejan `Students` en pantalla, y el resultado de regenerar sale como aviso. Guardar una clase y pasar a `Schedule` no borra el festivo a medio escribir.
