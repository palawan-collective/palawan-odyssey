import { neon, neonConfig } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";

/**
 * Postgres over Neon's serverless HTTP driver: no TCP pool to manage, and the
 * same code runs under Node during local development and on Cloudflare Workers.
 *
 * The client is created lazily on first query so the Worker can boot (and the
 * deployment can be validated) before DATABASE_URL is attached as a secret.
 */
let cached: NeonHttpDatabase | undefined;

const baseFetch = globalThis.fetch.bind(globalThis);

/**
 * Neon's HTTP endpoint occasionally drops a connection (observed locally as
 * `NeonDbError: Error connecting to database: TypeError: fetch failed`).
 * Retry read-only statements with a short backoff; never retry writes, which
 * could be applied twice.
 */
function isReadOnly(init?: RequestInit): boolean {
  try {
    const body = typeof init?.body === "string" ? JSON.parse(init.body) : null;
    if (Array.isArray(body) || typeof body?.query !== "string") return false;
    const statement = body.query.trim().toLowerCase();
    return ["select", "with", "show", "explain"].some((prefix) => statement.startsWith(prefix));
  } catch {
    return false;
  }
}

neonConfig.fetchFunction = async (input: RequestInfo | URL, init?: RequestInit) => {
  const attempts = isReadOnly(init) ? 3 : 1;
  for (let attempt = 0; ; attempt += 1) {
    try {
      const response = await baseFetch(input, init);
      if (response.status < 500 || attempt === attempts - 1) return response;
    } catch (error) {
      if (attempt === attempts - 1) throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, 200 * 2 ** attempt));
  }
};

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
