-- Solo lectura. Las 10 últimas lecciones con el nivel del alumno, sin nombre, usuario ni fecha.
-- Guarda el resultado en supabase/exportado/lecciones.json
select jsonb_pretty(coalesce(jsonb_agg(jsonb_build_object(
  'recurso_id', l.id, 'nivel', l.nivel, 'tema_infantil', l.infantil, 'contenido', l.contenido) order by l.id desc), '[]'::jsonb)) as resultado
from (
  select r.id, r.contenido, p.nivel, p.tema = 'kids' as infantil
  from recursos r join clases c on c.id = r.clase_id join perfiles p on p.id = c.alumno_id
  where r.tipo = 'leccion' order by r.id desc limit 10
) l;
