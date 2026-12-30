-- Solo lectura. Estructura, índices, tamaños y tareas programadas; no lee datos de alumnos.
-- Guarda el resultado en supabase/exportado/backend.json
select jsonb_pretty(jsonb_build_object(
  'version', version(),
  'zona_horaria', current_setting('TimeZone'),
  'extensiones', (select jsonb_agg(jsonb_build_object('nombre', extname, 'version', extversion)) from pg_extension),
  'columnas', (
    select jsonb_agg(jsonb_build_object('tabla', table_name, 'columna', column_name, 'tipo', data_type,
      'admite_nulos', is_nullable, 'por_defecto', column_default, 'identidad', is_identity) order by table_name, ordinal_position)
    from information_schema.columns where table_schema = 'public'),
  'indices', (
    select jsonb_agg(jsonb_build_object('tabla', i.tablename, 'definicion', i.indexdef, 'usos', s.idx_scan))
    from pg_indexes i left join pg_stat_user_indexes s
      on s.schemaname = i.schemaname and s.relname = i.tablename and s.indexrelname = i.indexname
    where i.schemaname = 'public'),
  'tablas', (
    select jsonb_agg(jsonb_build_object('tabla', relname, 'filas_aprox', n_live_tup, 'filas_muertas', n_dead_tup,
      'bytes', pg_total_relation_size(relid), 'lecturas_completas', seq_scan, 'lecturas_indice', idx_scan))
    from pg_stat_user_tables where schemaname = 'public'),
  'tamano_total', pg_size_pretty(pg_database_size(current_database())),
  -- Sin la orden que ejecuta cada tarea, porque puede llevar claves
  'tareas_programadas', case when to_regclass('cron.job') is not null
    then query_to_xml('select jobname, schedule, active from cron.job', true, false, '')::text end
)) as resultado;
