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

/**
 * Officially sourced links from the December 2026 web research. `verified`
 * means the URL responded in a script check or was confirmed in the real
 * browser; everything else is kept for editorial review but hidden publicly.
 */
const RESEARCHED = {
  "puerto-princesa": [
    { label: "Puerto Princesa Tourism", href: "https://puertoprincesa.ph/tourism/", kind: "website", verified: true },
    { label: "Puerto Princesa Tourism · Facebook", href: "https://www.facebook.com/ppctourism/", kind: "facebook", verified: true },
  ],
  taytay: [
    { label: "Municipality of Taytay", href: "https://taytaypalawan.gov.ph/", kind: "website", verified: true },
    { label: "Visit Taytay Palawan Tourism · Facebook", href: "https://www.facebook.com/VisitTaytayPalawanTourism/", kind: "facebook", verified: false },
  ],
  "san-vicente": [
    { label: "San Vicente Tourism", href: "https://sanvicentepalawan.gov.ph/tourism/", kind: "website", verified: true },
    { label: "San Vicente Tourism Office · Facebook", href: "https://www.facebook.com/omtsvp/", kind: "facebook", verified: true },
  ],
  "port-barton": [
    { label: "San Vicente Tourism (covers Port Barton)", href: "https://sanvicentepalawan.gov.ph/tourism/", kind: "website", verified: true },
  ],
  "el-nido": [
    { label: "El Nido Municipal Tourism Office", href: "https://www.elnidoofficial.com/", kind: "website", verified: true },
    { label: "LGU El Nido · Facebook", href: "https://www.facebook.com/LGU.ElNido/", kind: "facebook", verified: false },
  ],
  linapacan: [
    { label: "LGU Linapacan", href: "https://elgu-linapacan-palawan-news.e.gov.ph/home", kind: "website", verified: false },
    { label: "Linapacan Tourism · Facebook", href: "https://www.facebook.com/LinapacanTourismOfficialPage/", kind: "facebook", verified: false },
  ],
  coron: [
    { label: "Coron Tourism Office", href: "https://coron.gov.ph/coron-tourism/", kind: "website", verified: true },
    { label: "LGU Coron Tourism Office · Facebook", href: "https://www.facebook.com/p/LGU-CORON-Tourism-Office-100075763701712/", kind: "facebook", verified: false },
  ],
  balabac: [
    { label: "Province of Palawan · Balabac", href: "https://palawan.gov.ph/balabac/", kind: "website", verified: false },
    { label: "Municipality of Balabac · Facebook", href: "https://www.facebook.com/100069342364046/", kind: "facebook", verified: false },
  ],
  "cuyo-archipelago": [
    { label: "Province of Palawan · Cuyo", href: "https://palawan.gov.ph/cuyo/", kind: "website", verified: false },
    { label: "Cuyo Turismo · Facebook", href: "https://www.facebook.com/CuyoTurismo/", kind: "facebook", verified: false },
  ],
};

function withResearched(entry) {
  const extra = RESEARCHED[entry.profile.slug] ?? [];
  const links = [...entry.profile.links];
  for (const link of extra) {
    if (!links.some((existing) => existing.href === link.href)) links.push(link);
  }
  return {
    ...entry,
    profile: {
      ...entry.profile,
      links,
      lastVerified: links.some((link) => link.verified) ? today : entry.profile.lastVerified,
    },
  };
}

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

const merged = [...curated, ...records.filter((record) => !curatedKeys.has(record.key))].map(withResearched);
writeFileSync(seedsPath, JSON.stringify(merged, null, 2) + "\n");
console.log(report.join("\n"));
console.log(`\n${merged.length} destination records written (${curated.length} curated preserved).`);
