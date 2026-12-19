/**
 * Seeds researched destination-card and retreat-profile records into the
 * `site_content` table.
 *
 * Existing records are never overwritten (`ON CONFLICT DO NOTHING`), so admin
 * edits always win. To re-seed a record, reset it in the admin first.
 *
 * Usage: npm run seed:profiles
 */
import "dotenv/config";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const here = dirname(fileURLToPath(import.meta.url));
const seeds = ["profile-seeds.json", "retreat-profile-seeds.json"]
  .map((name) => join(here, name))
  .filter((path) => existsSync(path))
  .flatMap((path) => JSON.parse(readFileSync(path, "utf8")));

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is required (set it in .env).");
  process.exit(1);
}

const client = new pg.Client({ connectionString });
await client.connect();

let inserted = 0;
let kept = 0;
try {
  for (const seed of seeds) {
    const result = await client.query(
      `insert into site_content (key, content, updated_by, updated_at)
       values ($1, $2::jsonb, 'editorial-seed', now())
       on conflict (key) do nothing`,
      [seed.key, JSON.stringify(seed.profile)],
    );
    if (result.rowCount === 1) {
      inserted += 1;
      console.log(`inserted      ${seed.key}`);
    } else {
      kept += 1;
      console.log(`kept existing ${seed.key}`);
    }
  }
} finally {
  await client.end();
}

console.log(`\n${inserted} inserted, ${kept} already present.`);
