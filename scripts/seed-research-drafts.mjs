/**
 * Seeds the editorial research queue with the completed source-backed
 * research records (9 destinations + 10 retreats). Drafts are inserted as
 * "pending" so a human must still review them before anything is published
 * as Field Notes. Idempotent: deterministic references.
 */
import "dotenv/config";
import { readFileSync } from "node:fs";
import pg from "pg";
import { destinationGuides } from "../src/lib/destination-guides.ts";

const research = JSON.parse(
  readFileSync("C:/Users/growp/Documents/Default Project/palawan-resorts-research.json", "utf8"),
);

const destinationNames = {
  "puerto-princesa": "Puerto Princesa",
  taytay: "Taytay",
  "san-vicente": "San Vicente",
  "port-barton": "Port Barton",
  "el-nido": "El Nido",
  linapacan: "Linapacan",
  coron: "Coron",
  balabac: "Balabac",
  "cuyo-archipelago": "Cuyo Archipelago",
};

const uniqueCitations = (citations) => {
  const byUrl = new Map();
  for (const citation of citations) byUrl.set(citation.url, citation);
  return [...byUrl.values()];
};

const drafts = [];
let index = 0;

for (const [slug, guide] of Object.entries(destinationGuides)) {
  index += 1;
  drafts.push({
    reference: `PO-C-${String(index).padStart(2, "0")}`,
    targetKind: "destination",
    targetSlug: slug,
    targetName: destinationNames[slug] ?? slug,
    focus: "Complete destination editorial record: history, communities, sights and visitor guidance.",
    editorBrief: "Compiled from the destination editorial record and its cited official sources. Human review required before publishing as Field Notes.",
    sourceUrls: guide.sources.map((source) => source.href).slice(0, 12),
    content: {
      headline: guide.title,
      overview: guide.standfirst,
      historyNotes: guide.chapters.map((chapter) => ({
        title: chapter.title,
        detail: chapter.body.join("\n\n"),
        sourceUrl: null,
        sourceLabel: null,
        confidence: "source-backed",
      })),
      communityNotes: guide.communities.map((community) => ({
        title: community.name,
        detail: community.story,
        sourceUrl: null,
        sourceLabel: community.kind,
        confidence: "source-backed",
      })),
      places: guide.sights.map((sight) => ({
        name: sight.name,
        barangay: sight.community,
        whyItMatters: sight.story,
        sourceUrl: null,
        confidence: "needs-check",
      })),
      retreatFacts: [],
      visitorNotes: [guide.travelerNote],
      openQuestions: [],
      citations: uniqueCitations(
        guide.sources.map((source) => ({
          title: source.title,
          url: source.href,
          publisher: source.publisher,
          sourceType: "editor-provided",
        })),
      ),
    },
  });
}

