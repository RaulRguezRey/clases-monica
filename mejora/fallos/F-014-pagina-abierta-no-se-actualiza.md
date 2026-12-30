---
id: F-014
titulo: 'Con la página abierta, los materiales no aparecen a las 16:00 y "hoy" se queda en el día anterior'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T15:59:56`, usuario `ana`, 1280x800. Espera 6 segundos sin tocar nada.
2. `http://localhost:4173/?reset&ahora=2026-11-30T23:59:56`, usuario `profe`. Espera 6 segundos y pulsa `Irregular verbs` y `Classes`.

## Qué pasa
1. Sigue "Your class is being prepared" pasadas las 16:00.
2. Ya es 1 de diciembre, pero el calendario marca el 30 como hoy, incluso al cambiar de pestaña.

## Qué debería pasar
A las 16:00, o al volver a la página, se muestran los materiales. "Hoy" es el día actual.

## Pistas
`renderAlumno()` (630) solo se ejecuta al pulsar algo. `todayIso` (476) se calcula una vez, al cargar. Por el código, pulsar el día tampoco recarga los datos: una lección generada después de abrir la página no saldría hasta recargar (no reproducido).

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: `todayIso` se calculaba una sola vez y nada repintaba ni recargaba sin pulsar algo. Cambio: `hoy()` se calcula en cada uso. `ponerAlDia()` recarga el calendario y repinta al volver a la página y, con una comprobación por minuto, al empezar otro día, a las 14:01 y a las 16:00 de Madrid. No lo hace con el editor, la presentación o el visor abiertos, en otra pestaña ni mientras se escribe una pauta: queda pendiente y se reintenta cada minuto. Si falla la recarga, repinta con lo que tiene, sin aviso, y reintenta. Una pauta sin guardar sigue visible aunque su clase ya sea de ayer. Comprobado: los dos casos de la ficha, una lección generada después de abrir la página (con `profe` al volver y con `ana` a las 16:00), volver antes de las 16:00 (no muestra materiales), pauta a medio escribir, editor, presentación y visor abiertos, sin red y con la sesión cerrada. Sin errores nuevos en la consola. La vuelta a la página se ha simulado con el evento `visibilitychange`; no se ha probado en Safari de iPad.
- 2026-12-30 revisor: verificado. Los materiales aparecen solos a las 16:00 de Madrid y antes siguen ocultos, también al volver a la página, con el dispositivo en Madrid, Canarias, Nueva York y Tokio. A medianoche, hoy pasa al 1 de diciembre sin tocar nada. El refresco no interrumpe el editor, la pauta, el visor, la presentación ni el buscador de verbos. Volver a la página se ha simulado con `visibilitychange`.
