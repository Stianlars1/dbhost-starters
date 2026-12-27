import { connection } from "next/server";

export default async function Home() {
  await connection();
  let message = "Set DATABASE_URL in .env.local and restart the app.";
  let ok = false;
  if (process.env.DATABASE_URL) {
    try {
      const { check } = await import("./database.mjs");
      ok = await check() === 1;
      message = ok ? "Your first query returned 1." : "Unexpected query result.";
    } catch {
      message = "Check your pooled URL, TLS, database status and IP allowlist.";
    }
  }
  return <main>
    <p>DBHost / PostgreSQL</p>
    <h1>{ok ? "Connected" : "Connection check"}</h1>
    <p>{message}</p>
    <pre>SELECT 1 AS connected</pre>
    <a href="/">Run again →</a>
    {ok && <p>To try a sample write on a new tutorial database, see README.md.</p>}
  </main>;
}