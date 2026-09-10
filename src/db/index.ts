import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export const isPostgresConfigured = !!(
  process.env.DATABASE_URL &&
  !process.env.DATABASE_URL.includes("dummy") &&
  !process.env.DATABASE_URL.includes("ep-dummy")
);

const sql = isPostgresConfigured
  ? neon(process.env.DATABASE_URL!)
  : neon("postgresql://dummy:dummy@ep-dummy.neon.tech/neondb");

export const db = drizzle(sql, { schema });
export * from "./schema";
