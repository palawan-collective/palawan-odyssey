import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siteContent } from "@/db/schema";
import { destinations } from "@/lib/destinations";
import { photographs } from "@/lib/images";
import { retreats } from "@/lib/retreats";

/**
 * Editorial profile records for destinations and retreats.
 *
 * The long-form stories live in the content modules (`destination-guides.ts`,
 * `destinations.ts`, `retreats.ts`). This layer holds the curated-card facts
 * that must be verified before they can be shown: official links, galleries,
 * transport notes, visitor information and sources. Values are stored in the
 * existing `site_content` key/value table under `destinationProfile:<slug>` and
 * `retreatProfile:<slug>` so the admin can edit them without code changes.
 */

export type ProfileLinkKind =
  | "website"
  | "facebook"
  | "instagram"
  | "youtube"
  | "tiktok"
  | "x"
  | "pinterest"
  | "email"
  | "phone"
  | "other";

export type ProfileLink = {
  label: string;
  href: string;
  kind: ProfileLinkKind;
  /** Only verified links are rendered publicly. */
  verified: boolean;
};

export type ProfileSource = {
  title: string;
  publisher: string;
  href: string;
  checked?: string | null;
};

/**
 * One researched property fact. Every fact carries its own status, source and
 * verification date so a gap can never be silently filled with a guess.
 */
export type FactStatus =
  | "verified"
  | "third_party"
  | "needs_verification"
  | "not_found"
  | "not_applicable";

export type FactGroup =
  | "identity"
  | "location"
  | "status"
  | "history"
  | "accommodation"
  | "amenities"
  | "utilities"
  | "facilities"
  | "dining"
  | "experiences"
  | "booking"
  | "rates"
  | "policies"
  | "accessibility"
  | "emergency"
  | "community"
  | "environment"
  | "media"
  | "reputation";

export type ProfileFact = {
  group: FactGroup;
  label: string;
  value: string;
  status: FactStatus;
  source?: string | null;
  /** ISO date (YYYY-MM-DD) this fact was last checked. */
  checked?: string | null;
};

export type DestinationBusiness = {
  name: string;
  kind: string;
  note: string;
  href?: string;
};

export type DestinationProfile = {
  slug: string;
  links: ProfileLink[];
  /** Photo ids from the central image registry. */
  gallery: string[];
  transport: string[];
  visitorInfo: string[];
  bestSeason: string;
  businesses: DestinationBusiness[];
  sources: ProfileSource[];
  /** ISO date (YYYY-MM-DD) of the last editorial check, or null. */
  lastVerified: string | null;
  seo: { title: string; description: string };
};

export type RetreatProfile = {
  slug: string;
  links: ProfileLink[];
  accommodation: string[];
  facilities: string[];
  dining: string[];
  access: string[];
  contact: string[];
  /** Complete checklist record: identity, location, policies, media, etc. */
  facts: ProfileFact[];
  sustainability: { claim: string; evidence: "documented" | "unverified" }[];
  sources: ProfileSource[];
  lastVerified: string | null;
  seo: { title: string; description: string };
};

export const destinationProfileKey = (slug: string) => `destinationProfile:${slug}`;
export const retreatProfileKey = (slug: string) => `retreatProfile:${slug}`;

export const profileTargets = [
  ...destinations.map((destination) => ({
    kind: "destination" as const,
    slug: destination.slug,
    name: destination.name,
    key: destinationProfileKey(destination.slug),
  })),
  ...retreats.map((retreat) => ({
    kind: "retreat" as const,
    slug: retreat.slug,
    name: retreat.name,
    key: retreatProfileKey(retreat.slug),
  })),
];

const LINK_KINDS: ProfileLinkKind[] = [
  "website",
  "facebook",
  "instagram",
  "youtube",
  "tiktok",
  "x",
  "pinterest",
  "email",
  "phone",
  "other",
];

const photoIds = new Set(Object.values(photographs).map((photo) => photo.id));

export const FACT_GROUPS: FactGroup[] = [
  "identity", "location", "status", "history", "accommodation", "amenities",
  "utilities", "facilities", "dining", "experiences", "booking", "rates",
  "policies", "accessibility", "emergency", "community", "environment", "media",
  "reputation",
];

export const FACT_STATUSES: FactStatus[] = [
  "verified", "third_party", "needs_verification", "not_found", "not_applicable",
];

