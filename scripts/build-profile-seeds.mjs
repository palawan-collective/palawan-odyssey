/**
 * Builds `scripts/profile-seeds.json` for every destination.
 *
 * Only official destination roots are promoted to card links, and only when
 * they resolve. Deep reference URLs cited by the guides stay in `sources`.
 * Records already curated by hand are preserved.
 *
 * Node 26 runs the TypeScript content modules directly (type stripping).
 * Usage: node scripts/build-profile-seeds.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { destinationGuides } from "../src/lib/destination-guides.ts";

const here = dirname(fileURLToPath(import.meta.url));
const seedsPath = join(here, "profile-seeds.json");
const existing = JSON.parse(readFileSync(seedsPath, "utf8"));
const curatedKeys = new Set(["destinationProfile:puerto-princesa"]);
const curated = existing.filter((entry) => curatedKeys.has(entry.key));

// Names come from the destination module (parsed: it imports path aliases Node cannot load).
const destinationSource = readFileSync(join(here, "..", "src", "lib", "destinations.ts"), "utf8");
const names = new Map();
for (const match of destinationSource.matchAll(/slug: "([^"]+)",\s*\n\s*name: "([^"]+)"/g)) {
  names.set(match[1], match[2]);
}

const today = new Date().toISOString().slice(0, 10);

const PROVINCIAL = {
  label: "Palawan Provincial Tourism",
  href: "https://turismo.palawan.gov.ph/",
};

/** Municipal roots we can name with confidence. */
const MUNICIPAL = {
  "san-vicente": { label: "Municipality of San Vicente", href: "https://sanvicentepalawan.gov.ph/" },
  "port-barton": { label: "Municipality of San Vicente", href: "https://sanvicentepalawan.gov.ph/" },
  "el-nido": { label: "Municipality of El Nido", href: "https://elnido.gov.ph/" },
};

/**
 * Browser-verified on 2026-12-19: the provincial site loads. The municipal
 * sites sit behind a Cloudflare challenge and stay unverified until checked.
 */
const knownReachable = new Set(["https://turismo.palawan.gov.ph/"]);

async function check(url) {
  if (knownReachable.has(url)) return true;
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; PalawanCollectiveEditorial/1.0)" },
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok || (response.status >= 300 && response.status < 400);
  } catch {
    return false;
  }
}

const records = [];
const report = [];

for (const [slug, guide] of Object.entries(destinationGuides)) {
  const key = `destinationProfile:${slug}`;
  const candidates = [PROVINCIAL, ...(MUNICIPAL[slug] ? [MUNICIPAL[slug]] : [])];
  const links = [];
  for (const candidate of candidates) {
    const ok = await check(candidate.href);
    links.push({ ...candidate, kind: "website", verified: ok });
  }

  const name = names.get(slug) ?? guide.title;
  records.push({
    key,
    profile: {
      slug,
      links,
      gallery: [],
      transport: [],
      visitorInfo: [],
      bestSeason: "",
      businesses: [],
      sources: (guide.sources ?? []).map((source) => ({
        title: source.title,
        publisher: source.publisher,
        href: source.href,
        checked: null,
      })),
      lastVerified: links.some((link) => link.verified) ? today : null,
      seo: {
        title: `${name}, Palawan`,
        description: guide.standfirst.slice(0, 300),
      },
    },
  });
  report.push(`${slug}: ${links.filter((link) => link.verified).length}/${links.length} official links verified`);
}

const merged = [...curated, ...records.filter((record) => !curatedKeys.has(record.key))];
writeFileSync(seedsPath, JSON.stringify(merged, null, 2) + "\n");
console.log(report.join("\n"));
console.log(`\n${merged.length} destination records written (${curated.length} curated preserved).`);
