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
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const here = dirname(fileURLToPath(import.meta.url));
const entries = readdirSync(here)
  .filter((name) => name.endsWith("-seeds.json"))
  .flatMap((name) => JSON.parse(readFileSync(join(here, name), "utf8")));

// Several seed files can describe the same target (links, then details).
// Merge them into one record per key before writing.
const mergeFields = [
  "links", "sources", "gallery", "accommodation", "facilities", "dining",
  "access", "contact", "sustainability", "transport", "visitorInfo", "businesses",
  "facts",
];

// A fact backed by an official source outranks an unverified duplicate, so a
// later seed file can add research without erasing what was already verified.
const factRank = {
  verified: 4,
  third_party: 3,
  needs_verification: 2,
  not_found: 1,
  not_applicable: 0,
};
const byKey = new Map();
for (const entry of entries) {
  const current = byKey.get(entry.key);
  if (!current) {
    byKey.set(entry.key, entry);
    continue;
  }
  const profile = { ...current.profile, ...entry.profile };
  for (const field of mergeFields) {
    const a = current.profile[field] ?? [];
    const b = entry.profile[field] ?? [];
    if (!Array.isArray(a) && !Array.isArray(b)) continue;
    const combined = [...a, ...b];
    if (field === "links") {
      const links = new Map();
      for (const link of combined) {
        const previous = links.get(link.href);
        links.set(link.href, { ...previous, ...link, verified: Boolean(previous?.verified || link.verified) });
      }
      profile[field] = [...links.values()];
    } else if (field === "facts") {
      const facts = new Map();
      for (const fact of combined) {
        const key = `${fact.group}::${fact.label}`;
        const previous = facts.get(key);
        if (!previous || (factRank[fact.status] ?? 0) > (factRank[previous.status] ?? 0)) {
          facts.set(key, fact);
        }
      }
      profile[field] = [...facts.values()];
    } else if (field === "sources") {
      const sources = new Map();
      for (const source of combined) {
        const previous = sources.get(source.href);
        sources.set(source.href, {
          ...previous,
          ...source,
          checked: source.checked ?? previous?.checked ?? null,
        });
      }
      profile[field] = [...sources.values()];
    } else {
      const unique = new Map(combined.map((item) => [JSON.stringify(item), item]));
      profile[field] = [...unique.values()];
    }
  }
  if (!profile.lastVerified) profile.lastVerified = current.profile.lastVerified ?? null;
  byKey.set(entry.key, { key: entry.key, profile });
}
const seeds = [...byKey.values()];

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is required (set it in .env).");
  process.exit(1);
}

const client = new pg.Client({ connectionString });
await client.connect();

const refresh = process.argv.includes("--refresh");
let inserted = 0;
let kept = 0;
try {
  for (const seed of seeds) {
    const result = await client.query(
      refresh
        ? `insert into site_content (key, content, updated_by, updated_at)
           values ($1, $2::jsonb, 'editorial-seed', now())
           on conflict (key) do update
             set content = excluded.content, updated_by = 'editorial-seed', updated_at = now()
             where site_content.updated_by = 'editorial-seed'`
        : `insert into site_content (key, content, updated_by, updated_at)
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
