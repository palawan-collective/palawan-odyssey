/**
 * Compact map-pin teaser copy for the retreat collection cards.
 * One hook, one ~40-word teaser and one transfer badge per property.
 * Editorial research belongs here; the long-form Retreat records stay in
 * `retreats.ts`.
 */
export type RetreatTeaser = {
  hook: string;
  transferBadge: string;
  teaser: string;
};

export const retreatTeasers: Record<string, RetreatTeaser> = {
  "two-seasons-coron-island-resort": {
    hook: "Twin-beached private peninsula powered by offshore self-reliance.",
    transferBadge: "Land + boat from Coron",
    teaser:
      "Set on Bulalacao Island's Malaroyroy Peninsula roughly 22 km south of Coron Town, this 46-key eco-luxury retreat pairs a house reef, sandbar and Narra Spa with a desalination plant, solar water heating and a turtle and giant clam sanctuary.",
  },
  "lagen-island-resort": {
    hook: "Sheltered limestone cove reborn for quiet Bacuit Bay living.",
    transferBadge: "Boat via El Nido Resorts",
    teaser:
      "Framed by forested cliffs and a calm cove, Lagen Island Resort blends tropical canopy, overwater stays and marine stewardship. Following its reported January 2026 renovation, guests return for kayaking, snorkelling, Sunset Bar and upgraded wellness and nature facilities.",
  },
  "pangulasian-island-resort": {
    hook: "Canopy-to-beach luxury on El Nido's Island of the Sun.",
    transferBadge: "Boat via El Nido Resorts",
    teaser:
      "Stretching between white sand and Bacuit Bay's forested interior, Pangulasian offers beach, canopy and private-pool villas beside protected marine waters. Spend days sailing, diving or kayaking around limestone lagoons before unwinding at the pool, spa and bars.",
  },
  "floral-island-resort": {
    hook: "Family-run private-island buyouts in Taytay Bay.",
    transferBadge: "Road + boat · Caniqui Wharf",
    teaser:
      "On Talacanen Island, distinct from Flower Island on Big Budacan, Floral Island reserves its cabanas and rooms for one group at a time. Expect coral planting, shared meals, bonfires, stargazing and easy reef snorkelling without resort crowds.",
  },
  "princesa-garden-island-resort": {
    hook: "Gateway city-island resort with sandbar and family scale.",
    transferBadge: "City road · Puerto Princesa",
    teaser:
      "Set inside Puerto Princesa near Underground River and Honda Bay routes, Princesa Garden pairs pool-access rooms and water villas with a private sandbar, mini waterpark, Hilot Spa and six dining outlets: an easy landing before remote islands.",
  },
  amanpulo: {
    hook: "Ultra-secluded Pamalican Island refuge in the Cuyo Archipelago.",
    transferBadge: "Private airstrip · ~90 min from Clark",
    teaser:
      "Occupying its own coral-ringed island far from Coron and El Nido, Amanpulo places casitas and beachfront villas along shore, canopy and hillside. Private dining clubs, Aman Spa, kite surfing and diving anchor one of the Philippines' most private retreats.",
  },
  "nativo-d-kubo": {
    hook: "Native bamboo garden stay in New Agutaya, status pending.",
    transferBadge: "Road · San Vicente · Verify status",
    teaser:
      "Tucked into New Agutaya's tropical gardens, this bamboo-built San Vicente hideaway has a small pool, garden lounge and a reported eight-room footprint. TripAdvisor flags a temporary closure against a newer OTA listing, so confirm operations before booking.",
  },
  "tentstar-eco-resort": {
    hook: "Solar-powered jungle camp and natural pool near Port Barton.",
    transferBadge: "Road from Puerto Princesa",
    teaser:
      "On the forest edge of Port Barton, Tentstar trades polish for off-grid outdoor living: tents, a biological-filtration pool, resto-bar and eco shop. Days bring waterfall treks, archery, island hopping and bonfires, with solar-dependent electricity part of the adventure.",
  },
  "patawan-island-resort": {
    hook: "Raw southern Balabac base for sandbars and reef expeditions.",
    transferBadge: "Van to Buliluyan + boat",
    teaser:
      "Deep in southern Palawan's Balabac island group, Patawan offers glamping tents and huts as a launchpad for untouched sandbars and fishing waters. Expect basic facilities, limited power and weather-dependent boat logistics coordinated through Balabac Islands Expedition.",
  },
  "ariara-island": {
    hook: "125-acre Linapacan island designed for full private takeover.",
    transferBadge: "Charter · helicopter · sea",
    teaser:
      "Positioned between El Nido and Coron, Ariara spans 125 acres with just ten beachfront villas, a central Lodge, infinity pool and 140-metre pier over a protected reef. Nesting sea turtles and bespoke boat excursions define total privacy.",
  },
};
