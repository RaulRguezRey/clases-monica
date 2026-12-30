---
id: F-011
titulo: 'Si falla la carga de una pestaña o de un mes, la pantalla y el estado dejan de coincidir'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&fallo=horarios`, usuario `profe`, 1280x800.
2. Pulsa `Schedule` (sale el error y sigue en `Classes`) y después un día del calendario.
3. Con alumno: `fallo=verbos_irregulares`, usuario `ana`, pulsa `Irregular verbs` y después un día.
4. Mes: usuario `ana`, script de F-001 haciendo fallar `clases`. Pulsa mes siguiente, quita el fallo y púlsalo otra vez.

## Qué pasa
Pulsar un día abre `Schedule` con "No schedule yet", como si no hubiera horarios. Al alumno le sale "No verbs found". Con el mes, la primera pulsación no cambia nada y la segunda salta de noviembre a enero.

## Qué debería pasar
Si la carga falla, se queda donde estaba y se puede reintentar.

## Pistas
El evento de `adminTabs` (561) cambia `state.tab` y `cambiarMes` (571) cambia `state.month` antes de cargar, y no los devuelven si falla.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: pestaña, mes y día se cambiaban en `state` antes de cargar y nadie los devolvía si fallaba. Cambio: la pestaña cambia cuando han llegado sus datos, y solo si es la última pulsada; `renderCal()` apunta en `pintado` el mes y el día que hay en pantalla, y `loadMonth()` vuelve a ellos si falla. Mientras hay una carga pendiente (`cargando`) el calendario no se repinta con datos de otro mes, y el fallo de una carga ya superada se descarta sin aviso. Pasaba también al pulsar un día de otro mes y al cambiar la fecha en el editor, corregido con lo mismo: el editor conserva la fecha y el texto escritos. Comprobado con el script de F-001: las tres pestañas con carga, mes siguiente, dos meses seguidos fallando el primero o el segundo, día de otro mes, fecha del editor, `Cancel` con la carga pendiente, dos pestañas seguidas y fallo al entrar, reintentando después de cada uno. Repetidas todas las pruebas de F-001 a F-006, F-009, F-012 y F-029; en la consola solo salen los fallos provocados.
- 2026-12-30 revisor: verificado. Tras fallar `Schedule`, los verbos, el mes o un día de otro mes, pantalla y estado coinciden, y el reintento avanza un solo mes. También con dos meses seguidos fallando el segundo, y con dos pestañas seguidas.
