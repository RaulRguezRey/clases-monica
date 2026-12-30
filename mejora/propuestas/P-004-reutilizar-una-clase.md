---
id: P-004
titulo: Copiar los recursos de una clase a la de otro alumno
estado: propuesta
para: Mónica
esfuerzo: medio
supabase: no
fecha: 2026-12-30
---

## Situación
Mónica tiene dos alumnos de nivel parecido y quiere darles lo mismo. Para la segunda clase tiene que volver a subir cada PDF y a escribir cada nombre y enlace. La lección interactiva no se puede pasar: hay que generarla otra vez y saldrá distinta. En el editor solo se puede añadir "Lesson (sample)", que es siempre la misma lección de ejemplo.

## Propuesta
En el editor de la clase de destino, un botón "Copy from another class". Mónica elige la clase de origen y sus recursos se añaden a la lista, sin guardar todavía. Quita lo que no quiera y pulsa Save class.

**Versión mínima útil:** elegir entre las clases del mes que se ve y copiar solo la lección interactiva y los recursos con enlace. Los archivos vendrían después.

## Qué hay que cambiar
- Supabase: nada en la versión mínima. No se guardan datos personales nuevos.
- `index.html`: el selector en `renderEditor()` y copiar los recursos sin su `id` a la clase que se edita. `guardarClase()` ya crea los que no tienen `id`, incluido el contenido de la lección.
- Para los archivos, las dos clases apuntarían al mismo. `borrarSinUsar()` ya evita borrar un archivo que otra clase usa.

## Riesgos y dudas
- Archivos: se guardan en una carpeta con el número de la clase de origen. Si el permiso de `recursos` depende de esa carpeta, el segundo alumno no podría abrirlos. Hay que mirar la política exportada antes de incluirlos; si es así, haría falta un cambio en Supabase o subir una copia del archivo.
- Si la clase de destino tiene una pauta pendiente, la generación de las 14:00 podría sustituir la lección copiada. Hay que comprobarlo en `generar-clase`.
- Si la de destino ya tiene una lección, hay que avisar: la tarjeta de Mónica solo abre la primera.
- Falta saber con qué frecuencia repite clases. Si es raro, no compensa.

## Historial
- 2026-12-30 proponedor: creada.
