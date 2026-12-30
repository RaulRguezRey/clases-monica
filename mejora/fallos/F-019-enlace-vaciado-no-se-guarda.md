---
id: F-019
titulo: 'Al vaciar el nombre y la URL de un recurso existente, el cambio se ignora'
estado: verificado
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800.
2. Edita la clase de Ana, borra el nombre y la URL de `Extra practice` y guarda.

## Qué pasa
Se guarda sin avisos, pero el recurso sigue con el nombre y la URL anteriores.

## Qué debería pasar
Se elimina el recurso o se avisa.

## Pistas
`guardarClase()` (777): el `continue` para filas vacías también se salta las que ya tienen `id`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: `guardarClase()` se saltaba todas las filas vacías, también las de recursos ya guardados. Cambio: si uno de esos recursos se queda sin nombre, URL ni archivo, no se guarda nada y el editor avisa: "One of the saved resources is now empty. Fill it in, or remove it with ✕". Se avisa en vez de borrarlo para que vaciar los campos no elimine un recurso sin querer. Las filas nuevas vacías se siguen saltando, y una URL con solo espacios cuenta ahora como vacía. Pasaba también al cambiar el tipo de un recurso y borrar su nombre, corregido con lo mismo. Comprobado: vaciar y guardar (no hace ninguna petición y se conserva lo escrito), quitarlo con la ✕, rellenarlo, cancelar (sigue el original), borrar solo el nombre (se usa el del tipo o el del archivo, como antes) y dejar vacía una fila nueva. Sin errores en la consola.
- 2026-12-30 revisor: verificado. Al vaciar nombre y URL sale el aviso, no se hace ninguna petición y se conserva la fila. Después, quitarla con la ✕ o rellenarla se guarda bien, y una fila nueva vacía se ignora.
