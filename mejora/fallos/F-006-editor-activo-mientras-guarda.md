---
id: F-006
titulo: 'Mientras se guarda una clase, Cancel no cancela y lo que se escribe se pierde'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&retardo=1200`, usuario `profe`, 1280x800.
2. Edita la clase de Ana, cambia el título a `NO QUIERO`, pulsa `Save class` y enseguida `Cancel`.
3. Pulsa `Edit` en la clase de Leo y escribe otro título. Espera a que acabe el guardado.
4. Aparte: pulsa `Save class` y cambia el título mientras pone `Saving…`.

## Qué pasa
Tras cancelar, `NO QUIERO` se guarda igualmente. Al terminar, el editor de Leo se cierra solo y su cambio se pierde. En el caso aparte, el título escrito durante el guardado también se pierde.

## Qué debería pasar
El editor queda bloqueado mientras guarda, y el final de un guardado no cierra otra edición.

## Pistas
`guardarClase()` (758-799): solo desactiva `saveBtn` y al final pone `state.editing = null` (794) sin comprobar que sea la misma edición. Se notará más al subir archivos grandes.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: durante el guardado solo se desactivaba `saveBtn`, y al final se cerraba el editor que hubiera abierto. Cambio: `bloquearEditor()` marca la edición con `guardando` y pone `inert` en `clasesView` (editor y calendario, que también cambiaba la fecha), algo atenuado; se desbloquea al acabar, al fallar y al salir de la sesión. Si se cambia de pestaña y se vuelve, el editor sigue en "Saving…"; si el guardado falla estando en otra pestaña, sale también un aviso. Comprobado con el script de F-001, con ratón y teclado: `Cancel`, `Edit` de Leo, día, mes y escribir no hacen nada durante el guardado; tras un fallo se conserva lo escrito, se puede editar y reintentar; salir y volver a entrar a mitad no deja nada bloqueado. Repetidas las pruebas de F-004, sin errores en la consola. `inert` necesita Safari 15.5 o posterior: sin probar en un iPad real.
- 2026-12-30 revisor: verificado. Durante "Saving…" no responden `Cancel`, el calendario ni los campos; al acabar se puede editar la clase de Leo con normalidad. Con fallo desde otra pestaña sale el aviso, se conserva lo escrito y el reintento guarda. Salir a mitad no deja nada bloqueado.
