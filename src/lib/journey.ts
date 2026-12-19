import { photographs, type Photo } from "@/lib/images";

export type JourneyDay = {
  day: number;
  title: string;
  detail: string;
};

export type JourneyStop = {
  id: string;
  destinationSlug: string;
  name: string;
  location: string;
  days: string;
  title: string;
  base: string;
  intro: string;
  image: Photo;
  dayList: JourneyDay[];
  experienceTags: string[];
};

export const journeyStops: JourneyStop[] = [
  {
    id: "01",
    destinationSlug: "puerto-princesa",
    name: "Puerto Princesa",
    location: "Central west coast",
    days: "Days 1–3",
    title: "The Garden Beginning",
    base: "Princesa Garden Island Resort & Spa",
    intro:
      "Three unhurried days to arrive, settle in and wake up slowly before the islands begin.",
    image: photographs.resortPool,
    dayList: [
      {
        day: 1,
        title: "Arrival & the gardens",
        detail: "Resort arrival, relaxation, gardens and spa.",
      },
      {
        day: 2,
        title: "The Underground River",
        detail: "Puerto Princesa Underground River excursion.",
      },
      {
        day: 3,
        title: "Sabang or Honda Bay",
        detail:
          "Sabang Beach or Honda Bay island hopping, followed by the transfer north to Taytay.",
      },
    ],
    experienceTags: ["Underground River", "Gardens & spa", "Sabang Beach"],
  },
  {
    id: "02",
    destinationSlug: "taytay",
    name: "Taytay",
    location: "South-east coast",
    days: "Days 4–5",
    title: "Private Island Living",
    base: "Floral Island Resort",
    intro:
      "Two days on an island that belongs to you — kayaks, reef work and a night under the stars.",
    image: photographs.palawanBeach,
    dayList: [
      {
        day: 4,
        title: "Island arrival",
        detail:
          "Private island arrival, kayaking, paddleboarding and coral planting.",
      },
      {
        day: 5,
        title: "Beach, reef, stars",
        detail:
          "Snorkeling, beach cabanas, island exploration and stargazing.",
      },
    ],
    experienceTags: ["Private island", "Coral planting", "Stargazing"],
  },
  {
    id: "03",
    destinationSlug: "el-nido",
    name: "El Nido",
    location: "Northern west coast",
    days: "Days 6–9",
    title: "Lagoons and Limestone",
    base: "Lagen Island Resort or Pangulasian Island Resort",
    intro:
      "Four days in Bacuit Bay, with time to wander the lagoons rather than race between them.",
    image: photographs.elNidoCliffs,
    dayList: [
      {
        day: 6,
        title: "Arrival & lagoon exploration",
        detail: "Resort experiences and lagoon exploration.",
      },
      {
        day: 7,
        title: "Bacuit Bay Tour A",
        detail:
          "Big Lagoon, Small Lagoon, Shimizu Island and Secret Beach.",
      },
      {
        day: 8,
        title: "Tour C & a private dinner",
        detail:
          "Hidden Beach, Matinloc Shrine and snorkeling, or a private cliffside dinner.",
      },
      {
        day: 9,
        title: "Leisure day",
        detail:
          "Leisure, kayaking, resort experiences or optional Nacpan Beach Glamping.",
      },
    ],
    experienceTags: ["Tour A", "Tour C", "Kayaking"],
  },
  {
    id: "04",
    destinationSlug: "coron",
    name: "Coron",
    location: "North-east",
    days: "Days 10–14",
    title: "The Island Finale",
    base: "Two Seasons Coron Island Resort & Spa",
    intro:
      "Five days to the end of the route — clear lakes, quiet beaches and a last slow morning.",
    image: photographs.coronLake,
    dayList: [
      {
        day: 10,
        title: "To Coron",
        detail: "Ferry or flight to Coron, resort arrival and relaxation.",
      },
      {
        day: 11,
        title: "Lakes & Siete Pecados",
        detail: "Kayangan Lake, Barracuda Lake and Siete Pecados.",
      },
      {
        day: 12,
        title: "The wreck line",
        detail: "World War II shipwreck diving or snorkeling.",
      },
      {
        day: 13,
        title: "Island of the day",
        detail:
          "Malcapuya Island, Banana Island or a private sandbar picnic.",
      },
      {
        day: 14,
        title: "Departure",
        detail: "Departure from Busuanga Airport.",
      },
    ],
    experienceTags: ["Kayangan Lake", "Shipwreck diving", "Siete Pecados"],
  },
];

export const journeyFacts = [
  { label: "Duration", value: "14 days" },
  { label: "Destinations", value: "4 stops" },
  { label: "Route", value: "Northbound" },
  { label: "Collection", value: "10 retreats" },
];
