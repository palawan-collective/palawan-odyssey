import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";

/**
 * Postgres over Neon's serverless HTTP driver: no TCP pool to manage, and the
 * same code runs under Node during local development and on Cloudflare Workers.
 *
 * The client is created lazily on first query so the Worker can boot (and the
 * deployment can be validated) before DATABASE_URL is attached as a secret.
 */
let cached: NeonHttpDatabase | undefined;

function getDb(): NeonHttpDatabase {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }
  cached ??= drizzle(neon(databaseUrl));
  return cached;
}

export const db = new Proxy({} as NeonHttpDatabase, {
  get(_target, property) {
    const real = getDb() as unknown as Record<PropertyKey, unknown>;
    const value = real[property];
    return typeof value === "function" ? value.bind(real) : value;
  },
});
