-- Export from the backend database with psql -XAt -v ON_ERROR_STOP=1 -f scripts/erd_schema.sql
-- The result is assets/erd-schema.json. Only PostgreSQL catalog metadata is used.
WITH tables AS (
  SELECT oid, relname
  FROM pg_class
  WHERE relnamespace = 'public'::regnamespace AND relkind IN ('r', 'p')
), entities AS (
  SELECT t.relname AS name, json_agg(json_build_object(
    'name', a.attname,
    'type', format_type(a.atttypid, a.atttypmod),
    'nullable', NOT a.attnotnull,
    'primary', EXISTS (
      SELECT FROM pg_constraint k WHERE k.conrelid = t.oid AND k.contype = 'p' AND a.attnum = ANY(k.conkey)
    )
  ) ORDER BY a.attnum) AS columns
  FROM tables t JOIN pg_attribute a ON a.attrelid = t.oid
  WHERE a.attnum > 0 AND NOT a.attisdropped
  GROUP BY t.relname
), foreign_keys AS (
  SELECT k.conname AS name, src.relname AS source, dst.relname AS target,
         array_agg(a.attname ORDER BY f.ord) AS "sourceColumns",
         array_agg(b.attname ORDER BY f.ord) AS "targetColumns",
         CASE k.confdeltype WHEN 'a' THEN 'NO ACTION' WHEN 'r' THEN 'RESTRICT'
           WHEN 'c' THEN 'CASCADE' WHEN 'n' THEN 'SET NULL' WHEN 'd' THEN 'SET DEFAULT' END AS "onDelete"
  FROM pg_constraint k
  JOIN tables src ON src.oid = k.conrelid
  JOIN tables dst ON dst.oid = k.confrelid
  CROSS JOIN LATERAL unnest(k.conkey, k.confkey) WITH ORDINALITY f(src_col, dst_col, ord)
  JOIN pg_attribute a ON a.attrelid = k.conrelid AND a.attnum = f.src_col
  JOIN pg_attribute b ON b.attrelid = k.confrelid AND b.attnum = f.dst_col
  WHERE k.contype = 'f'
  GROUP BY k.oid, k.conname, src.relname, dst.relname, k.confdeltype
)
SELECT json_build_object(
  'tables', (SELECT json_agg(entities ORDER BY name) FROM entities),
  'relationships', (SELECT coalesce(json_agg(foreign_keys ORDER BY source, name), '[]') FROM foreign_keys)
);