export function photoExists(id: string): boolean {
  return photoIds.has(id);
}

export function emptyDestinationProfile(slug: string): DestinationProfile {
  return {
    slug,
    links: [],
    gallery: [],
    transport: [],
    visitorInfo: [],
    bestSeason: "",
    businesses: [],
    sources: [],
    lastVerified: null,
    seo: { title: "", description: "" },
  };
}

export function emptyRetreatProfile(slug: string): RetreatProfile {
  return {
    slug,
    links: [],
    accommodation: [],
    facilities: [],
    dining: [],
    access: [],
    contact: [],
    facts: [],
    sustainability: [],
    sources: [],
    lastVerified: null,
    seo: { title: "", description: "" },
  };
}

function stringList(value: unknown, maxItems = 12, maxLength = 500): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim().slice(0, maxLength))
    .filter(Boolean)
    .slice(0, maxItems);
}

function normalizeLinks(value: unknown): ProfileLink[] {
  if (!Array.isArray(value)) return [];
  return value
    .flatMap((item) => {
      if (typeof item !== "object" || item === null) return [];
      const row = item as Record<string, unknown>;
      const href = typeof row.href === "string" ? row.href.trim().slice(0, 1000) : "";
      const label = typeof row.label === "string" ? row.label.trim().slice(0, 120) : "";
      const kind = typeof row.kind === "string" && (LINK_KINDS as string[]).includes(row.kind)
        ? (row.kind as ProfileLinkKind)
        : "other";
      if (!href || !label) return [];
      return [{ label, href, kind, verified: row.verified === true }];
    })
    .slice(0, 16);
}

function normalizeSources(value: unknown): ProfileSource[] {
  if (!Array.isArray(value)) return [];
  return value
    .flatMap((item) => {
      if (typeof item !== "object" || item === null) return [];
      const row = item as Record<string, unknown>;
      const title = typeof row.title === "string" ? row.title.trim().slice(0, 240) : "";
      const publisher = typeof row.publisher === "string" ? row.publisher.trim().slice(0, 160) : "";
      const href = typeof row.href === "string" ? row.href.trim().slice(0, 1000) : "";
      if (!title || !href) return [];
      return [{
        title,
        publisher,
        href,
        checked: typeof row.checked === "string" ? row.checked.slice(0, 40) : null,
      }];
    })
    .slice(0, 20);
}

function normalizeBusinesses(value: unknown): DestinationBusiness[] {
  if (!Array.isArray(value)) return [];
  return value
    .flatMap((item) => {
      if (typeof item !== "object" || item === null) return [];
      const row = item as Record<string, unknown>;
      const name = typeof row.name === "string" ? row.name.trim().slice(0, 160) : "";
      const kind = typeof row.kind === "string" ? row.kind.trim().slice(0, 80) : "";
      const note = typeof row.note === "string" ? row.note.trim().slice(0, 500) : "";
      const href = typeof row.href === "string" ? row.href.trim().slice(0, 1000) : undefined;
      if (!name) return [];
      return [{ name, kind, note, ...(href ? { href } : {}) }];
    })
    .slice(0, 20);
}

function normalizeSeo(value: unknown): { title: string; description: string } {
  if (typeof value !== "object" || value === null) return { title: "", description: "" };
  const row = value as Record<string, unknown>;
  return {
    title: typeof row.title === "string" ? row.title.trim().slice(0, 120) : "",
    description: typeof row.description === "string" ? row.description.trim().slice(0, 320) : "",
  };
}

function normalizeDate(value: unknown): string | null {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  return Number.isNaN(Date.parse(value)) ? null : value;
}

function normalizeFacts(value: unknown): ProfileFact[] {
  if (!Array.isArray(value)) return [];
  return value
    .flatMap((item) => {
      if (typeof item !== "object" || item === null) return [];
      const row = item as Record<string, unknown>;
      const label = typeof row.label === "string" ? row.label.trim().slice(0, 160) : "";
      if (!label) return [];
      const group =
        typeof row.group === "string" && (FACT_GROUPS as string[]).includes(row.group)
          ? (row.group as FactGroup)
          : "identity";
      const status =
        typeof row.status === "string" && (FACT_STATUSES as string[]).includes(row.status)
          ? (row.status as FactStatus)
          : "needs_verification";
      return [{
        group,
        label,
        value: typeof row.value === "string" ? row.value.trim().slice(0, 800) : "",
        status,
        source: typeof row.source === "string" ? row.source.trim().slice(0, 1000) : null,
        checked: normalizeDate(row.checked),
      }];
    })
    .slice(0, 120);
}

