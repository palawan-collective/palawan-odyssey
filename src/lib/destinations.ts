import { photographs, type Photo } from "@/lib/images";

export type Destination = {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  intro: string;
  paragraphs: string[];
  image: Photo;
  experiences: string[];
  retreatSlugs: string[];
  coords: { lat: number; lng: number };
  onRoute: boolean;
};

export const destinations: Destination[] = [
  {
    slug: "puerto-princesa",
    name: "Puerto Princesa",
    region: "Central west coast",
    tagline: "The garden beginning.",
    intro:
      "Palawan's capital city, on the coast where the island begins. A working town with a small luxury edge — and the gateway to the Underground River.",
    paragraphs: [
      "Most journeys to Palawan start here, whether by road from Manila or by flight to Puerto Princesa. The city itself is modest and warm rather than glossy, but the resort landscape just outside it is generous with greenery.",
      "The Underground River in Sabang is the headline — a cave system entered by small boat, with formations that make it easy to understand why the site is a UNESCO World Heritage listing.",
    ],
    image: photographs.resortLoungers,
    experiences: [
      "Puerto Princesa Underground River",
      "Sabang Beach",
      "Honda Bay island hopping",
    ],
    retreatSlugs: ["princesa-garden-island-resort"],
    coords: { lat: 9.7392, lng: 118.7375 },
    onRoute: true,
  },
  {
    slug: "taytay",
    name: "Taytay",
    region: "South-east coast",
    tagline: "Private island living.",
    intro:
      "A quiet coastal town south of Puerto Princesa where the best days are spent on a private island you can reach by boat.",
    paragraphs: [
      "Taytay is easy to overlook on a map and impossible to forget once you are on the water. The islands just offshore are private, low-key and shaped around a few cabanas rather than a crowd.",
      "The appeal is the scale of the thing: kayaking out to a reef, planting coral with a local team, then dinner on the sand with the stars coming out.",
    ],
    image: photographs.palawanBeach,
    experiences: [
      "Kayaking and paddleboarding",
      "Coral planting",
      "Stargazing on the beach",
    ],
    retreatSlugs: ["floral-island-resort"],
    coords: { lat: 10.8250, lng: 119.5179 },
    onRoute: true,
  },
  {
    slug: "san-vicente",
    name: "San Vicente",
    region: "North-west coast · central Palawan",
    tagline: "The long coast, lived in slowly.",
    intro:
      "On Palawan's north-west coast, San Vicente is a long meeting of forest, village and sea — home to Long Beach, Port Barton and ten distinct barangays.",
    paragraphs: [
      "San Vicente is not a single beach resort. Long Beach crosses four barangays, while Port Barton faces a different island-and-reef landscape to the north. Between them are fishing villages, mangrove edges, waterfalls and forested inland communities.",
      "The municipality's story is carried in local place names and family histories: Tagbanua communities, Cuyonon and Agutaynen arrivals, and a town whose name was drawn from a disagreement over patron saints.",
    ],
    image: photographs.sanVicenteBoats,
    experiences: ["Long Beach", "Port Barton islands", "Mangroves and waterfalls"],
    retreatSlugs: ["nativo-d-kubo"],
    coords: { lat: 10.5294, lng: 119.2541 },
    onRoute: false,
  },
  {
    slug: "port-barton",
    name: "Port Barton",
    region: "Central coast",
    tagline: "Jungle glamping.",
    intro:
      "A long beach, a jungle backdrop and a little glamping: Port Barton is the part of Palawan that feels like an expedition.",
    paragraphs: [
      "Port Barton sits in a bay between jungle and sea, with a stretch of beach that stays quiet even in season. It is a base for hiking and kayaking rather than for island touring.",
      "Spending two or three nights here changes the rhythm of a Palawan trip — for the better.",
    ],
    image: photographs.forestTent,
    experiences: ["Jungle hiking", "Kayaking the bay", "Beach bonfires"],
    retreatSlugs: ["tentstar-eco-resort"],
    coords: { lat: 10.4114, lng: 119.1780 },
    onRoute: false,
  },
  {
    slug: "el-nido",
    name: "El Nido",
    region: "Northern west coast",
    tagline: "Lagoons and limestone.",
    intro:
      "The most photographed place in the Philippines, and still a place that rewards patience. Limestone cliffs, hidden lagoons and turquoise water in Bacuit Bay.",
    paragraphs: [
      "El Nido's bay is a maze of karst islands. Organised tours run from the town jetty, but the best hours are early or late, when the boats thin out and the water goes glassy.",
      "Base yourself on an island rather than in town and the whole place feels different: quieter mornings, long lunches, and lagoons you can reach on foot from the water.",
    ],
    image: photographs.elNidoBayAerial,
    experiences: [
      "Bacuit Bay Tour A",
      "Bacuit Bay Tour C",
      "Kayaking at dawn",
    ],
    retreatSlugs: ["lagen-island-resort", "pangulasian-island-resort"],
    coords: { lat: 11.1767, lng: 119.3958 },
    onRoute: true,
  },
  {
    slug: "linapacan",
    name: "Linapacan",
    region: "North coast",
    tagline: "A private island estate.",
    intro:
      "Far north, between El Nido and Coron, Linapacan is a scatter of islands with a small airport and a great deal of space.",
    paragraphs: [
      "Linapacan is reached by a short flight from Puerto Princesa or El Nido, then by boat to the islands. It is the part of Palawan that feels most removed.",
      "Private island properties here are full-scale: villas, pools, a dining lodge, a pier. It is a place to stay a week rather than two nights.",
    ],
    image: photographs.dumaranIsland,
    experiences: ["Private island stay", "Diving", "Beach walks"],
    retreatSlugs: ["ariara-island"],
    coords: { lat: 11.7333, lng: 119.6167 },
    onRoute: false,
  },
  {
    slug: "coron",
    name: "Coron",
    region: "North-east",
    tagline: "Lakes and shipwrecks.",
    intro:
      "Coron is a world of clear lakes and underwater history. Kayangan Lake, Barracuda Lake, and the Japanese wreck line make it one of Asia's great diving destinations.",
    paragraphs: [
      "Coron is where the journey ends and the water turns very clear. The lakes are freshwater pockets inside limestone cliffs, warm and still, with snorkelling and swimming at the centre of the day.",
      "Below the surface lie World War II shipwrecks, some of the best wreck diving in Asia. Divers can also simply float above a reef in thirty metres of visibility.",
    ],
    image: photographs.coronLake,
    experiences: [
      "Kayangan Lake",
      "Barracuda Lake",
      "World War II shipwreck diving",
    ],
    retreatSlugs: ["two-seasons-coron-island-resort"],
    coords: { lat: 12, lng: 120.2167 },
    onRoute: true,
  },
  {
    slug: "balabac",
    name: "Balabac",
    region: "Far south",
    tagline: "The far south.",
    intro:
      "At the bottom of the map, Balabac is still wild: remote islands, small boats and beaches with nobody on them.",
    paragraphs: [
      "Balabac is a journey to the edge of the map, in the southern islands between Palawan and Borneo. Access is by small plane and boat, and the reward is a landscape that has barely been touched.",
      "It is not part of the fourteen-day route. It is a destination to plan separately, on its own.",
    ],
    image: photographs.mimaropaBeach,
    experiences: ["Remote island beaches", "Snorkelling", "Slow boats"],
    retreatSlugs: ["patawan-island-resort"],
    coords: { lat: 7.8833, lng: 117.4833 },
    onRoute: false,
  },
  {
    slug: "cuyo-archipelago",
    name: "Cuyo Archipelago",
    region: "North-east islands",
    tagline: "The far north-east.",
    intro:
      "A chain of small islands north-east of Palawan, reached by small plane. Amanpulo sits off Pamalican Island.",
    paragraphs: [
      "The Cuyo islands are a scattered chain reached by private aircraft from Puerto Princesa, Coron or Manila. What waits at the end is white sand, still water and a great deal of privacy.",
      "Amanpulo, off Pamalican Island, is the collection's most exclusive address — and the one that suits a dedicated island escape rather than a tour.",
    ],
    image: photographs.whiteBeach,
    experiences: ["Private-plane arrival", "White sand beaches", "Reef snorkelling"],
    retreatSlugs: ["amanpulo"],
    coords: { lat: 11.3541, lng: 120.7308 },
    onRoute: false,
  },
];

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((destination) => destination.slug === slug);
}
