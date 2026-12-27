const connectionString = process.env.DATABASE_URL;
if (!connectionString || new URL(connectionString).searchParams.get("sslmode") !== "verify-full") {
  throw new Error("Use a pooled PostgreSQL URL with sslmode=verify-full");
}

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
const adapter = new PrismaPg({ connectionString, max: 1, connectionTimeoutMillis: 8000 });
export const db = new PrismaClient({ adapter });
export async function check() {
  const rows = await db.$queryRaw`SELECT 1 AS connected`;
  return rows[0].connected;
}
export const close = () => db.$disconnect();