export function normalizeDestinationProfile(slug: string, value: unknown): DestinationProfile {
  const base = emptyDestinationProfile(slug);
  if (typeof value !== "object" || value === null) return base;
  const row = value as Record<string, unknown>;
  return {
    slug,
    links: normalizeLinks(row.links),
    gallery: stringList(row.gallery, 10, 120).filter(photoExists),
    transport: stringList(row.transport, 12, 500),
    visitorInfo: stringList(row.visitorInfo, 12, 500),
    bestSeason: typeof row.bestSeason === "string" ? row.bestSeason.trim().slice(0, 240) : "",
    businesses: normalizeBusinesses(row.businesses),
    sources: normalizeSources(row.sources),
    lastVerified: normalizeDate(row.lastVerified),
    seo: normalizeSeo(row.seo),
  };
}

export function normalizeRetreatProfile(slug: string, value: unknown): RetreatProfile {
  const base = emptyRetreatProfile(slug);
  if (typeof value !== "object" || value === null) return base;
  const row = value as Record<string, unknown>;
  const sustainability = Array.isArray(row.sustainability)
    ? row.sustainability.flatMap((item) => {
        if (typeof item !== "object" || item === null) return [];
        const entry = item as Record<string, unknown>;
        const claim = typeof entry.claim === "string" ? entry.claim.trim().slice(0, 400) : "";
        if (!claim) return [];
        return [{ claim, evidence: entry.evidence === "documented" ? ("documented" as const) : ("unverified" as const) }];
      }).slice(0, 12)
    : [];
  return {
    slug,
    links: normalizeLinks(row.links),
    accommodation: stringList(row.accommodation),
    facilities: stringList(row.facilities),
    dining: stringList(row.dining),
    access: stringList(row.access),
    contact: stringList(row.contact),
    facts: normalizeFacts(row.facts),
    sustainability,
    sources: normalizeSources(row.sources),
    lastVerified: normalizeDate(row.lastVerified),
    seo: normalizeSeo(row.seo),
  };
}

async function readSavedProfile(key: string): Promise<unknown> {
  try {
    const [row] = await db
      .select({ content: siteContent.content })
      .from(siteContent)
      .where(eq(siteContent.key, key))
      .limit(1);
    return row?.content ?? null;
  } catch (error) {
    console.error(`Could not load profile ${key}`, error);
    return null;
  }
}

export async function getDestinationProfile(slug: string): Promise<DestinationProfile> {
  return normalizeDestinationProfile(slug, await readSavedProfile(destinationProfileKey(slug)));
}

export async function getRetreatProfile(slug: string): Promise<RetreatProfile> {
  return normalizeRetreatProfile(slug, await readSavedProfile(retreatProfileKey(slug)));
}

function validUrl(value: string, allowContact = false): boolean {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return true;
    if (allowContact && (url.protocol === "mailto:" || url.protocol === "tel:")) return true;
    return false;
  } catch {
    return false;
  }
}

function validateLinks(value: unknown): string | null {
  if (!Array.isArray(value)) return "Links must be an array.";
  for (const item of value) {
    if (typeof item !== "object" || item === null) return "Each link must be an object.";
    const row = item as Record<string, unknown>;
    if (typeof row.label !== "string" || !row.label.trim()) return "Every link needs a label.";
    if (typeof row.href !== "string" || !validUrl(row.href, true)) {
      return `Link ${String(row.label)} must use a valid https:// URL (mailto: and tel: are allowed for contact links).`;
    }
    if (typeof row.kind !== "string" || !(LINK_KINDS as string[]).includes(row.kind)) {
      return `Link ${String(row.label)} has an unknown kind.`;
    }
  }
  return null;
}

function validateSources(value: unknown): string | null {
  if (!Array.isArray(value)) return "Sources must be an array.";
  for (const item of value) {
    if (typeof item !== "object" || item === null) return "Each source must be an object.";
    const row = item as Record<string, unknown>;
    if (typeof row.title !== "string" || !row.title.trim()) return "Every source needs a title.";
    if (typeof row.href !== "string" || !validUrl(row.href)) return `Source ${String(row.title)} must use a valid https:// URL.`;
  }
  return null;
}

