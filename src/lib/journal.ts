import { photographs, type Photo } from "@/lib/images";

export type JournalArticle = {
  slug: string;
  title: string;
  dek: string;
  category: string;
  date: string;
  readTime: string;
  image: Photo;
  pullQuote: string;
  body: string[];
  /** Slugs connecting this story to the destination and retreat records. */
  destinationSlugs?: string[];
  retreatSlugs?: string[];
};

export const journal: JournalArticle[] = [
  {
    slug: "discovering-the-islands-of-palawan",
    destinationSlugs: ["puerto-princesa", "el-nido", "coron"],
    title: "Discovering the Islands of Palawan",
    dek: "Palawan is not one destination. It is an archipelago of islands, hidden lagoons and quiet coves — and it rewards a traveller who goes slowly.",
    category: "Island Guide",
    date: "Field Notes",
    readTime: "6 min read",
    image: photographs.palawanBeach,
    pullQuote:
      "Palawan isn't a single destination. It's an extraordinary archipelago of islands, hidden lagoons, pristine reefs and places that invite you to slow down.",
    body: [
      "The first thing to understand about Palawan is that it refuses to be one thing. The island runs for more than four hundred kilometres along the western edge of the Philippines, and the sea on either side of it keeps rearranging itself into a different landscape every few days.",
      "Start in the south around Puerto Princesa, where the forest comes down to the water and the Underground River runs through a cave the scale of a cathedral. Then north, the coast opens into Bacuit Bay, where limestone cliffs rise straight out of turquoise water and the lagoons are best seen from a kayak at dawn.",
      "Further north still, the islands of Linapacan and Coron hold the clearest water in the country — lakes inside cliffs, reefs that begin at the shore, and wrecks from the Second World War lying quietly in the shallows.",
      "The east coast is the one most itineraries miss. San Vicente and Port Barton are greener, quieter and slower, with jungle where the west has cliffs.",
      "There is no correct order for this island. But there is a right amount of time: long enough that you begin to recognise the shape of a place, and the rhythm of the tide, rather than photographing it and moving on.",
    ],
  },
  {
    slug: "the-art-of-the-private-island-escape",
    retreatSlugs: ["amanpulo", "ariara-island"],
    title: "The Art of the Private Island Escape",
    dek: "On exclusive islands, the luxury is not the room. It is the fact that the beach belongs to you.",
    category: "Essay",
    date: "Field Notes",
    readTime: "5 min read",
    image: photographs.palawanIsland,
    pullQuote:
      "Luxury on a private island is measured in footsteps: the walk from your villa to the water, and how few people take it.",
    body: [
      "A hotel is a place where many people are briefly happy. A private island is a place where a few people are completely at home.",
      "The distinction matters more than it might sound. On a private island the rhythm of the day is set by the group: when you swim, when you eat, how far you walk along the beach, whether there is anyone else on the sand.",
      "Palawan has a small number of these places, scattered from the Cuyo archipelago in the north-east to the remote islands of Balabac in the south. Each one is different in scale — from a handful of cabanas to a hundred-and-twenty-five acre estate with a pier.",
      "What they share is the same idea: the island is not a backdrop for the accommodation. It is the reason you are there.",
      "The art of the private island escape is in the details that make it possible — a boat that arrives when you ask it to, a meal laid out at dusk, a guide who knows where the coral is healthiest. Nothing that could be systematised. Everything that is felt.",
    ],
  },
  {
    slug: "beyond-el-nido-the-quiet-beauty-of-taytay",
    destinationSlugs: ["taytay"],
    title: "Beyond El Nido: The Quiet Beauty of Taytay",
    dek: "South of the famous bay, a town where the islands are private and the days are shaped by the tide.",
    category: "Destinations",
    date: "Field Notes",
    readTime: "4 min read",
    image: photographs.boatPier,
    pullQuote:
      "Taytay asks a different question of Palawan: not how many lagoons can you see, but how quiet can the water become.",
    body: [
      "Taytay sits on the south-east coast, an hour or so by boat from the islands that make it famous. Most travellers pass it on the way to El Nido without stopping.",
      "That is a mistake, because the islands just offshore are the kind of place El Nido used to be: small, private and unhurried, with a handful of cabanas and a beach that belongs to whoever is staying there.",
      "The days here are organised around water. Kayaking in the early morning. Paddleboarding in the calm. A morning of coral planting with the people who look after the reef.",
      "After dark, the island goes quiet in a way that is hard to find elsewhere. Dinner is set out on the sand, and then there is only the sea and the sky.",
      "It is worth two days. It changes the pace of a Palawan trip — and it makes the loud, famous bay further north feel like what it is: a visitor.",
    ],
  },
  {
    slug: "a-guide-to-the-lagoons-of-coron",
    destinationSlugs: ["coron"],
    title: "A Guide to the Lagoons of Coron",
    dek: "Clear lakes inside limestone cliffs, a reef line and the history of the wrecks below.",
    category: "Island Guide",
    date: "Field Notes",
    readTime: "7 min read",
    image: photographs.coronLake,
    pullQuote:
      "Coron's water is so clear that the day begins with a question: how deep do you want to go today?",
    body: [
      "Coron is where Palawan shows its other side. Instead of the maze of cliffs in Bacuit Bay, there are calm, enclosed lakes set high inside limestone — freshwater pockets that stay warm and still all day.",
      "Kayangan Lake is the most famous, and for good reason: a small, deep lake ringed by rock, reached by a short climb and a ladder. Barracuda Lake is similar in feel and slightly quieter.",
      "The islands around Coron are also home to Siete Pecados, a cluster of small islands with white sand and shallow water, and to the wreck line from the Second World War.",
      "Those wrecks are the reason divers come to Coron in the first place. Some lie in the shallows, others are best reached with a boat and a plan. Either way, the visibility is the thing to remember.",
      "For a group of five days, the shape of the stay is simple: one day for the lakes, one for the wrecks, one for the islands and sandbars, and two for doing nothing at all.",
    ],
  },
  {
    slug: "slow-living-in-port-barton",
    destinationSlugs: ["port-barton"],
    title: "Slow Living in Port Barton",
    dek: "Jungle, a long beach and the pleasure of having nowhere else to be.",
    category: "Journal",
    date: "Field Notes",
    readTime: "5 min read",
    image: photographs.jungleRiver,
    pullQuote:
      "In Port Barton, the journey is not between places. It is the walk to the water, twice a day.",
    body: [
      "Port Barton is a bay on the western coast where the jungle comes down to the sand. It does not have the drama of El Nido's cliffs, and it does not need to.",
      "The days here are organised around small, physical things: a walk to the beach, a kayak out into the bay, a swim before lunch, and then the long shade of an afternoon doing nothing.",
      "There are fewer than a dozen places to stay, mostly tents and small bamboo buildings, and the scale of the hospitality reflects that. It is a place for a handful of people, not a crowd.",
      "Travellers who come here often say the same thing: that it is the night they slept best on the whole trip. That is not a small thing to say about a place with no room service and a lot of insects.",
      "Two or three nights here is worth more than two days of island hopping. It gives the rest of the journey somewhere to come back to.",
    ],
  },
];

export function getArticle(slug: string): JournalArticle | undefined {
  return journal.find((article) => article.slug === slug);
}
