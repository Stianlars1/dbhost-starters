import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { sql } from "drizzle-orm";

async function exercise(tx) {
  const [target] = (await tx.execute(sql`SELECT CASE WHEN EXISTS (
  SELECT 1 FROM pg_class AS t
  JOIN pg_constraint AS k ON k.conrelid = t.oid
  WHERE t.oid = to_regclass('public.dbhost_demo_projects')
    AND t.relkind = 'r' AND t.relnatts = 3
    AND NOT t.relhastriggers AND NOT t.relhasrules AND NOT t.relrowsecurity
    AND ARRAY(
      SELECT a.attname || ':' || format_type(a.atttypid, a.atttypmod) || ':'
             || coalesce(pg_get_expr(d.adbin, d.adrelid), '')
      FROM pg_attribute AS a
      LEFT JOIN pg_attrdef AS d ON d.adrelid = t.oid AND d.adnum = a.attnum
      WHERE a.attrelid = t.oid AND a.attnum > 0 AND a.attnotnull
      ORDER BY a.attnum
    ) = ARRAY['id:uuid:gen_random_uuid()', 'name:text:', 'created_at:timestamp with time zone:now()']
    AND k.contype = 'p' AND k.conname = 'dbhost_demo_v1'
    AND current_user ~ '^dbr_[0-9a-f]{32}_run$'
    AND pg_get_userbyid(t.relowner) = regexp_replace(current_user, '_run$', '_own')
    AND NOT EXISTS (
      SELECT 1 FROM pg_class AS other JOIN pg_namespace AS n ON other.relnamespace = n.oid
      WHERE n.nspname !~ '^pg_' AND n.nspname <> 'information_schema'
        AND other.relkind IN ('r', 'p', 'v', 'm', 'f') AND other.oid <> t.oid
    )
) THEN NOT EXISTS (SELECT 1 FROM public.dbhost_demo_projects) ELSE false END AS ready`)).rows;
  if (!target.ready) throw new Error("Wrong target");

  const name = "DBHost sample project";
  const [project] = (await tx.execute(sql`INSERT INTO public.dbhost_demo_projects (name)
    SELECT ${name}::text WHERE NOT EXISTS (SELECT 1 FROM public.dbhost_demo_projects) RETURNING id`)).rows;
  if (!project) throw new Error("Expected an empty tutorial table");
  const { id } = project;
  const [stored] = (await tx.execute(sql`SELECT name FROM public.dbhost_demo_projects WHERE id = ${id}::uuid`)).rows;
  if (stored?.name !== name) throw new Error("Unexpected result");
}

async function run(db) {
  // Throwing from the transaction callback requests rollback.
  const rollback = new Error("End tutorial");
  try {
    await db.transaction(async (tx) => {
      await exercise(tx);
      throw rollback;
    });
  } catch (error) {
    if (error !== rollback) throw error;
  }
}

if (process.argv.length !== 3 || process.argv[2] !== "--confirm-tutorial") {
  console.log("Dry run. No database connection opened.");
  console.log("On a new tutorial database only, review demo.sql and run it once as Owner.");
  console.log("To insert, read back and roll back one sample project as Runtime, run:");
  console.log("npm run demo -- --confirm-tutorial");
  if (process.argv.length !== 2) process.exitCode = 1;
} else {
  try {
    const { DATABASE_URL } = parseEnv(readFileSync(".env.local", "utf8"));
    if (!DATABASE_URL || (process.env.DATABASE_URL && process.env.DATABASE_URL !== DATABASE_URL)) {
      throw new Error("Check .env.local");
    }
    process.env.DATABASE_URL = DATABASE_URL;
    const { db, close } = await import("./app/database.mjs");
    try {
      await run(db);
    } finally {
      await close();
    }
    console.log("Read back DBHost sample project by its generated ID. Rolled back the row.");
  } catch {
    // Driver errors can contain private connection details.
    console.error("Demo stopped. Check the pooled Runtime URL in .env.local, verify-full TLS and the empty tutorial database prepared with demo.sql. See README.md.");
    process.exitCode = 1;
  }
}
