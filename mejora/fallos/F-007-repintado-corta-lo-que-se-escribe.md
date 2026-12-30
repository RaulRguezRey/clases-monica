---
id: F-007
titulo: 'Al terminar una petición, la pantalla se repinta y corta lo que Mónica está escribiendo'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&retardo=1200`, usuario `profe`, 1280x800.
2. Pulsa `Regenerate now` en la clase de Ana y, 3 segundos después, escribe `Animals, colours and numbers` en la pauta de Leo.
3. Aparte, en `Students`: cambia el nivel de Ana y escribe enseguida `+ kid` en el de Eva.

## Qué pasa
La pauta de Leo queda vacía en pantalla y se guarda cortada (`Animals,`). El nivel de Eva se queda en `+ ki`. El campo pierde el foco y el resto de teclas se pierde.

## Qué debería pasar
Terminar una petición no altera los campos que se están editando.

## Pistas
`generarAhora()` (683) llama a `render()`, y el evento `change` de `otherPanel` (971) a `renderAlumnos()`. La generación real tarda alrededor de un minuto, así que es fácil estar escribiendo.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: al llegar una respuesta se sustituía el panel entero, con el campo que tenía el foco. Cambio: `pintar()` cambia lo que rodea al campo con foco y deja el campo en su sitio (clases del día, `Schedule` y `Students`); si el campo ya no está en lo nuevo, antes guarda lo escrito. `refrescar()` no repinta otra pestaña ni el editor cuando acaba una generación, un borrado o un cambio de mes. `borradores` conserva la pauta escrita hasta que consta como guardada, y `loadMonth()` no la sustituye por la anterior si se guardó durante la carga. En `Students` se cambia solo el color de la fila. El mismo error estaba en `Schedule` (`+ Add day` borraba el festivo a medio escribir). Comprobado con los dos casos de la ficha y además: escribir en la pauta de la clase que se genera, borrar otra clase, cambiar de mes, día o pestaña con carga lenta, editor abierto y guardado de pauta más lento que la generación. Sin errores en la consola. No se ha probado en Safari de iPad.
- 2026-12-30 revisor: verificado. La pauta de Leo y el nivel de Eva se guardan enteros y el campo no pierde el foco, a 1280x800 y 390x844. Tampoco se corta lo escrito al borrar otra clase, al cambiar de mes ni con `+ Add day` (festivo a medias).
