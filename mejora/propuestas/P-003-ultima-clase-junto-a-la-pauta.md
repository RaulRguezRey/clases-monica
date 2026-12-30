---
id: P-003
titulo: Enseñar lo que se dio en la última clase del alumno al escribir la pauta
estado: propuesta
para: Mónica
esfuerzo: bajo
supabase: no
fecha: 2026-12-30
---

## Situación
Mónica escribe la pauta del lunes para Ana y quiere continuar lo de la semana pasada. Tiene que cambiar de día, mirar el título y volver. Además, la pauta que escribió entonces sigue guardada, pero ya no se ve en ningún sitio: la caja solo aparece en las clases de hoy en adelante y el editor no la incluye.

Comprobado con `profe`: la clase de `ana` del 30 de noviembre muestra su pauta ese día. Con `?ahora=2026-12-01T18:00`, la misma clase ya no la enseña, ni en la tarjeta ni en Edit.

## Propuesta
Sobre la caja de la pauta, una línea con la clase anterior de ese alumno: "Last class, Mon 30 Nov: Past simple review. Plan: Past simple + speaking". Al desplegarla se ven las tres o cuatro anteriores.

**Versión mínima útil:** mostrar la pauta, solo para leer, en las clases pasadas. La línea con la clase anterior sería el siguiente paso y es donde está casi todo el ahorro.

## Qué hay que cambiar
- Supabase: nada. No se guardan datos nuevos; se muestran a Mónica textos que ella ya escribió.
- `index.html`, versión mínima: `renderAdminDia()`, que ya tiene la pauta cargada.
- Para la línea de la clase anterior: una consulta de las clases de esos alumnos en las semanas previas, al abrir el día, y pintarla en `planBox()`. No vale mirar solo las clases cargadas, porque la anterior puede quedar fuera del mes visible.

## Riesgos y dudas
- Las clases creadas desde el horario se llaman "Class". No se sabe si `generar-clase` les cambia el título; si no lo hace, la pauta es el dato útil.
- La consulta no debe retrasar la pantalla ni cortar lo que Mónica esté escribiendo: se pinta con `pintar()`.
- La pauta debe seguir siendo solo para Mónica. El alumno no la recibe hoy y esto no lo cambia.

## Historial
- 2026-12-30 proponedor: creada.
