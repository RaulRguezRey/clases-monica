---
id: F-021
titulo: 'Al añadir un festivo incompleto se borra lo que se había escrito'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800, pestaña `Schedule`.
2. Escribe `Easter` como nombre, sin fecha, y pulsa `Add`.

## Qué pasa
Sale "Date and name are required" y el nombre desaparece.

## Qué debería pasar
El aviso conserva lo escrito.

## Pistas
Caso `add-f` (944): `renderSchedule()` repinta los campos vacíos.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: el aviso se mostraba repintando toda la pestaña, con los campos vacíos. Cambio: solo se escribe el aviso, sin repintar, y se quita al volver a pulsar `Add` con todo relleno. Comprobado: sin fecha (dos veces), sin nombre, con la fecha a medio teclear (también se conserva) y al completar los datos después (se añade y los campos quedan vacíos). Sin errores en la consola. Ningún otro aviso de `Schedule` se muestra así.
- 2026-12-30 revisor: verificado. Avisa y conserva el nombre, o la fecha si falta el nombre; al completarlo se añade y los campos se vacían.
