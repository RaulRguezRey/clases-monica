---
id: P-001
titulo: Que el alumno llegue a los deberes de su última clase nada más entrar
estado: propuesta
para: alumnos
esfuerzo: bajo
supabase: no
fecha: 2026-12-30
---

## Situación
Ana tuvo clase el lunes y Mónica le dejó dos recursos en Homework. El martes entra para hacerlos. La web abre su próxima clase, la del lunes siguiente, y solo dice "Your class is being prepared". Los deberes siguen en la clase anterior, pero nada lo indica: tiene que acordarse de la fecha y buscarla en el calendario. Si ha cambiado el mes, el punto de esa clase puede no estar siquiera a la vista.

Comprobado con `ana`: entrar con `?reset&ahora=2026-11-30T17:20`, y después con `?ahora=2026-12-01T18:00`. A `leo` le pasa lo mismo.

## Propuesta
Debajo de "Your class is being prepared" y de "No class on this day" aparece un bloque "Homework from your last class", con la fecha y los recursos de Homework, que se abren desde ahí.

**Versión mínima útil:** un botón "Go to your last class (Mon 30 Nov)" en esos dos avisos, que selecciona ese día.

## Qué hay que cambiar
- Supabase: nada. No se guardan datos nuevos.
- `index.html`: al entrar un alumno (`start()`), pedir también su última clase ya publicada, y mostrar el botón en los dos avisos de `renderAlumno()`. El botón hace lo mismo que pulsar ese día en el calendario.
- Para la versión completa, `recursoDe()` tiene que encontrar también los recursos de esa clase, que puede no estar entre las cargadas.

## Riesgos y dudas
- "Última clase" debe ser la última publicada: el mismo día, antes de las 16:00, es la anterior.
- Si el alumno estudia en la propia clase y no tiene deberes, el botón le sirve igual para repasar la lección.
- La versión completa solo ayuda si Mónica usa la sección Homework.
- El simulador no ordena de más reciente a más antiguo. Hay que ampliarlo, o pedir un intervalo de fechas y quedarse con la última.

## Historial
- 2026-12-30 proponedor: creada.
