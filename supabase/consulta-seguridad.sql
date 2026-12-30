-- Solo lectura. Describe permisos y funciones; no lee datos de alumnos.
-- Guarda el resultado en supabase/exportado/seguridad.json
select jsonb_pretty(jsonb_build_object(
  'tablas', (
    select jsonb_agg(jsonb_build_object(
      'esquema', n.nspname, 'tabla', c.relname, 'tipo', c.relkind,
      'rls', c.relrowsecurity, 'opciones', c.reloptions, 'permisos', c.relacl::text,
      'columnas', (select jsonb_agg(jsonb_build_object('nombre', a.attname, 'tipo', format_type(a.atttypid, a.atttypmod), 'permisos', a.attacl::text) order by a.attnum)
                   from pg_attribute a where a.attrelid = c.oid and a.attnum > 0 and not a.attisdropped)
    ) order by n.nspname, c.relname)
    from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where c.relkind in ('r', 'p', 'v', 'm')
      and (n.nspname = 'public' or (n.nspname = 'storage' and c.relname in ('objects', 'buckets')))),
  'politicas', (
    select jsonb_agg(to_jsonb(p) order by p.schemaname, p.tablename, p.policyname)
    from pg_policies p where p.schemaname in ('public', 'storage')),
  'funciones', (
    select jsonb_agg(jsonb_build_object(
      'nombre', p.proname, 'argumentos', pg_get_function_identity_arguments(p.oid),
      'security_definer', p.prosecdef, 'configuracion', p.proconfig, 'permisos', p.proacl::text,
      'definicion', pg_get_functiondef(p.oid)) order by p.proname)
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prokind in ('f', 'p')
      and not exists (select 1 from pg_depend d where d.objid = p.oid and d.deptype = 'e')),
  'disparadores', (
    select jsonb_agg(pg_get_triggerdef(t.oid))
    from pg_trigger t join pg_class c on c.oid = t.tgrelid join pg_namespace n on n.oid = c.relnamespace
    where not t.tgisinternal and n.nspname in ('public', 'auth')),
  'restricciones', (
    select jsonb_agg(jsonb_build_object('tabla', c.conrelid::regclass::text, 'definicion', pg_get_constraintdef(c.oid)))
    from pg_constraint c join pg_namespace n on n.oid = c.connamespace
    where n.nspname = 'public' and c.conrelid <> 0),
  'buckets', (select jsonb_agg(to_jsonb(b) - 'owner' - 'owner_id') from storage.buckets b)
)) as resultado;
