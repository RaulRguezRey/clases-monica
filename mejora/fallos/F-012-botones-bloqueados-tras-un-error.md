---
id: F-012
titulo: 'Tras un error, los botones se quedan bloqueados en "Working…", "Generating…" o "Sure?"'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&fallo=rpc`, usuario `profe`, 1280x800: `Schedule` y `Regenerate future classes`.
2. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&fallo=pautas`: `Regenerate now` en la clase de Ana.
3. Con el script de F-001, haz fallar el `delete` de `clases` y borra una clase.

## Qué pasa
Pasados los 4 segundos del aviso, el botón sigue desactivado con el texto de espera y parece que aún trabaja. Para reintentar hay que cambiar de pantalla.

## Qué debería pasar
El botón vuelve a su estado normal para poder reintentar.

## Pistas
Casos `regen` (951) y `del` (827), y `generarAhora()` (678-680): desactivan el botón y, si hay error, `run()` solo muestra el aviso.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: los botones se desactivaban contando con que el repintado posterior los sustituyera, y con un error no hay repintado. Cambio: `ocupado()` desactiva el botón durante la petición y lo restaura siempre al acabar. Lo usan `regen`, `del` (vuelve a `Delete` y pide confirmar otra vez; mientras borra pone "Deleting…"), `generarAhora()` (que también restaura el texto de estado) y `loginBtn`, que tenía el mismo punto débil si la petición lanzaba un error. `saveBtn` ya quedó resuelto en F-006 y no hay más botones que se desactiven durante una petición. Comprobado con `fallo=rpc`, `fallo=functions`, `fallo=auth` y el script de F-001 (fallan la petición principal y también la recarga posterior) y reintentando después con éxito. Repetidas las pruebas de F-001 a F-004, F-006, F-009 y F-029; en la consola solo salen los fallos provocados. Si falla el guardado de la pauta, el estado vuelve al anterior ("Lesson generated ✓"): eso es F-013.
- 2026-12-30 revisor: verificado. `Regenerate future classes`, `Regenerate now` (fallo de la pauta y de la función), `Delete` y `Log in` vuelven a su texto y quedan activos tras el error. Reintentar funciona en los tres primeros; en `Log in` se ha probado con contraseña incorrecta.