for (const property of research.properties) {
  index += 1;
  const identity = property.identity ?? {};
  const location = property.location_details ?? {};
  const status = property.property_status ?? {};
  const accommodation = property.accommodation ?? {};
  const policies = property.policies ?? {};
  const accessibility = property.accessibility ?? {};
  const community = property.community_connection ?? {};
  const experiences = property.experiences ?? {};
  const booking = property.booking ?? {};

  const sources = (property.sources ?? []).filter((entry) => /^https?:\/\//.test(entry.source ?? ""));
  const sourceFor = (field) => sources.find((entry) => entry.field === field && entry.confidence === "verified")?.source ?? null;

  drafts.push({
    reference: `PO-C-${String(index).padStart(2, "0")}`,
    targetKind: "retreat",
    targetSlug: property.id,
    targetName: property.name,
    focus: "Complete property research record: identity, location, accommodation, access and open questions.",
    editorBrief: "Compiled from the property research dataset. Confirm every property-specific detail with the resort before publishing.",
    sourceUrls: [...new Set(sources.map((entry) => entry.source))].slice(0, 12),
    content: {
      headline: `${property.name} · property research record`,
      overview: [identity.property_category, identity.positioning, location.geographical_setting].filter(Boolean).join(" "),
      historyNotes: [
        {
          title: "Property history",
          detail: [
            status.opening_year ? `Opening year: ${status.opening_year}.` : "",
            status.renovation_history ? `Renovation history: ${status.renovation_history}.` : "",
            status.architectural_design ? `Design: ${status.architectural_design}.` : "",
          ].filter(Boolean).join(" "),
          sourceUrl: sourceFor("identity"),
          sourceLabel: "Property research record",
          confidence: "needs-check",
        },
      ].filter((note) => note.detail),
      communityNotes: [
        {
          title: "Community connections",
          detail: [community.local_employment, community.local_suppliers, community.community_partnerships].filter(Boolean).join(" "),
          sourceUrl: null,
          sourceLabel: "Property research record",
          confidence: "needs-check",
        },
      ].filter((note) => note.detail),
      places: (experiences.nearby_attractions ?? []).slice(0, 10).map((name) => ({
        name,
        barangay: location.barangay ?? null,
        whyItMatters: "Listed as a nearby attraction in the property research record; access and distance need confirmation.",
        sourceUrl: null,
        confidence: "needs-check",
      })),
      retreatFacts: [
        accommodation.total_rooms ? { label: "Total rooms", value: String(accommodation.total_rooms), sourceUrl: sourceFor("accommodation"), confidence: "needs-check" } : null,
        location.nearest_airport ? { label: "Nearest airport", value: location.nearest_airport, sourceUrl: sourceFor("location"), confidence: "needs-check" } : null,
        location.transfer_from_airport ? { label: "Transfer from airport", value: location.transfer_from_airport, sourceUrl: sourceFor("location"), confidence: "needs-check" } : null,
        booking.reservation_contact?.email ? { label: "Reservations email", value: booking.reservation_contact.email, sourceUrl: sourceFor("booking"), confidence: "needs-check" } : null,
        booking.reservation_contact?.phone ? { label: "Reservations phone", value: booking.reservation_contact.phone, sourceUrl: sourceFor("booking"), confidence: "needs-check" } : null,
      ].filter(Boolean),
      visitorNotes: [
        policies.check_in ? `Check-in ${policies.check_in}; check-out ${policies.check_out ?? "not stated"}.` : "",
        accessibility.wheelchair_access ? `Accessibility: ${accessibility.wheelchair_access}` : "",
        location.transfer_from_airport ? `Transfer: ${location.transfer_from_airport}` : "",
      ].filter(Boolean),
      openQuestions: property.outstanding_questions ?? [],
      citations: uniqueCitations(
        sources.map((entry) => ({
          title: `${entry.field} source`,
          url: entry.source,
          publisher: String(entry.type ?? "research").replaceAll("_", " "),
          sourceType: "editor-provided",
        })),
      ),
    },
  });
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
let inserted = 0;
try {
  for (const draft of drafts) {
    const result = await client.query(
      `insert into editorial_research
         (reference, target_kind, target_slug, target_name, focus, editor_brief,
          source_urls, provider, model, web_search, status, content)
       values ($1, $2, $3, $4, $5, $6, $7, 'editorial-compilation',
               'source-backed-compilation', false, 'pending', $8::jsonb)
       on conflict (reference) do nothing`,
      [
        draft.reference,
        draft.targetKind,
        draft.targetSlug,
        draft.targetName,
        draft.focus,
        draft.editorBrief,
        draft.sourceUrls,
        JSON.stringify(draft.content),
      ],
    );
    inserted += result.rowCount;
    console.log(result.rowCount ? "inserted" : "kept    ", draft.reference, draft.targetKind.padEnd(11), draft.targetName);
  }

  // Link each completed draft into the collection-wide queue as done, so the
  // studio shows the processed target instead of an empty queue.
  const queue = await client.query(
    `insert into research_queue (target_kind, target_slug, target_name, priority, status, attempts, draft_id)
     select target_kind, target_slug, target_name, 1, 'done', 1, id
     from editorial_research
     where reference like 'PO-C-%'
     on conflict (target_kind, target_slug) do update
       set status = 'done', draft_id = excluded.draft_id, updated_at = now()`,
  );
  console.log(`\n${queue.rowCount} research queue rows marked done.`);
} finally {
  await client.end();
}
console.log(`\n${inserted} of ${drafts.length} research drafts inserted as pending review.`);