function validateStringList(value: unknown, label: string, maxItems: number): string | null {
  if (!Array.isArray(value)) return `${label} must be an array.`;
  if (value.length > maxItems) return `${label} can hold at most ${maxItems} entries.`;
  if (value.some((item) => typeof item !== "string")) return `${label} entries must be text.`;
  return null;
}

function validateCommon(record: Record<string, unknown>): string | null {
  const links = validateLinks(record.links);
  if (links) return links;
  const sources = validateSources(record.sources);
  if (sources) return sources;
  if (record.lastVerified !== null && normalizeDate(record.lastVerified) === null) {
    return "Last verified must be an ISO date (YYYY-MM-DD) or null.";
  }
  const seo = record.seo;
  if (typeof seo !== "object" || seo === null) return "SEO must be an object with title and description.";
  const seoRow = seo as Record<string, unknown>;
  if (typeof seoRow.title !== "string" || typeof seoRow.description !== "string") {
    return "SEO title and description must be text.";
  }
  return null;
}

export function validateDestinationProfile(value: unknown): string | null {
  if (typeof value !== "object" || value === null) return "Destination profile must be an object.";
  const record = value as Record<string, unknown>;
  const common = validateCommon(record);
  if (common) return common;
  for (const [field, max] of [["transport", 12], ["visitorInfo", 12], ["gallery", 10]] as const) {
    const problem = validateStringList(record[field], field, max);
    if (problem) return problem;
  }
  for (const id of (record.gallery as string[]) ?? []) {
    if (!photoExists(id)) return `Gallery photo id "${id}" is not in the image registry.`;
  }
  if (typeof record.bestSeason !== "string") return "Best season must be text.";
  if (!Array.isArray(record.businesses)) return "Businesses must be an array.";
  for (const item of record.businesses) {
    if (typeof item !== "object" || item === null) return "Each business must be an object.";
    const row = item as Record<string, unknown>;
    if (typeof row.name !== "string" || !row.name.trim()) return "Every business needs a name.";
    if (row.href !== undefined && (typeof row.href !== "string" || !validUrl(row.href))) {
      return `Business ${String(row.name)} has an invalid link.`;
    }
  }
  return null;
}

export function validateRetreatProfile(value: unknown): string | null {
  if (typeof value !== "object" || value === null) return "Retreat profile must be an object.";
  const record = value as Record<string, unknown>;
  const common = validateCommon(record);
  if (common) return common;
  for (const field of ["accommodation", "facilities", "dining", "access", "contact"] as const) {
    const problem = validateStringList(record[field], field, 16);
    if (problem) return problem;
  }
  if (!Array.isArray(record.sustainability)) return "Sustainability must be an array.";
  for (const item of record.sustainability) {
    if (typeof item !== "object" || item === null) return "Each sustainability entry must be an object.";
    const row = item as Record<string, unknown>;
    if (typeof row.claim !== "string" || !row.claim.trim()) return "Every sustainability entry needs a claim.";
    if (row.evidence !== "documented" && row.evidence !== "unverified") {
      return "Sustainability evidence must be documented or unverified.";
    }
  }
  if (!Array.isArray(record.facts)) return "Facts must be an array.";
  for (const item of record.facts) {
    if (typeof item !== "object" || item === null) return "Each fact must be an object.";
    const row = item as Record<string, unknown>;
    if (typeof row.label !== "string" || !row.label.trim()) return "Every fact needs a label.";
    if (typeof row.status !== "string" || !(FACT_STATUSES as string[]).includes(row.status)) {
      return `Fact ${String(row.label)} has an unknown status.`;
    }
    if (typeof row.group !== "string" || !(FACT_GROUPS as string[]).includes(row.group)) {
      return `Fact ${String(row.label)} has an unknown group.`;
    }
    if (row.status !== "not_found" && row.status !== "not_applicable" && (typeof row.value !== "string" || !row.value.trim())) {
      return `Fact ${String(row.label)} needs a value unless it is marked not_found or not_applicable.`;
    }
    if (row.source != null && (typeof row.source !== "string" || !validUrl(row.source))) {
      return `Fact ${String(row.label)} has an invalid source URL.`;
    }
    if (row.checked != null && normalizeDate(row.checked) === null) {
      return `Fact ${String(row.label)} has an invalid checked date.`;
    }
  }
  return null;
}
