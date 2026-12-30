---
id: F-018
titulo: 'Guardar tras borrar el título muestra "Cannot read properties of null (reading ''trim'')"'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800.
2. Edita la clase de Ana, borra el título y guarda.

## Qué pasa
Sale ese error técnico en el aviso, y `TypeError` en la consola.

## Qué debería pasar
"Student, date and title are required", como en una clase nueva.

## Pistas
`onEditorInput()` (852) guarda `null` y `guardarClase()` (760) llama a `d.titulo.trim()`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: el editor guarda `null` al vaciar un campo y `guardarClase()` llamaba a `trim()` sobre ese valor. Cambio: `d.titulo?.trim()`. El tema ya admitía `null` y el nombre de los recursos nunca lo es. Comprobado con el título vacío y con solo espacios (sale "Student, date and title are required"), y guardando después con un título nuevo y el tema vacío, sin errores en la consola.
- 2026-12-30 revisor: verificado. Con el título vacío o solo espacios sale "Student, date and title are required", sin errores en la consola. Con título nuevo y tema vacío se guarda bien.
