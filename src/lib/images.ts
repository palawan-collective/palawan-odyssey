const PEXELS_BASE = "https://images.pexels.com/photos";

const WIDTHS = [480, 768, 1024, 1440, 1920];

/** Build a responsive Pexels CDN URL for a given photo id and target width. */
export function photoUrl(id: string, width = 1440): string {
  return `${PEXELS_BASE}/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}

/** Build a srcset so the browser can pick an appropriately sized file. */
export function photoSrcSet(id: string): string {
  return WIDTHS.map((w) => `${photoUrl(id, w)} ${w}w`).join(", ");
}

export type Photo = {
  id: string;
  alt: string;
};

export function photo(id: string, alt: string): Photo {
  return { id, alt };
}

/**
 * Central registry of destination photography.
 * All images are stock destination photography of Palawan / the Philippines and
 * are labelled as such in the UI — they are never presented as photographs of a
 * specific named property.
 */
export const photographs = {
  heroElNido: photo(
    "38986251",
    "Aerial view of El Nido's limestone cliffs and tour boats on turquoise water, Palawan",
  ),
  bacuitSunset: photo(
    "13518466",
    "Coron Bay at sunset with towering limestone cliffs and turquoise water",
  ),
  elNidoIslands: photo(
    "31533423",
    "El Nido's lush islands and blue waters in Palawan",
  ),
  elNidoBayAerial: photo(
    "31533424",
    "Aerial view of El Nido Bay with boats among lush green islands",
  ),
  elNidoCliffs: photo(
    "5707626",
    "Limestone cliffs and greenery rising from the sea near El Nido",
  ),
  elNidoKayak: photo(
    "38280349",
    "Kayakers paddling beneath limestone cliffs and turquoise water in El Nido",
  ),
  elNidoBancas: photo(
    "36521030",
    "Traditional bancas moored near the limestone cliffs of El Nido",
  ),
  lagoonBoats: photo(
    "35565212",
    "Boats floating in a turquoise lagoon surrounded by cliffs in the Philippines",
  ),
  lagoonAerial: photo(
    "460715",
    "Crystal clear lagoon with boats and limestone cliffs",
  ),
  lagoonGreens: photo(
    "13874287",
    "Boats in a vibrant lagoon surrounded by greenery and rocky cliffs in the Philippines",
  ),
  palawanBeach: photo(
    "40534612",
    "Aerial view of a tropical beach and turquoise lagoon in Palawan",
  ),
  palawanIsland: photo(
    "36945989",
    "A lush island surrounded by turquoise water near San Vicente, Philippines",
  ),
  sanVicenteBoats: photo(
    "36946015",
    "Traditional boats along the coast in San Vicente, Palawan",
  ),
  dumaranIsland: photo(
    "11246998",
    "Drone view of a forested island ringed by turquoise water in Dumaran, Palawan",
  ),
  mimaropaBeach: photo(
    "33549425",
    "Aerial view of a palm-lined beach and turquoise waves in MIMAROPA, Philippines",
  ),
  mimaropaPalms: photo(
    "36758179",
    "Palm trees on a tropical beach in MIMAROPA, Philippines",
  ),
  coronLake: photo(
    "13769996",
    "Drone shot of limestone cliffs around a blue lake in Coron, Palawan",
  ),
  coronIslands: photo(
    "13256504",
    "Boats near a small tropical island in Coron, Philippines",
  ),
  coronCliffs: photo(
    "2346015",
    "Turquoise water and rock formations around Coron Island",
  ),
  coronBoats: photo(
    "18372500",
    "Traditional boats anchored beside limestone islands in the Palawan archipelago",
  ),
  lagoonClouds: photo(
    "2416888",
    "A tropical lagoon with limestone cliffs under a dramatic sky",
  ),
  undergroundRiver: photo(
    "6877689",
    "Guests exploring cave formations by boat on an underground river",
  ),
  caveWater: photo(
    "6877001",
    "Still water inside a limestone cave with natural light",
  ),
  reefOne: photo(
    "8395914",
    "A coral reef in clear water in the Philippines",
  ),
  reefTwo: photo(
    "8395910",
    "Colourful coral formations in clear Philippine waters",
  ),
  reefThree: photo(
    "8395897",
    "Underwater coral and blue water in the Philippines",
  ),
  bambooForest: photo(
    "15610725",
    "A rustic bamboo shelter in a dense green forest",
  ),
  glampingTent: photo(
    "33715469",
    "A glamping tent beneath palm trees on a tropical shore",
  ),
  forestTent: photo(
    "8692501",
    "A-frame tent nestled in lush forest",
  ),
  jungleRiver: photo(
    "33206597",
    "A quiet jungle river surrounded by dense foliage",
  ),
  forestCreek: photo(
    "38071559",
    "Aerial view of dense tropical forest with a flowing creek",
  ),
  resortPool: photo(
    "29000009",
    "A tropical resort pool surrounded by palms under a dramatic sky",
  ),
  resortPoolTwo: photo(
    "29000013",
    "A tropical resort pool framed by palm trees",
  ),
  resortLoungers: photo(
    "38127493",
    "Lounge chairs beside a pool in lush greenery",
  ),
  sunsetDinner: photo(
    "5864611",
    "A seaside dinner table set with candles at sunset",
  ),
  sunsetTable: photo(
    "5864473",
    "A dinner table arranged on a beach at sunset",
  ),
  seasideDusk: photo(
    "5805475",
    "Candles glowing on tables beside the sea at dusk",
  ),
  filipinoSpread: photo(
    "35482850",
    "A Filipino meal spread served on banana leaves",
  ),
  grilledFish: photo(
    "30085243",
    "Fresh fish grilling on a beach grill",
  ),
  pierIsland: photo(
    "35269338",
    "A wooden pier leading toward a tropical island",
  ),
  boatPier: photo(
    "14013180",
    "A motorboat beside a wooden pier and palms on turquoise water",
  ),
  jettyBoats: photo(
    "16128439",
    "Boats moored beside a long wooden jetty",
  ),
  traditionalBoats: photo(
    "35650901",
    "Traditional boats in a tropical lagoon with limestone cliffs",
  ),
  elNidoBancasTwo: photo(
    "12267682",
    "Traditional boats on clear water among El Nido's green cliffs",
  ),
  whiteBeach: photo(
    "12487047",
    "White sand beach with turquoise water and a mountain backdrop",
  ),
} as const;
