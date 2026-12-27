const connectionString = process.env.DATABASE_URL;
if (!connectionString || new URL(connectionString).searchParams.get("sslmode") !== "verify-full") {
  throw new Error("Use a pooled PostgreSQL URL with sslmode=verify-full");
}

import pg from "pg";
export const db = new pg.Pool({ connectionString, max: 1, connectionTimeoutMillis: 8000 });
export async function check() {
  const { rows } = await db.query("SELECT 1 AS connected");
  return rows[0].connected;
}
export const close = () => db.end();