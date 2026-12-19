import { photographs, type Photo } from "@/lib/images";

export type Retreat = {
  slug: string;
  index: string;
  name: string;
  location: string;
  destinationSlug: string;
  positioning: string;
  tagline: string;
  summary: string;
  paragraphs: string[];
  highlights: string[];
  setting: string;
  character: string;
  bestFor: string;
  image: Photo;
  gallery: { photo: Photo; caption: string }[];
  imageryNote: string;
};

export const retreats: Retreat[] = [
  {
    slug: "two-seasons-coron-island-resort",
    index: "01",
    name: "Two Seasons Coron Island Resort & Spa",
    location: "Coron, Palawan",
    destinationSlug: "coron",
    positioning: "The Self-Sustaining Eco-Paradise.",
    tagline: "An island that keeps its own time.",
    summary:
      "A secluded private-island resort off Coron with gardens, beaches, a house reef and infrastructure built to run independently of the mainland.",
    paragraphs: [
      "Two Seasons Coron Island Resort sits on its own island off Coron, reached by boat from the mainland. The resort was conceived as a self-sustaining place: gardens, a house reef and the infrastructure to support daily life without leaning on the town behind you.",
      "The bungalows are intimate and scattered rather than stacked, so the island keeps its sense of privacy. Beaches are the main event — long walks, quiet swimming, and snorkelling from the reef just offshore.",
      "In the journey it closes the northbound route: a last stretch of slow afternoons before the flight home from Busuanga.",
    ],
    highlights: [
      "Private-island setting off Coron",
      "42 bungalows",
      "Beaches and a house reef",
      "Independent infrastructure",
    ],
    setting: "Private island off Coron",
    character: "Eco-luxury, self-sustaining",
    bestFor: "Diving, quiet mornings and the final stretch of the journey",
    image: photographs.coronIslands,
    gallery: [
      { photo: photographs.coronLake, caption: "Destination imagery — lakes and limestone, Coron" },
      { photo: photographs.reefTwo, caption: "Destination imagery — reef, Palawan" },
      { photo: photographs.pierIsland, caption: "Destination imagery — private island access" },
    ],
    imageryNote:
      "Photography shown is destination imagery of Coron, Palawan, not a photograph of the property.",
  },
  {
    slug: "lagen-island-resort",
    index: "02",
    name: "Lagen Island Resort",
    location: "El Nido, Palawan",
    destinationSlug: "el-nido",
    positioning: "The Eco-Luxury Sanctuary.",
    tagline: "Limestone, forest and Filipino craft.",
    summary:
      "A remarkable island retreat in a forested cove of Bacuit Bay, pairing overwater rooms with forest hideaways and a strong hand in local craftsmanship.",
    paragraphs: [
      "Lagen Island Resort was built into a forested corner of Bacuit Bay, where the limestone closes in and the water goes still. Accommodation ranges from overwater rooms to forest-set hideaways, each one leaning into the landscape rather than interrupting it.",
      "The resort's character comes from how it is made: timber, weave and craft drawn from the island's own traditions, alongside a serious commitment to caring for the forest and the reef.",
      "For the journey this is the heart of El Nido — four days of lagoons, kayaks and evenings by the water.",
    ],
    highlights: [
      "Forested limestone setting in Bacuit Bay",
      "Overwater accommodation",
      "Nature-led design",
      "Local craftsmanship",
    ],
    setting: "Forested island cove, Bacuit Bay",
    character: "Eco-luxury, craft-led",
    bestFor: "Lagoon touring and slow, considered days",
    image: photographs.elNidoCliffs,
    gallery: [
      { photo: photographs.elNidoKayak, caption: "Destination imagery — kayaking beneath the cliffs, El Nido" },
      { photo: photographs.elNidoBancas, caption: "Destination imagery — bancas, Bacuit Bay" },
      { photo: photographs.lagoonGreens, caption: "Destination imagery — lagoon, Philippines" },
    ],
    imageryNote:
      "Photography shown is destination imagery of El Nido, Palawan, not a photograph of the property.",
  },
  {
    slug: "pangulasian-island-resort",
    index: "03",
    name: "Pangulasian Island Resort",
    location: "El Nido, Palawan",
    destinationSlug: "el-nido",
    positioning: "The Island of the Sun.",
    tagline: "A sanctuary among the protected waters.",
    summary:
      "A premium island sanctuary in Bacuit Bay with contemporary Filipino-style villas and protected marine surroundings.",
    paragraphs: [
      "Pangulasian Island Resort occupies a small island in Bacuit Bay, close enough to reach the lagoons quickly and far enough away to feel alone.",
      "The villas take their cue from contemporary Filipino architecture — open, airy and built from natural materials — and open directly onto the water.",
      "The setting is protected marine territory, so the snorkelling from the beach is as good as the organised trips.",
    ],
    highlights: [
      "Bacuit Bay island setting",
      "Contemporary Filipino-style villas",
      "Protected marine surroundings",
      "Direct water access",
    ],
    setting: "Island in Bacuit Bay, El Nido",
    character: "Island sanctuary, Filipino modern",
    bestFor: "Beach snorkelling and base-camp comfort",
    image: photographs.lagoonAerial,
    gallery: [
      { photo: photographs.traditionalBoats, caption: "Destination imagery — traditional boats, El Nido" },
      { photo: photographs.elNidoBayAerial, caption: "Destination imagery — Bacuit Bay, El Nido" },
      { photo: photographs.seasideDusk, caption: "Destination imagery — dining at dusk" },
    ],
    imageryNote:
      "Photography shown is destination imagery of El Nido, Palawan, not a photograph of the property.",
  },
  {
    slug: "floral-island-resort",
    index: "04",
    name: "Floral Island Resort",
    location: "Taytay, Palawan",
    destinationSlug: "taytay",
    positioning: "Your Own Private Island.",
    tagline: "Five cabanas and the whole island.",
    summary:
      "An exclusive private-island experience off Taytay with five cabanas, additional accommodation and room for up to twenty-four guests.",
    paragraphs: [
      "Floral Island Resort is an island experience rather than a resort: the island belongs to your group, with five cabanas, additional accommodation and space for up to twenty-four guests.",
      "Days here are shaped by water — kayaking, paddleboarding, snorkelling and a session of coral planting with the people who look after the reef.",
      "After dark it becomes stargazing on the beach with dinner set out for you.",
    ],
    highlights: [
      "Exclusive private island",
      "Five cabanas plus additional accommodation",
      "Space for up to 24 guests",
      "Kayaking, paddleboarding and coral planting",
    ],
    setting: "Private island off Taytay",
    character: "Exclusive use, intimate",
    bestFor: "Groups, honeymoons and a beach that is yours",
    image: photographs.palawanBeach,
    gallery: [
      { photo: photographs.boatPier, caption: "Destination imagery — boat access, Palawan" },
      { photo: photographs.filipinoSpread, caption: "Destination imagery — a Filipino table" },
      { photo: photographs.sunsetTable, caption: "Destination imagery — dining on the sand" },
    ],
    imageryNote:
      "Photography shown is destination imagery of Palawan, not a photograph of the property.",
  },
  {
    slug: "princesa-garden-island-resort",
    index: "05",
    name: "Princesa Garden Island Resort & Spa",
    location: "Puerto Princesa, Palawan",
    destinationSlug: "puerto-princesa",
    positioning: "The Garden Oasis.",
    tagline: "Gardens, pools and slow afternoons.",
    summary:
      "A tropical garden resort on the edge of Puerto Princesa with pools, spa experiences and comfortable accommodation to open the journey.",
    paragraphs: [
      "Princesa Garden Island Resort is the green beginning of the journey — a tropical garden resort with pools, spa experiences and comfortable accommodation, set just outside Puerto Princesa.",
      "The first three days are deliberately unhurried: arrival, the gardens, the spa, and then the Underground River once you are ready.",
      "It also works as a standalone escape for anyone who wants Palawan's capital city as a base without the island-hopping.",
    ],
    highlights: [
      "Lush tropical gardens",
      "Pool and spa experiences",
      "Comfortable accommodation",
      "Gateway to the Underground River",
    ],
    setting: "Garden resort outside Puerto Princesa",
    character: "Tropical, restorative",
    bestFor: "Arrival comfort and the Underground River excursion",
    image: photographs.resortPool,
    gallery: [
      { photo: photographs.resortLoungers, caption: "Destination imagery — tropical garden setting" },
      { photo: photographs.caveWater, caption: "Destination imagery — limestone cave, Palawan" },
      { photo: photographs.whiteBeach, caption: "Destination imagery — beach, Palawan" },
    ],
    imageryNote:
      "Photography shown is destination imagery of Palawan, not a photograph of the property.",
  },
  {
    slug: "amanpulo",
    index: "06",
    name: "Amanpulo",
    location: "Pamalican Island, Palawan",
    destinationSlug: "cuyo-archipelago",
    positioning: "The Ultimate Private-Island Escape.",
    tagline: "White sand, clear reef, private air.",
    summary:
      "An exceptional private island in the Cuyo archipelago with white sand beaches, pristine reefs and private-plane access.",
    paragraphs: [
      "Amanpulo is the most far-removed place in the collection: a private island off Pamalican in the Cuyo archipelago, reached by private aircraft.",
      "The island is small and entirely private, with white sand beaches, clear water and reefs that begin at the shore.",
      "It is a journey within the journey — best saved for the end, or taken on its own.",
    ],
    highlights: [
      "Private island off Pamalican",
      "White sand beaches",
      "Pristine reefs",
      "Private-plane access",
    ],
    setting: "Private island, Cuyo archipelago",
    character: "Absolute privacy, far-flung",
    bestFor: "A dedicated island escape, on its own",
    image: photographs.dumaranIsland,
    gallery: [
      { photo: photographs.whiteBeach, caption: "Destination imagery — white sand, Palawan" },
      { photo: photographs.reefThree, caption: "Destination imagery — coral, Philippines" },
      { photo: photographs.traditionalBoats, caption: "Destination imagery — island transfer" },
    ],
    imageryNote:
      "Photography shown is destination imagery of Palawan and the Cuyo archipelago, not a photograph of the property.",
  },
  {
    slug: "nativo-d-kubo",
    index: "07",
    name: "Nativo D' Kubo",
    location: "San Vicente, Palawan",
    destinationSlug: "san-vicente",
    positioning: "The Boutique Nature Stay.",
    tagline: "Bamboo, jungle and quiet.",
    summary:
      "An intimate, nature-inspired accommodation in native bamboo architecture, surrounded by tropical forest on Palawan's quiet east coast.",
    paragraphs: [
      "Nativo D' Kubo is small on purpose. Native bamboo architecture sits among the tropical forest of San Vicente on the quieter east coast.",
      "The stay is about a slower, more personal scale of hospitality — a place to wake up to jungle rather than a view.",
      "It pairs naturally with Port Barton and makes a good detour for travellers who prefer quiet to scale.",
    ],
    highlights: [
      "Native bamboo architecture",
      "Intimate boutique stay",
      "Tropical forest setting",
      "East-coast quiet",
    ],
    setting: "Forest on the east coast, San Vicente",
    character: "Boutique, nature-led",
    bestFor: "A quiet night or two off the main route",
    image: photographs.bambooForest,
    gallery: [
      { photo: photographs.jungleRiver, caption: "Destination imagery — jungle river, Palawan" },
      { photo: photographs.forestCreek, caption: "Destination imagery — forest canopy" },
      { photo: photographs.forestTent, caption: "Destination imagery — forest stay" },
    ],
    imageryNote:
      "Photography shown is destination imagery of San Vicente, Palawan, not a photograph of the property.",
  },
  {
    slug: "tentstar-eco-resort",
    index: "08",
    name: "Tentstar Eco Resort",
    location: "Port Barton, Palawan",
    destinationSlug: "port-barton",
    positioning: "The Jungle Glamping Retreat.",
    tagline: "Jungle canopy with sea air.",
    summary:
      "A secluded mountain retreat in the jungle, sleeping in tents with panoramic views toward the sea.",
    paragraphs: [
      "Tentstar Eco Resort is a secluded mountain retreat in the jungle around Port Barton, where you sleep in tents rather than rooms.",
      "The views are the reward: forest in one direction, the sea in the other.",
      "It suits travellers who would rather be outside than in a suite — and it makes Port Barton feel like an adventure rather than a stop.",
    ],
    highlights: [
      "Secluded jungle retreat",
      "Tent accommodation",
      "Panoramic sea views",
      "Port Barton base",
    ],
    setting: "Jungle above Port Barton",
    character: "Glamping, off-grid feel",
    bestFor: "Nature, hiking and a night under the canopy",
    image: photographs.glampingTent,
    gallery: [
      { photo: photographs.jungleRiver, caption: "Destination imagery — jungle, Port Barton" },
      { photo: photographs.forestTent, caption: "Destination imagery — forest camping" },
      { photo: photographs.whiteBeach, caption: "Destination imagery — Palawan coast" },
    ],
    imageryNote:
      "Photography shown is destination imagery of Port Barton, Palawan, not a photograph of the property.",
  },
  {
    slug: "patawan-island-resort",
    index: "09",
    name: "Patawan Island Resort",
    location: "Balabac, Palawan",
    destinationSlug: "balabac",
    positioning: "The Remote Island Escape.",
    tagline: "The farthest edge of the collection.",
    summary:
      "A far-flung island in the Balabac range with beachfront luxury tents and direct access to the sea.",
    paragraphs: [
      "Patawan Island Resort is the furthest place in the collection, out in the Balabac range where the map runs out.",
      "Beachfront luxury tents sit almost directly on the water, with the sea at the door rather than a path to it.",
      "It is a destination in itself — for travellers who want to see the Philippines' quietest corner.",
    ],
    highlights: [
      "Remote Balabac island",
      "Beachfront luxury tents",
      "Direct access to the sea",
      "Far-flung setting",
    ],
    setting: "Remote island, Balabac range",
    character: "Far-flung, beachfront",
    bestFor: "A dedicated trip to the southern islands",
    image: photographs.mimaropaBeach,
    gallery: [
      { photo: photographs.pierIsland, caption: "Destination imagery — island pier" },
      { photo: photographs.jettyBoats, caption: "Destination imagery — jetty, Palawan" },
      { photo: photographs.mimaropaPalms, caption: "Destination imagery — palms, MIMAROPA" },
    ],
    imageryNote:
      "Photography shown is destination imagery of Palawan, not a photograph of the property.",
  },
  {
    slug: "ariara-island",
    index: "10",
    name: "Ariara Island",
    location: "Linapacan, Palawan",
    destinationSlug: "linapacan",
    positioning: "The Private Island Estate.",
    tagline: "A hundred and twenty-five acres, alone.",
    summary:
      "A 125-acre private island between El Nido and Coron with villas, an infinity pool, a dining lodge and a private pier.",
    paragraphs: [
      "Ariara Island is a 125-acre private island between El Nido and Coron — the kind of place that is easiest to describe as an estate.",
      "Villas, an infinity pool, a dining lodge and a private pier make it a place you can settle into for a whole week.",
      "In the journey it is an optional northward detour before Coron, when you want more than four nights on the water.",
    ],
    highlights: [
      "125-acre private island",
      "Villas and infinity pool",
      "Dining lodge",
      "Private pier",
    ],
    setting: "Private island between El Nido and Coron",
    character: "Private estate, full-scale",
    bestFor: "A private island week with everything included",
    image: photographs.palawanIsland,
    gallery: [
      { photo: photographs.pierIsland, caption: "Destination imagery — private pier" },
      { photo: photographs.resortPoolTwo, caption: "Destination imagery — pool and palms" },
      { photo: photographs.sunsetDinner, caption: "Destination imagery — dining at sunset" },
    ],
    imageryNote:
      "Photography shown is destination imagery of Palawan, not a photograph of the property.",
  },
];

export function getRetreat(slug: string): Retreat | undefined {
  return retreats.find((retreat) => retreat.slug === slug);
}

export function retreatsForDestination(destinationSlug: string): Retreat[] {
  return retreats.filter((retreat) => retreat.destinationSlug === destinationSlug);
}

/** Lagen Island Resort leads the collection as the editorial feature. */
export const leadRetreat = getRetreat("lagen-island-resort")!;

export const otherRetreats = retreats.filter((retreat) => retreat.slug !== leadRetreat.slug);
