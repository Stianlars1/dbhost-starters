# Can this Supabase app move to plain Postgres?

![Glass blocks crossing an emerald bridge](https://dbhost.app/media/guides/supabase.webp)

[Read the illustrated guide on DBHost](https://dbhost.app/guides/supabase-to-postgres?utm_source=github&utm_medium=referral&utm_campaign=guides)

An inactive project and an unwanted platform dependency are two different problems. Start by restoring the project in Supabase if you need a live source for an export. If your app relies on managed sign-in or object storage, keeping the project there can be the simpler answer.

## Check the application first

Look at imports and actual calls in non-secret project files. A Prisma client using a server-side connection string is a promising starting point. Calls to Supabase Auth, Storage, Realtime, Edge Functions or PostgREST need a plan for those services. Moving SQL tables alone will not move sessions, buckets or functions running outside Postgres.

## Check the schema before a dump

In your own restored source, these read-only queries list extension names and foreign keys from public tables to other schemas. Review the results privately.

```sql
SELECT extname FROM pg_extension ORDER BY extname;

SELECT source.relname AS source_table,
       target_ns.nspname AS referenced_schema,
       target.relname AS referenced_table
FROM pg_constraint AS fk
JOIN pg_class AS source ON source.oid = fk.conrelid
JOIN pg_class AS target ON target.oid = fk.confrelid
JOIN pg_namespace AS target_ns ON target_ns.oid = target.relnamespace
WHERE fk.contype = 'f'
  AND source.relnamespace = 'public'::regnamespace
  AND target_ns.nspname <> 'public'
ORDER BY 1, 2, 3;
```

A reference to `auth.users` means the target needs an identity plan. Review policies, views, triggers, custom functions and grants even if the query returns nothing. Check the [supported extensions](https://docs.dbhost.app/guides/postgres-extensions). An application using pgvector will not fit current shared DBHost plans.

## Decide before switching traffic

Follow the [reviewed migration procedure](https://docs.dbhost.app/guides/move-from-paused-supabase) on a new, empty target. Validate row counts, access rules and a representative app operation. Plan a final write freeze and a rollback path before switching the application. Retain the original until recovery and cutover have been verified.

[Compare the plans](https://dbhost.app/compare/supabase?utm_source=github&utm_medium=referral&utm_campaign=supabase). DBHost Free can also pause inactive databases. Check the production policy when continuous availability is the reason for moving.
