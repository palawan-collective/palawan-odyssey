export type GuideChapter = {
  title: string;
  body: string[];
};

export type CommunityStory = {
  name: string;
  kind: string;
  story: string;
  sights?: string[];
};

export type LocalSight = {
  name: string;
  community: string;
  kind: string;
  story: string;
  note?: string;
};

export type GuideSource = {
  title: string;
  publisher: string;
  href: string;
};

export type DestinationGuide = {
  title: string;
  standfirst: string;
  chapters: GuideChapter[];
  communities: CommunityStory[];
  sights: LocalSight[];
  barangays?: string[];
  barangayContext?: string;
  travelerNote: string;
  sources: GuideSource[];
};

const sources = {
  puertoCityHistory: {
    title: "City history",
    publisher: "City Tourism Office of Puerto Princesa",
    href: "https://citytourism.puertoprincesa.ph/history/",
  },
  puertoLandmarks: {
    title: "Historical landmarks",
    publisher: "City Tourism Office of Puerto Princesa",
    href: "https://citytourism.puertoprincesa.ph/historical-landmarks/",
  },
  puertoAttractions: {
    title: "City tour and attractions",
    publisher: "City Tourism Office of Puerto Princesa",
    href: "https://citytourism.puertoprincesa.ph/city-tour/",
  },
  undergroundRiver: {
    title: "Puerto-Princesa Subterranean River National Park",
    publisher: "UNESCO World Heritage Centre",
    href: "https://whc.unesco.org/en/list/652/",
  },
  plazaCuartel: {
    title: "Plaza Cuartel historical marker",
    publisher: "National Historical Commission of the Philippines",
    href: "https://memory.nhcp.gov.ph/historical-sites/plaza-cuartel/",
  },
  palawanTourism: {
    title: "Palawan destination and attraction listings",
    publisher: "Palawan Tourism, Provincial Government of Palawan",
    href: "https://turismo.palawan.gov.ph/",
  },
  taytayTourism: {
    title: "Taytay destination guide",
    publisher: "Palawan Tourism, Provincial Government of Palawan",
    href: "https://turismo.palawan.gov.ph/destinations/taytay",
  },
  santaIsabel: {
    title: "Kutang Santa Isabel historical marker",
    publisher: "National Historical Commission of the Philippines",
    href: "http://nhcphistoricsites.blogspot.com/2011/10/kutang-santa-isabel.html",
  },
  sanVicenteTourism: {
    title: "San Vicente destination guide",
    publisher: "Palawan Tourism, Provincial Government of Palawan",
    href: "https://turismo.palawan.gov.ph/destinations/san%20vicente",
  },
  sanVicenteHistory: {
    title: "San Vicente: Kasaysayang Lokal / Local History",
    publisher: "Municipal Government of San Vicente",
    href: "https://sanvicentepalawan.gov.ph/wp-content/uploads/2026/03/San-Vicente-Kasaysayang-Lokal_Final-Edited.pdf",
  },
  sanVicenteLaw: {
    title: "Republic Act No. 5821 (1969), creating San Vicente",
    publisher: "Lawphil Project, Arellano Law Foundation",
    href: "https://lawphil.net/statutes/repacts/ra1969/ra_5821_1969.html",
  },
  sanVicenteBarangays: {
    title: "San Vicente population and barangay profile",
    publisher: "Philippine Statistics Authority, MIMAROPA",
    href: "https://rssomimaropa.psa.gov.ph/system/files/publication/2025%20CIF%20-%20Palawan.pdf",
  },
  sanVicentePlan: {
    title: "San Vicente Flagship Tourism Enterprise Zone master plan summary",
    publisher: "Tourism Infrastructure and Enterprise Zone Authority",
    href: "https://tieza.gov.ph/wp-content/uploads/2015/11/Executive-Summary-of-Tourism-Master-Plans-of-San-Vicente-Flagship-Tourism-Enterprise-Zone.pdf",
  },
  portBarton: {
    title: "Port Barton visitor information",
    publisher: "Municipal Government of San Vicente",
    href: "https://sanvicentepalawan.gov.ph/port-barton/",
  },
  sanVicenteCoastProfile: {
    title: "Rhythm of the Sea: Coastal Environmental Profile of San Vicente",
    publisher: "One Ocean / San Vicente coastal profile",
    href: "http://oneocean.org/download/20000126/chapter4.pdf",
  },
  elNidoHistory: {
    title: "History of El Nido",
    publisher: "Municipal Government of El Nido",
    href: "https://elnido.gov.ph/history/",
  },
  elNidoArchaeology: {
    title: "El Nido archaeology expands to Sibaltan",
    publisher: "Municipal Government of El Nido",
    href: "https://elnido.gov.ph/el-nido-archaeology-expands-to-sibaltan-open-site/",
  },
  elNidoHeritage: {
    title: "Barangay Mabini cultural sites: Canovas Ruins, Barriong Lagi and Pinagkulitan Cave",
    publisher: "Municipal Government of El Nido",
    href: "https://elnido.gov.ph/canovas-ruins-idineklara-bilang-barangay-tourism-site-ng-mabini/",
  },
  elNidoRoutes: {
    title: "Seven Wonders of El Nido: regulated island-hopping routes",
    publisher: "Municipal Government of El Nido",
    href: "https://elnido.gov.ph/seven-7-wonders-of-el-nido-rebranding-tours-abcd/",
  },
  elNidoOfficialTourism: {
    title: "El Nido destination guide",
    publisher: "Palawan Tourism, Provincial Government of Palawan",
    href: "https://turismo.palawan.gov.ph/destinations/el%20nido",
  },
  elNidoBarangays: {
    title: "El Nido barangay records",
    publisher: "Philippine Statistics Authority",
    href: "https://psa.gov.ph/classification/psgc/barangays/1705312000",
  },
  linapacanTourism: {
    title: "Linapacan destination guide",
    publisher: "Palawan Tourism, Provincial Government of Palawan",
    href: "https://turismo.palawan.gov.ph/destinations/linapacan",
  },
  linapacanBarangays: {
    title: "Linapacan barangay records",
    publisher: "Philippine Statistics Authority",
    href: "https://psa.gov.ph/classification/psgc/barangays/1705313000",
  },
  caseledan: {
    title: "Caseledan Fort historical-marker report",
    publisher: "Palawan News, reporting the National Museum and Linapacan LGU unveiling",
    href: "https://palawan-news.com/national-museum-linapacan-unveil-caseledan-fort-historical-marker/",
  },
  coronTourism: {
    title: "Coron destination guide",
    publisher: "Palawan Tourism, Provincial Government of Palawan",
    href: "https://turismo.palawan.gov.ph/destinations/coron",
  },
  coronUnesco: {
    title: "Coron Island Natural Biotic Area (Tentative List)",
    publisher: "UNESCO World Heritage Centre",
    href: "https://whc.unesco.org/en/tentativelists/5035/",
  },
  coronICCA: {
    title: "Coron Island: Tagbanwa ancestral domain and community stewardship",
    publisher: "ICCA Consortium",
    href: "https://www.iccaconsortium.org/2017/03/14/the-coron-island-philippines/",
  },
  coronWrecks: {
    title: "The wrecks of Coron Bay",
    publisher: "DIVE Magazine",
    href: "https://divemagazine.com/scuba-diving-travel/wrecks-of-coron-bay-philippines",
  },
  balabacTourism: {
    title: "Balabac destination guide",
    publisher: "Palawan Tourism, Provincial Government of Palawan",
    href: "https://turismo.palawan.gov.ph/destinations/balabac",
  },
  balabacLighthouse: {
    title: "Cape Melville Lighthouse: 1996 landmark resolution",
    publisher: "National Historical Commission of the Philippines",
    href: "https://nhcp.gov.ph/1996-board-resolutions/",
  },
  molbogCulture: {
    title: "Molbog cultural profile",
    publisher: "Bangsamoro Commission for the Preservation of Cultural Heritage",
    href: "https://bcpch.bangsamoro.gov.ph/molbog/",
  },
  molbogICCA: {
    title: "Pusaka koupu-upuan logta lawod bangsa Molbog",
    publisher: "ICCA Registry",
    href: "https://www.iccaregistry.org/en/explore/Philippines/pusaka-koupu-upuan-logta-lawod-bangsa-molbog",
  },
  cuyoTourism: {
    title: "Cuyo destination guide",
    publisher: "Palawan Tourism, Provincial Government of Palawan",
    href: "https://turismo.palawan.gov.ph/destinations/cuyo",
  },
  cuyoFort: {
    title: "Fort Cuyo registry entry",
    publisher: "National Historical Commission of the Philippines",
    href: "https://philhistoricsites.nhcp.gov.ph/registry_database/fort-cuyo/",
  },
  cuyoFestival: {
    title: "Purongitan Festival",
    publisher: "Palawan Tourism, Provincial Government of Palawan",
    href: "https://turismo.palawan.gov.ph/news/purongitan-festival",
  },
  cuyoBarangays: {
    title: "Cuyo barangay records",
    publisher: "Philippine Statistics Authority",
    href: "https://psa.gov.ph/classification/psgc/barangays/1705310000",
  },
} satisfies Record<string, GuideSource>;

export const destinationGuides: Record<string, DestinationGuide> = {
  "puerto-princesa": {
    title: "A harbour city between forest and sea",
    standfirst:
      "Puerto Princesa is more than a gateway. Its story runs from a Spanish-era harbour and a wartime garrison to a living city whose northern edge meets one of the world's great cave-and-river landscapes.",
    chapters: [
      {
        title: "A port with a princess in its name",
        body: [
          "The city was formally founded in 1872, when a Spanish expedition chose a sheltered harbour and began a settlement on the hill above it. The first Mass was celebrated on the ground where the Immaculate Conception Cathedral stands today. In 1911, the American administration made Puerto Princesa the seat of the provincial government; it became a city in 1970.",
          "The name carries both an official history and a local legend. City records connect it to Princess Asunción, daughter of Queen Isabella II; another story remembers a mysterious princess said to walk the harbour on moonlit nights. The city keeps both versions alive rather than choosing one for the visitor.",
        ],
      },
      {
        title: "A city that remembers",
        body: [
          "A short walk through the centre moves between the angular cathedral, shaded Mendoza Park and the remains of Plaza Cuartel. The plaza was a Spanish garrison before it became a Second World War prisoner-of-war camp. On 14 December 1944, Japanese soldiers killed American prisoners there; a small number escaped with help from local people. The NHCP marker makes the site a place for quiet remembrance, not a photo prop.",
          "Further south, Iwahig tells another chapter of the city's history. Founded under American rule in 1904 as an agricultural penal farm, it is still known for a model of custody organised around work across a large landscape rather than a conventional walled prison.",
        ],
      },
      {
        title: "From the harbour to the underground river",
        body: [
          "North-west of the city, the Cabayugan River enters an 8.2-kilometre limestone cave system and eventually meets the sea. The lower section is brackish and responds to the tide — a rare geological meeting of river, cave and ocean. UNESCO recognises the park not only for the river, but for its intact mountain-to-sea habitats, forest, mangrove and wildlife.",
          "In the east, Honda Bay offers an entirely different day: small islands, coral gardens and a wide horizon. Inland, the karst around Tagabinet and the Iwahig riverbanks invite a slower look at the city beyond its central streets.",
        ],
      },
      {
        title: "A river measured, and a city that manages it",
        body: [
          "The City Tourism Office gives the Underground River two numbers that are worth keeping together: 8.2 kilometres of total river length, and a 4.3-kilometre navigable section. The boat ride covers the navigable part of a much longer system. The same source records the 1999 UNESCO heritage designation, the New7Wonders of Nature listing, more than 100 wildlife species and limestone formations over 20 million years old.",
          "Those figures are a reminder that the headline attraction is a managed ecosystem, not a ride. The city also runs the permits, the boats and the visitor rules around it. Treat the queue and the briefing as part of the site, not an obstacle before it.",
        ],
      },
      {
        title: "Community tourism you can name",
        body: [
          "Beyond the underground river, the city promotes community-based tourism with specific operators. Ugong Rock in Tagabinet combines a karst climb with a zipline back down. On the Iwahig River, the Iwahig Community Ecotourism Association runs firefly watching and holds a PATA Gold Award for ecotourism. The Buenavista Viewdeck looks over Ulugan Bay, a deep channel on the mid-western coast.",
          "These are the places where the money stays closest to the people doing the work. Choose them deliberately, and ask what the current conditions are before you set out.",
        ],
      },
    ],
    communities: [
      {
        name: "Poblacion · the heritage walk",
        kind: "City centre",
        story:
          "Start where the city began: the cathedral and Rizal Park, then Mendoza Park and Plaza Cuartel. The walk links the first Spanish settlement with the city's wartime memory and present-day civic life.",
        sights: ["Immaculate Conception Cathedral", "Mendoza Park", "Plaza Cuartel"],
      },
      {
        name: "Sabang & Cabayugan",
        kind: "Forest-to-sea country",
        story:
          "Sabang is the coastal gateway to the subterranean river. The UNESCO property itself spans parkland and several barangays; its scale is a reminder that the boat ride is only one small view into a whole protected ecosystem.",
        sights: ["Puerto-Princesa Subterranean River", "Sabang Beach", "Karst and forest trails"],
      },
      {
        name: "Iwahig",
        kind: "River landscape & living history",
        story:
          "Iwahig's wide agricultural landscape grew out of the American-era penal farm. The river is also known for community-guided firefly watching after dark; sightings are seasonal and depend on weather and river conditions.",
        sights: ["Iwahig Prison and Penal Farm", "Iwahig River fireflies"],
      },
      {
        name: "Tagabinet & Ulugan Bay",
        kind: "Karst hinterland",
        story:
          "The limestone hinterland behind the city is a destination in its own right. Local guides lead visitors to karst viewpoints and cave areas, while the Ulugan Bay road opens into a deep, forest-framed inlet.",
        sights: ["Ugong Rock", "Hundred Caves area", "Ulugan Bay viewpoint"],
      },
    ],
    sights: [
      {
        name: "Puerto-Princesa Subterranean River",
        community: "Sabang · Cabayugan watershed",
        kind: "UNESCO natural heritage",
        story:
          "An 8.2-kilometre underground river flows directly to the sea. Tidal influence reaches into the brackish lower cave, where large chambers and limestone formations make the geology visible at human scale.",
        note: "The park is protected and visitor access is managed. Confirm permits and current arrangements with the park office.",
      },
      {
        name: "Plaza Cuartel",
        community: "Poblacion",
        kind: "National historical site",
        story:
          "A former garrison and wartime camp, now a memorial landscape. The official historical marker records the 14 December 1944 killings and honours those who died and those who escaped.",
        note: "Please approach as a place of remembrance; follow the site's current visitor guidance.",
      },
      {
        name: "Honda Bay",
        community: "Santa Lourdes coast",
        kind: "Island and reef landscape",
        story:
          "A sheltered bay with small islands and coral gardens. City Tourism identifies Snake, Starfish, Luli and Pandan islands among the familiar stops; local boat operators set the route according to conditions.",
      },
      {
        name: "Mendoza Park & the Cathedral",
        community: "Poblacion",
        kind: "City heritage",
        story:
          "The cathedral's parish history reaches back to the first Mass in 1872; the angular present church was completed in 1961. Mendoza Park honours physician and wartime resistance leader Dr. Higinio Mendoza.",
      },
      {
        name: "Iwahig River at dusk",
        community: "Iwahig",
        kind: "Community nature experience",
        story:
          "A quiet river journey at night is the setting for community-guided firefly watching. The lights are living wildlife, not a guaranteed show; the stillness and dark riverbanks are part of the experience.",
      },
    ],
    travelerNote:
      "The underground river, heritage sites and community nature activities have separate operators, access rules and seasonal conditions. We do not publish indicative prices or promise wildlife sightings; ask local authorities before you set out.",
    sources: [
      sources.puertoCityHistory,
      sources.puertoLandmarks,
      sources.puertoAttractions,
      sources.undergroundRiver,
      sources.plazaCuartel,
    ],
  },

  taytay: {
    title: "A fortified harbour at the edge of the islands",
    standfirst:
      "Taytay was never just a point between Puerto Princesa and El Nido. A stone fort still faces its bay; beyond it, a deep sound, freshwater lake and island settlements keep the coast in motion.",
    chapters: [
      {
        title: "The fort above the water",
        body: [
          "Fort Santa Isabel began in 1667 as a wooden palisade built under Augustinian Recollect missionaries. The National Historical Commission's marker records its later rebuilding in stone, with four bastions, under Governor Fernando Manuel de Bustillo. The fort watched both trading boats and raiding vessels crossing the bay.",
          "That history is not a simple story of a fort against pirates: it is also a record of Spanish military presence, missionary expansion and the many coastal communities caught between competing powers. Read the marker, look out across the harbour, and let the view hold both histories.",
        ],
      },
      {
        title: "A sound with two characters",
        body: [
          "On the west side, Malampaya Sound opens into a broad system of sheltered bays, coves, rivers and islands. Its inner water is shallow and brackish; the outer sound meets the sea. Mangroves, seagrass, coral and fishing grounds make it a working landscape as much as a visitor destination.",
          "The inner sound is known as habitat for the critically endangered Irrawaddy dolphin. A sighting is never guaranteed; any wildlife trip should be quiet, locally guided and respectful of distance.",
        ],
      },
      {
        title: "Forest, lake and limestone islands",
        body: [
          "Away from the waterfront, Lake Manguao brings a freshwater horizon to a province more often imagined as saltwater. Around the municipality, forested ridges give way to waterfalls, white beaches and the limestone shapes of the Pabellon Islands.",
          "The geography changes from barangay to barangay. A day in Poblacion is not the same as a trip into the sound or an island crossing; ask the municipal tourism office which communities and routes are currently welcoming visitors.",
        ],
      },
      {
        title: "The first capital",
        body: [
          "Taytay was once the first capital of Palawan. That administrative history explains more than a plaque: the old town has government buildings, a parish, a harbour and a fort in a compact waterfront, all shaped by its early role in the province.",
          "The capital moved on, but Taytay's civic life did not. The municipal government still runs health, social welfare, business permits, treasury and agriculture offices across the town, alongside a municipal information office that answers visitor questions directly. Reading the town as a working capital, not a pass-through, changes what you notice.",
        ],
      },
      {
        title: "A town that works",
        body: [
          "The municipal website lists the services a visitor rarely thinks about: civil registry, the municipal health office, social welfare, business permits through the national eLGU system, property assessment, treasury collection and fisheries programs. These are the structures that hold a coastal municipality together between tourism seasons.",
          "For a traveller, that translates into small useful habits: go to the municipal hall for authoritative local questions, respect that offices keep weekday hours, and understand that a boatman or barangay guide may also be a fisher, farmer or parent who knows the water better than any brochure.",
        ],
      },
    ],
    communities: [
      {
        name: "Poblacion",
        kind: "Heritage waterfront",
        story:
          "The old town waterfront is the place to understand Taytay's seafaring position. Fort Santa Isabel stands beside the bay, a defensive structure that became the town's most visible historical landmark.",
        sights: ["Fort Santa Isabel", "Santa Monica Parish", "Taytay Bay"],
      },
      {
        name: "New Guinlo & the inner sound",
        kind: "Fishing communities",
        story:
          "New Guinlo faces the protected inner sound, where fishing is part of everyday life. The landscape is better read from a small local boat than from a resort brochure: mangrove edges, quiet channels and working shorelines.",
        sights: ["Malampaya Sound", "Mangrove channels", "Community fishing grounds"],
      },
      {
        name: "Casian & the island groups",
        kind: "Island communities",
        story:
          "Casian and the scattered islands sit within a large municipal seascape. Island names on a chart do not imply public access; ask local operators about permissions, sea state and the communities whose waters you cross.",
        sights: ["Casian Island group", "Taytay Bay", "Pabellon Islands"],
      },
      {
        name: "Lake Manguao",
        kind: "Freshwater hinterland",
        story:
          "A forest-framed freshwater lake and an important quiet counterpoint to the coast. It is known for birdlife and ecological value; the best visit begins with a local guide, not a fixed promise of sightings.",
        sights: ["Lake Manguao", "Pagdanan range"],
      },
    ],
    sights: [
      {
        name: "Fort Santa Isabel",
        community: "Poblacion",
        kind: "Historical fortification · 1667 onward",
        story:
          "First a wooden fort, then a stone stronghold with four named bastions. The NHCP marker describes its place in the Spanish colonial defence of the Paragua coast; the bay below is still a working harbour.",
        note: "A living heritage site. Check local opening and restoration access before visiting; do not climb or touch fragile masonry.",
      },
      {
        name: "Malampaya Sound Protected Landscape and Seascape",
        community: "New Guinlo and surrounding coastal barangays",
        kind: "Protected marine and terrestrial landscape",
        story:
          "A complex of sheltered bays, coves, rivers, mangroves, seagrass and coral. The inner sound is important habitat for Irrawaddy dolphins and a major part of local fishing life.",
        note: "Choose a local, low-noise operator. Wildlife encounters are never guaranteed.",
      },
      {
        name: "Lake Manguao",
        community: "Poblacion hinterland",
        kind: "Freshwater lake and birdlife",
        story:
          "Palawan's largest freshwater lake is a place to listen as much as look: forest, open water and birds crossing the canopy. It rewards a guide who knows the lake rather than a rushed itinerary.",
      },
      {
        name: "Kuyawyaw Falls",
        community: "Inland Taytay",
        kind: "Forest walk and waterfalls",
        story:
          "A series of cascades reached through tropical forest. The walk, water levels and safe access vary; ask a local guide about trail conditions before planning a swim.",
      },
      {
        name: "The Pabellon Islands",
        community: "Taytay Bay",
        kind: "Limestone islands and sea caves",
        story:
          "Pabellon's limestone forms a striking island silhouette in Taytay Bay. The surrounding coast is known for white sand, rock formations and sheltered water; boat access depends on weather and local arrangements.",
      },
    ],
    barangays: [
      "Abongan", "Alacalian", "Banbanan", "Bantulan", "Baras", "Batas", "Bato", "Beton", "Busy Bees", "Calawag", "Casian", "Cataban", "Debangan", "Dipla", "Libertad", "Liminangcong", "Maytegued", "Minapla", "New Guinlo", "Old Guinlo", "Paglaum", "Paly", "Pamantolon", "Pancol", "Poblacion", "Pularaquen", "San Jose", "Sandoval", "Silanga", "Talog", "Tumbod",
    ],
    barangayContext:
      "Taytay is a large municipality of 31 barangays. These are its official barangay names; the community stories above focus on places with a clear connection to the visitor route, local history or listed sights.",
    travelerNote:
      "The sound, lake, falls and island routes are living protected landscapes. Conditions, wildlife and permissions change; coordinate access with local tourism offices and community guides.",
    sources: [sources.taytayTourism, sources.santaIsabel, sources.palawanTourism],
  },

  "san-vicente": {
    title: "Ten barangays, one long north-west coast",
    standfirst:
      "San Vicente's story is written across its villages: Tagbanua places, Cuyonon and Agutaynen arrivals, a muddy sitio called Malagnang, and a coastline where fishing, farming and the sea still set the pace.",
    chapters: [
      {
        title: "Malagnang becomes San Vicente",
        body: [
          "Local history places the beginning of the present town in 1952, when families from Manamoc in the Cuyo islands settled at Malagnang — literally a muddy place — then a sitio of Kemdeng. More Cuyonon and Agutaynen families followed. When the community disagreed over its patron saint, local memory says the choice was drawn by lot: Saint Vincent Ferrer was selected over Saint Isidro Labrador, and Malagnang took the name San Vicente.",
          "The municipality was created by Republic Act No. 5821 in 1969 from barrios previously belonging to Taytay and Puerto Princesa. It began functioning as a municipality in 1972. That border is part of its story: the north remembers Taytay, the south Puerto Princesa, and the communities in between made a town of their own.",
        ],
      },
      {
        title: "A coast shaped by work, not only by sand",
        body: [
          "Long Beach is roughly fourteen kilometres of pale sand, running through Poblacion, New Agutaya, San Isidro and Alimanguan. It is a beautiful landscape, but it is also the front yard of fishing and farming communities. TIEZA's tourism plan identifies distinct coastal clusters rather than one continuous resort strip; read the beach through the villages that border it.",
          "Further north, Port Barton looks out to reef, islands and a sheltered bay. Inland, forest and waterfalls break the coastline's rhythm. The municipality's older coastal profile records ten barangays and local oral histories; the current page uses the ten barangay names listed by the PSA and municipal sources.",
        ],
      },
      {
        title: "A name is a small archive",
        body: [
          "Alimanguan recalls the crab-filled mangroves of its Tagbanua settlers. Binga remembers a shell. Port Barton was once known as Itaytay in a local history account. New Agutaya's name speaks of families who crossed from Agutaya; New Canipo's story begins with Cuyo boat arrivals. These are community memories, not a single official master narrative, and the stories belong first to the people who keep them.",
          "Visitors can walk the Long Beach, but the deeper encounter is a conversation with the coastal villages, a locally guided boat day or a quiet visit to a mangrove and waterfall. Ask before photographing people, homes or cultural activities.",
        ],
      },
      {
        title: "Getting your bearings: airport, road, beach",
        body: [
          "San Vicente is not one arrival point. The municipality is reached by air and by road, and the coast is long enough that where you land changes the trip. Long Beach runs through Poblacion, New Agutaya, San Isidro and Alimanguan; Port Barton is reached separately, by road and then boat.",
          "Decide which address you are visiting before you book: the town centre for the market and municipal offices, a Long Beach barangay for the shoreline, or Port Barton for the islands. The distances look short on a map and run slower on the ground.",
        ],
      },
    ],
    communities: [
      {
        name: "Poblacion",
        kind: "Town centre · Long Beach",
        story:
          "Once the sitio of Malagnang, Poblacion is where the municipality's founding story begins. The beach starts here, but so do the public market, municipal life and the annual Malagnang observance.",
        sights: ["Long Beach", "San Vicente Ferrer parish area", "Malagnang story"],
      },
      {
        name: "New Agutaya",
        kind: "Coastal barangay · Long Beach",
        story:
          "The name carries a migration history: early families came from Agutaya in north-eastern Palawan. Today its shoreline is one of the village stretches that make up Long Beach.",
        sights: ["Long Beach", "Coastal village life"],
      },
      {
        name: "San Isidro",
        kind: "Coastal barangay · Long Beach",
        story:
          "An older local profile records the place-name Emeg before the barangay took the name of its patron saint. Its shoreline belongs to Long Beach, while the settlement remains a community first and a viewpoint second.",
        sights: ["Long Beach", "Bokbok Point area"],
      },
      {
        name: "Alimanguan",
        kind: "Fishing village · Long Beach",
        story:
          "Local history links the barangay's name to alimango — crab — and the mangroves that sustained the first Tagbanua settlers. It is the northern end of Long Beach and a good place to understand the relationship between the coast and fishing work.",
        sights: ["Long Beach", "Lapus-Lapus rock formation", "Baroto Festival"],
      },
      {
        name: "Binga",
        kind: "Northern coastal barangay",
        story:
          "A 1990s coastal profile records a Tagbanua origin story for the name: after a storm, people found shells called binga along the shore. The northern coast is quieter and more boat-dependent than the municipal centre.",
        sights: ["Binga shoreline", "Island and reef routes"],
      },
      {
        name: "New Canipo",
        kind: "Remote coastal barangay",
        story:
          "A local profile remembers settlers arriving from Cuyo by pangko, traditional sailing craft. New Canipo's relative remoteness is part of its character; access is by sea and must be arranged with local knowledge.",
        sights: ["New Canipo coast", "Sea routes toward Alimanguan"],
      },
      {
        name: "Santo Niño",
        kind: "Coastal barangay",
        story:
          "An older community profile records an earlier name, Irawan, before the barangay adopted the name of the Child Jesus. The exposed shore and sea conditions matter here: this is a place to visit with local advice, not a fixed boat schedule.",
        sights: ["Santo Niño coast", "Local fishing shore"],
      },
      {
        name: "Kemdeng · New Villa Fria",
        kind: "Historic settlement · south coast",
        story:
          "Kemdeng is the older name remembered by Tagbanua residents and the landscape in which Malagnang first appears in San Vicente's town story. A local history account notes that Tagbanua families moved toward Upper Kemdeng as new settlement expanded.",
        sights: ["Kemdeng coast", "Daplac Cove area", "Local forest and farmland"],
      },
      {
        name: "Port Barton",
        kind: "Coastal barangay · island gateway",
        story:
          "Port Barton is not a separate municipality: it is a barangay of San Vicente. A local coastal history records an earlier settlement called Itaytay, and describes Tagbanua communities, logging-era change and the later growth of the village around its calm bay.",
        sights: ["Port Barton Beach", "Inaladelan Island", "Twin Reef", "Waterfall walks"],
      },
      {
        name: "Caruray",
        kind: "Southern barangay · forest and coast",
        story:
          "Caruray is San Vicente's southernmost barangay, a broad rural territory of coast and inland settlements. Older local profiles record a Tagbanua place-name story here; today the area is best approached as a community landscape rather than a single attraction.",
        sights: ["Caruray coast", "Forest and farm landscape"],
      },
    ],
    sights: [
      {
        name: "Long Beach",
        community: "Poblacion · New Agutaya · San Isidro · Alimanguan",
        kind: "Four barangays, one coastline",
        story:
          "Around fourteen kilometres of shoreline cross four barangays. The beach is often described as one continuous stretch, but two rocky headlands divide it into distinct coves. Walk a section slowly; each village gives the coast a different human scale.",
        note: "The tide and sea state change the walk between coves. Ask locally before swimming or crossing exposed rock.",
      },
      {
        name: "Port Barton islands",
        community: "Port Barton",
        kind: "Reef, sandbar and island day",
        story:
          "Local boat routes visit a changing selection of islands and reefs, including Inaladelan, Twin Reef and nearby sandbars. Inaladelan was formerly called German Island; the current local name is used here.",
        note: "Use an authorised local boat operator; reef conditions, access and routes change.",
      },
      {
        name: "Bigaho Falls",
        community: "Bigaho village · Port Barton area",
        kind: "Freshwater and forest walk",
        story:
          "A waterfall inland from the coast, reached by boat and a local walk. Its meaning is in the transition from saltwater to shade and fresh water; trail and pool conditions vary with rain.",
        note: "Arrange a local guide and check water levels before swimming.",
      },
      {
        name: "Pamuayan Falls",
        community: "Pamuayan · Port Barton area",
        kind: "Forest path",
        story:
          "A forest-side waterfall and freshwater stop known from the Port Barton area. The path is part of the attraction; leave time for the walk and follow local guidance rather than treating the falls as a quick photo stop.",
      },
      {
        name: "Tugdunan mangroves",
        community: "Port Barton and the sound-side coast",
        kind: "Mangrove ecosystem",
        story:
          "The municipality's mangroves hold the shoreline together and shelter a rich coastal nursery. A small boat or kayak with a local guide offers a quieter way to read the coast than another beach stop.",
      },
      {
        name: "Lapus-Lapus rock & Bato ni Ningning",
        community: "Alimanguan and the northern coast",
        kind: "Coastal viewpoint and rock formation",
        story:
          "The northern coastline is known for its rocky profiles and open views over Long Beach. Access to exposed rocks depends on tide and conditions; take the view from safe ground and follow local advice.",
      },
    ],
    barangays: [
      "Alimanguan", "Binga", "Caruray", "Kemdeng (New Villa Fria)", "New Agutaya", "New Canipo", "Poblacion", "Port Barton", "San Isidro", "Santo Niño",
    ],
    barangayContext:
      "The ten barangays are the municipality's communities, not a list of resorts. The stories above draw on the San Vicente municipal local-history book, the coastal environmental profile and TIEZA's Long Beach plan. Some older place-name accounts are oral history and are presented as such.",
    travelerNote:
      "The Long Beach, reefs, waterfalls and mangroves are working landscapes. Respect private land, ask before photographing residents, and arrange marine trips with local operators. Weather, tides and access may change.",
    sources: [sources.sanVicenteHistory, sources.sanVicenteLaw, sources.sanVicenteBarangays, sources.sanVicentePlan, sources.sanVicenteTourism, sources.sanVicenteCoastProfile],
  },

  "port-barton": {
    title: "Itaytay, a bay and a barangay that faces the islands",
    standfirst:
      "Port Barton is a barangay in San Vicente, not a standalone municipality. Its story begins with a Tagbanua coastal settlement and continues through a sheltered bay, reef routes and the quiet work of a village that lives beside the sea.",
    chapters: [
      {
        title: "Before the name on the map",
        body: [
          "The San Vicente coastal profile records the old settlement name Itaytay and Tagbanua families living around the bay before the twentieth century. Later histories describe logging-era arrivals in the 1930s and a gradual change in the settlement. Local accounts connect the modern name Port Barton with an English surveyor named Burton; the exact naming story remains a local-history account rather than a definitive archival record.",
          "Port Barton became a barangay of the newly formed municipality of San Vicente. Its identity today is still that of a coastal village: boats leave from the beach, the bay is part of daily life, and the islands are reached in small local craft.",
        ],
      },
      {
        title: "A village on the edge of the reef",
        body: [
          "A day on the water connects sandbars, reefs and small islands. Inaladelan Island, once known to visitors as German Island, now appears on local listings by its present name. Twin Reef and other snorkelling sites are part of a living marine landscape, not a theme park; coral is fragile and wildlife sightings are never promised.",
          "On land, the route changes from the main cove to forest paths and waterfalls. Bigaho and Pamuayan are freshwater counterpoints to the bay, and the walk to them is part of the visit.",
        ],
      },
      {
        title: "The next turn is always local",
        body: [
          "Port Barton works best when the day is shaped with its residents. Ask a licensed local boat operator which route is open, where the sea is calm, and whether a waterfall trail is passable. Take your rubbish back to shore, keep distance from turtles and never stand on coral.",
          "There are no fixed claims here about price, boat frequency or wildlife. Those details belong to the current local operator and conditions on the day.",
        ],
      },
      {
        title: "A barangay, with a municipality behind it",
        body: [
          "Port Barton is a barangay of San Vicente, not a standalone municipality. That matters for permits, health services and expectations: the municipal government and its offices are in the town centre, while the boats and guesthouses are on the bay. When someone says Port Barton, ask whether they mean the beach village or the wider barangay.",
          "The other rule is the sea. Islands, reefs and waterfall trails each depend on weather, tide and a local operator. Leave a day of slack and treat every activity as a possibility, not a guaranteed product.",
        ],
      },
    ],
    communities: [
      {
        name: "Port Barton proper",
        kind: "Barangay centre · San Vicente",
        story:
          "The sandy lanes and main beach form a compact village, not a resort strip. The barangay remains a fishing community as well as the departure point for boat trips.",
        sights: ["Port Barton Beach", "Community boat landing", "Local market and chapel"],
      },
      {
        name: "Inaladelan & the island route",
        kind: "Offshore islands",
        story:
          "Inaladelan is the island's local name; older travel references call it German Island. The surrounding waters include several reefs and low islands visited by boat, subject to access and marine conditions.",
        sights: ["Inaladelan Island", "Exotic Island", "Twin Reef", "Starfish sandbar"],
      },
      {
        name: "Pamuayan & Bigaho",
        kind: "Waterfall country",
        story:
          "The forest paths and small waterfalls are a different side of the barangay. Go with someone who knows the trail, ask about recent rain and bring footwear that can handle wet ground.",
        sights: ["Pamuayan Falls", "Bigaho Falls"],
      },
    ],
    sights: [
      {
        name: "Port Barton Beach",
        community: "Port Barton proper",
        kind: "Village waterfront",
        story:
          "The bay is the village's front door. It is where local boats land, where the day starts early and where the sunset belongs to everyone who lives along the shore.",
      },
      {
        name: "Inaladelan Island",
        community: "Offshore from Port Barton",
        kind: "Island and beach",
        story:
          "A white-sand island and familiar stop on local boat routes. The name German Island remains in older guides; use Inaladelan, the local name, when asking for directions.",
        note: "The island is privately managed; confirm access and current arrangements with the local tourism office or operator.",
      },
      {
        name: "Twin Reef & the marine sanctuary",
        community: "Port Barton waters",
        kind: "Snorkelling and marine life",
        story:
          "Shallow reef makes this a popular snorkelling area. Look without touching: even healthy coral breaks easily, and fish and turtles need space.",
      },
      {
        name: "Bigaho Falls",
        community: "Bigaho",
        kind: "Waterfall and forest walk",
        story:
          "Reached by boat and a short land approach from Bigaho village. The walk runs through greenery to a freshwater pool; check the trail and water after heavy rain.",
      },
      {
        name: "Pamuayan Falls",
        community: "Pamuayan",
        kind: "Freshwater trail",
        story:
          "A quieter forest waterfall near the bay. Local knowledge is the difference between a good walk and a lost afternoon; hire a community guide.",
      },
    ],
    travelerNote:
      "Port Barton is one barangay within San Vicente. Boat departures, protected-area rules and access to private islands are set locally and can change with weather. Please do not treat wildlife or coral as a guaranteed encounter.",
    sources: [sources.portBarton, sources.sanVicenteTourism, sources.sanVicenteCoastProfile],
  },

  "el-nido": {
    title: "Bacuit Bay, Talindak and the name of a nest",
    standfirst:
      "El Nido is not only a coastline of limestone islands. It is also an old Tagbanua settlement, a trading landscape, a place of archaeological discoveries and a living town whose name comes from the swiftlets nesting in its cliffs.",
    chapters: [
      {
        title: "Talindak, Bacuit, El Nido",
        body: [
          "The municipal history traces the earliest recorded settlement to Talindak, a Tagbanua village near present-day Langeb-Langeban in Barangay Aberawan. The Spanish called the municipality Bacuit in 1890; it became independent from Taytay in 1916. Republic Act No. 1140 changed the name to El Nido on 17 June 1954, after the edible swiftlet nests collected from the crevices of the limestone cliffs.",
          "The name is an invitation to look closely. The cliffs are not empty scenery: swiftlets nest there, and for generations the collection of nests has been seasonal work. The story of the bay is also the story of the people who know its caves, tides and safe passages.",
        ],
      },
      {
        title: "The bay is ancient; the tourism is recent",
        body: [
          "El Nido's limestone took shape over geological time, but human presence is visible in the archaeological record. The Municipal Government describes early cultural deposits and cremation sites in Dewil Valley, while the National Museum's work at Leta-Leta Cave on Lagen Island recovered Neolithic materials, including pottery and the celebrated Yawning Jar.",
          "A later trading community flourished at Sibaltan. Tang- and Ming-era ceramics recorded by the municipal archaeology program point to northern Palawan's place in wider maritime exchange, long before island-hopping became the bay's best-known story.",
        ],
      },
      {
        title: "A protected seascape, not a free-for-all",
        body: [
          "Big Lagoon, Small Lagoon, Hidden Beach, Cadlao and the islands of Bacuit Bay are beautiful because the limestone, reef and water remain connected. The municipality has changed and split tour routes over time to respond to crowding and carrying capacity. Route names, access rules and permitted stops are time-sensitive; verify the current programme locally.",
          "On land, Sibaltan, New Ibajay and Mabini offer a different El Nido: archaeology, mangroves, an old sawmill site and village life. Build time for one of these places and the bay begins to feel like a home, not a backdrop.",
        ],
      },
      {
        title: "A bay inside a larger protected area",
        body: [
          "El Nido is not only the postcard bay. The municipality lies at the northern tip of Palawan, between the South China Sea and the Sulu Sea, about 420 kilometres south-west of Manila. The Municipal Tourism Office places it within the El Nido–Taytay Managed Resource Protected Area, which takes in the 45 islands and islets of the Bacuit Archipelago.",
          "That framing matters when you read a tour map. The islands are the visible part of a protected landscape that also includes forest, mangroves, reefs and the communities living among them. The bay is not a theme park with a boundary; it is a working protected area with people in it.",
        ],
      },
      {
        title: "Arriving well: the airport, the van, the accredited operator",
        body: [
          "There are two common ways in. Flights from Manila, Cebu or Clark reach Lio Airport (ENI) in about an hour and fifteen minutes. The alternative is Puerto Princesa (PPS), then a van or private car of roughly five to six hours. The Municipal Tourism Office is explicit about the next step: book and transact only with Department of Tourism-accredited accommodation, travel agencies and establishments.",
          "Accreditation is not a luxury badge. It is how safety, environmental responsibility and business permits are checked. Ask to see it before you hand over a deposit, and treat an operator who cannot show it as a reason to walk away.",
        ],
      },
    ],
    communities: [
      {
        name: "Buena Suerte · the old town centre",
        kind: "Poblacion · waterfront",
        story:
          "The municipal history says the organised settlement shifted toward Cabigsing, in present-day Buena Suerte. The main port and working town remain here, with the bay always in view.",
        sights: ["El Nido town", "Bacuit Bay boat landings", "Taraw viewpoint area"],
      },
      {
        name: "Aberawan · the Talindak story",
        kind: "Barangay · cultural history",
        story:
          "The municipality locates the early Tagbanua village of Talindak near Langeb-Langeban in Aberawan. Its name survives in local historical accounts as the first recorded name for the settlement that became El Nido.",
        sights: ["Langeb-Langeban area", "Bacuit Bay"],
      },
      {
        name: "New Ibajay · Dewil Valley",
        kind: "Barangay · archaeology",
        story:
          "Dewil Valley is home to Ille Cave, a key archaeological site in northern Palawan. Researchers have recorded cultural deposits, burials and evidence of long human presence. Visit only with current permits and the appropriate local guide.",
        sights: ["Ille Cave", "Dewil Valley", "Sinalakan Karst"],
      },
      {
        name: "Sibaltan · a trading shore",
        kind: "Barangay · Cuyonon history",
        story:
          "The Municipal Government's archaeology program describes a trading community at Sibaltan, with imported ceramics among the finds. The Pamaragua festival celebrates Cuyonon migration from Cuyo to Paragua — a living history of movement across the sea.",
        sights: ["Sibaltan archaeological sites", "Pamaragua Festival", "Coastal heritage"],
      },
      {
        name: "Mabini · the Canovas ruins",
        kind: "Barangay · industrial heritage",
        story:
          "The local government records the Canovas sawmill, built in 1923, as Palawan's first sawmill. The nearby beach and cave are community places as much as points of interest; their protection depends on low-impact visits.",
        sights: ["Canovas Ruins", "Barriong Lagi Beach", "Pinagkulitan Cave"],
      },
      {
        name: "Bebeladan · the cave coast",
        kind: "Barangay · limestone and archaeology",
        story:
          "Bebeladan is associated with Cudugnon Cave, a limestone cave and archaeological site reached from the sea. The cave's finds and the bay's swiftlet landscape make it a place to travel with a guide and to leave exactly as you found it.",
        sights: ["Cudugnon Cave", "Cathedral Cave", "Bacuit Bay"],
      },
      {
        name: "Corong-Corong & Masagana",
        kind: "Town-side barangays",
        story:
          "These town-side communities sit close to the working waterfront and the changing light across Bacuit Bay. They offer the everyday side of El Nido: boat landings, family businesses and the evening walk along the shore.",
        sights: ["Corong-Corong Beach", "Town waterfront"],
      },
      {
        name: "Bucana, Villa Libertad & the northern coast",
        kind: "North coast barangays",
        story:
          "The northern barangays stretch toward the open coast, where the town thins into beaches, fields and smaller settlements. Nacpan and the nearby twin beaches are well-known, but local conditions and access vary by season.",
        sights: ["Nacpan Beach", "Twin Beach viewpoint", "Northern coast"],
      },
    ],
    sights: [
      {
        name: "Big Lagoon & Small Lagoon",
        community: "Miniloc Island · Bacuit Bay",
        kind: "Limestone lagoon",
        story:
          "Two enclosed waters framed by sheer karst. They are managed as distinct visitor sites; municipal route plans have changed over time to address carrying capacity.",
        note: "Check current route, permit and visitor rules with the Municipal Tourism Office before travel.",
      },
      {
        name: "Cudugnon Cave",
        community: "Bebeladan",
        kind: "Cave archaeology",
        story:
          "A sea-access cave where pottery and other archaeological materials have been reported. It connects the island landscape to a much longer human story than the modern tourism trail.",
        note: "Use a local guide; do not remove, touch or disturb any cultural material.",
      },
      {
        name: "Ille Cave & Dewil Valley",
        community: "New Ibajay",
        kind: "Archaeological landscape",
        story:
          "One of northern Palawan's most important archaeological areas. The cave and valley preserve evidence of early habitation and changing burial and settlement practices.",
        note: "Access is managed; confirm permits and current opening with the site museum or municipal office.",
      },
      {
        name: "Sibaltan",
        community: "Sibaltan",
        kind: "Trading history and living culture",
        story:
          "A coastal barangay whose archaeological record points to historic exchange. The Pamaragua celebration carries a Cuyonon story of migration into Paragua, the old name for Palawan.",
      },
      {
        name: "Canovas Ruins",
        community: "Mabini",
        kind: "Industrial heritage",
        story:
          "The municipal government records the Canovas sawmill as the first sawmill in Palawan, built in 1923. The ruins are a reminder that El Nido's history is also agricultural, industrial and local.",
        note: "This is a community heritage site, not a restored museum. Ask locally about access and respect the structure.",
      },
      {
        name: "Cadlao Lagoon & the bay islands",
        community: "Bacuit Bay",
        kind: "Marine and karst landscape",
        story:
          "Cadlao and the surrounding islands make the archipelago feel larger than any single tour route. Small boats and kayaks are part of how the bay is experienced; reefs and cliffs are living habitats.",
      },
    ],
    barangays: [
      "Aberawan", "Bagong Bayan", "Barotuan", "Bebeladan", "Bucana", "Buena Suerte", "Corong-Corong", "Mabini", "Maligaya", "Manlag", "Masagana", "New Ibajay", "Pasadeña", "San Fernando", "Sibaltan", "Teneguiban", "Villa Libertad", "Villa Paz",
    ],
    barangayContext:
      "The PSA lists 18 barangays in El Nido. The stories above focus on communities with documented heritage sites, archaeological work, visitor access or an important connection to the bay. The remaining barangays are part of the lived municipality, not attractions to be reduced to a checklist.",
    travelerNote:
      "El Nido's access rules and island tour itineraries change as carrying-capacity plans evolve. Verify current routes and permits locally. Archaeological sites and community spaces require permission and a local guide.",
    sources: [sources.elNidoHistory, sources.elNidoArchaeology, sources.elNidoHeritage, sources.elNidoRoutes, sources.elNidoOfficialTourism, sources.elNidoBarangays],
  },

  linapacan: {
    title: "Between two famous bays, a history of its own",
    standfirst:
      "Linapacan is often treated as the blue-water passage between El Nido and Coron. Its ten island barangays, fishing communities and overgrown stone fort deserve more than a ferry-window glance.",
    chapters: [
      {
        title: "An island municipality, made in 1954",
        body: [
          "Linapacan became a separate municipality in 1954, when islands previously administered from Coron were formed into a new local government with its seat at San Miguel. The archipelago remains maritime by nature: boat travel connects its barangays, markets and schools.",
          "The municipal name is used for an island group of more than fifty islands and islets. That number describes a scattered seascape, not fifty ready-made tourist stops. Many islands are lived on, privately held or environmentally sensitive.",
        ],
      },
      {
        title: "The fort in the forest",
        body: [
          "At Caseledan, remnants of a Spanish-era fort sit under trees on the western side of Linapacan Island. A historical-marker ceremony in 2022, involving the National Museum and local government, brought renewed attention to the place and its role in defending a remote settlement during a time of maritime raids.",
          "The fort is not a reconstructed attraction. It is a fragile ruin in a community landscape; access should be arranged with a local guide, and masonry should never be climbed or disturbed.",
        ],
      },
      {
        title: "The passage is a lived sea",
        body: [
          "Linapacan's clear water, reefs and sheltered beaches are part of the reason multi-day island passages travel here. The sea is also a livelihood and a route to school, market and family. The best way to see the islands is with local boat crews who know the tide and the weather.",
          "San Miguel and San Nicolas are the main named settlements; smaller island barangays are reached by boat. Plan gently, carry supplies responsibly and follow local advice about where landing is welcome.",
        ],
      },
      {
        title: "The municipal hall on San Miguel",
        body: [
          "Linapacan's local government sits in Barangay San Miguel, on the main island. The municipal hall houses the Office of the Vice Mayor, the Municipal Council and the Rural Health Unit, while a Tourism Information Center assists visitors and social services are coordinated with the provincial government. Offices generally run weekdays from 8:00 to 17:00.",
          "That is the practical centre of the archipelago: the place to ask about boats, conditions and which islands are welcoming visitors. Go there before you go to the water.",
        ],
      },
      {
        title: "Four ways the LGU frames a visit",
        body: [
          "The municipal website groups visitor activity into four categories: island-hopping and day tours, multi-day expedition cruises, cultural and community-based activities, and camping and accommodation. The categories are a useful map of what the islands actually offer beyond a beach stop.",
          "They also imply different levels of commitment. A day tour is one boat and one crew; an expedition cruise is a moving base; community activities depend on hosts; camping needs supplies and permission. Decide which kind of trip you are taking before you arrive, and arrange it with local operators.",
        ],
      },
    ],
    communities: [
      {
        name: "San Miguel",
        kind: "Poblacion · main island",
        story:
          "The municipal centre and an important landing point. San Miguel is the place to arrange local transport, ask about sea conditions and meet the people who know which reefs and beaches are safe to visit.",
        sights: ["San Miguel Marine Protected Area", "Eli Caves", "Señora Cave"],
      },
      {
        name: "Maroyogroyog & Caseledan",
        kind: "Barangay · heritage landscape",
        story:
          "Caseledan Fort is associated with this part of the island. The ruins lie away from the main town; local guidance is essential, both for finding the site and for understanding its place in the community.",
        sights: ["Caseledan Spanish Fort", "Caseledan coast"],
      },
      {
        name: "San Nicolas",
        kind: "Island settlement",
        story:
          "A second larger settlement across the main island from San Miguel. The connection between the villages is as much a part of Linapacan's story as the better-known crossing between El Nido and Coron.",
        sights: ["Local shoreline", "Island routes"],
      },
      {
        name: "The outer islands",
        kind: "Ten island barangays · fifty-plus islets",
        story:
          "Barangonan, Cabunlawan, Calibangbangan, Decabaitot, Nangalao, New Culaylayan, Pical and other island communities are reached by sea. Each has its own landing places and local rules; an uninhabited-looking beach is not automatically public.",
        sights: ["Patuyo Beach", "Magransing Island", "Inapupuan Island", "Ginto Island"],
      },
    ],
    sights: [
      {
        name: "Caseledan Spanish Fort",
        community: "Caseledan · Maroyogroyog",
        kind: "Colonial-era fort ruins",
        story:
          "A remote stone fort whose historical marker was unveiled by the National Museum and the local government in 2022. Its story sits within the larger network of forts built along Palawan's old maritime routes.",
        note: "Arrange access with a local guide. The fort is fragile and overgrown; do not climb walls or remove stones.",
      },
      {
        name: "San Miguel Marine Protected Area",
        community: "San Miguel",
        kind: "Reef and shoreline",
        story:
          "A community marine area near the principal settlement. Snorkelling is a way to look at the reef, not a reason to touch it; ask local guides where entry is permitted.",
      },
      {
        name: "Eli Caves & Señora Cave",
        community: "Linapacan island group",
        kind: "Limestone caves",
        story:
          "The island group's caves are part of a karst landscape shaped by water over long periods. Their interiors are sensitive, and cave visits should be guided and low impact.",
        note: "Confirm access and tide conditions with a local guide; no cave is safe to enter in all weather.",
      },
      {
        name: "Patuyo & Magrasing",
        community: "Outer islands",
        kind: "Beach and reef",
        story:
          "Named in the provincial tourism listing among Linapacan's islands and beaches. The attraction is the quiet reef-and-sand landscape, not a promise of facilities or private access.",
      },
    ],
    barangays: [
      "Barangonan", "Cabunlawan", "Calibangbangan", "Decabaitot", "Maroyogroyog", "Nangalao", "New Culaylayan", "Pical", "San Miguel", "San Nicolas",
    ],
    barangayContext:
      "Linapacan has ten barangays, most reached by water. Names follow the Philippine Statistics Authority; spellings on older maps and local signs can vary.",
    travelerNote:
      "Boat transfers depend on weather and local schedules. Confirm permits, departure points, sea conditions and accommodation directly with local operators. Leave no waste on uninhabited-looking islands.",
    sources: [sources.linapacanTourism, sources.linapacanBarangays, sources.caseledan],
  },

  coron: {
    title: "Two Corons: an island, a town and a living ancestral domain",
    standfirst:
      "The municipality of Coron is centred on Busuanga; Coron Island rises across the water. Their names overlap, but their stories are different — one a working town and dive base, the other the ancestral domain of the Calamian Tagbanwa.",
    chapters: [
      {
        title: "The island is not the town",
        body: [
          "Coron town, the airport road and most accommodation are on Busuanga Island. Coron Island is the dramatic limestone island across the bay. Kayangan Lake, Barracuda Lake and Twin Lagoon are reached by boat on the island; the town is the place where visitors begin and end the crossing.",
          "The distinction matters for the map and for the people who care for the island. The Calamian Tagbanwa's ancestral domain includes Coron Island and surrounding waters. The community's claim was recognised in 1998 and a title followed in 2001; local rules determine which lakes visitors may enter.",
        ],
      },
      {
        title: "The wreck line below the surface",
        body: [
          "Coron Bay's wreck dives are part of a twentieth-century history. Japanese vessels sheltering in the bay were attacked by U.S. carrier aircraft on 24 September 1944. The wrecks that remain are now both war graves and marine habitat, with coral and fish occupying steel hulls.",
          "The wrecks are not all the same depth or difficulty. Choose a reputable dive operator and a site appropriate to your training; snorkellers can see only the shallowest wrecks and reefs from the surface.",
        ],
      },
      {
        title: "Sacred lakes and community permission",
        body: [
          "UNESCO's Tentative List describes the island's steep limestone, brackish lakes and the Tagbanwa households who live there. Community stewardship is not a decorative addition to the view: it sets the terms of access. Some lakes and areas are closed or sacred; follow the current instructions of Tagbanwa guides and site wardens without exception.",
          "On Busuanga, the town's life continues beyond tourism: schools, port, market, farms and barangays spread across the island. A longer stay lets visitors see both sides of Coron — not only the lagoons, but the communities that connect them.",
        ],
      },
      {
        title: "Thirty-four places, and the people who look after them",
        body: [
          "The municipal tourism office counts 34 natural tourist attractions in Coron. Fifteen of them sit on Coron Island and are managed by the island's Indigenous People, the Tagbanua. The rest are spread across the municipality: 17 beaches, 14 diving and marine spots including reefs and wrecks, Mount Maquinit hot spring in Tagumpay for health and wellness, and leisure stops such as Mount Tapyas, Mount Dalara and De Vega Island.",
          "The numbers are a useful corrective to the language of hidden paradise. These are recognised, managed sites, many with custodians, fees and rules. The visitor's part is simple: pay where asked, follow the warden, and leave the reef and the sacred places as you found them.",
        ],
      },
      {
        title: "Kasadyaan: the town's own calendar",
        body: [
          "Coron's annual festival, Kasadyaan, honours local culture and the town's patron, Saint Augustine, around his feast day on 28 August. Church activities, processions and masses sit alongside street dancing, parades and music performed by schools, communities and organisations.",
          "It is a reminder that Coron is a parish town with a long civic life, not only a dive base. If you are there in late August, treat the festival as a community event first: watch from the edge of the procession, ask before photographing, and let residents lead.",
        ],
      },
    ],
    communities: [
      {
        name: "Poblacion · Busuanga Island",
        kind: "Town centre",
        story:
          "The commercial and visitor hub sits on Busuanga, not on Coron Island. Its port, market and six poblacion barangays are the starting point for island boats and dive vessels.",
        sights: ["Mount Tapyas viewpoint", "Maquinit hot spring", "Coron town waterfront"],
      },
      {
        name: "Banuang Daan & Cabugao",
        kind: "Coron Island · Tagbanwa communities",
        story:
          "The two barangays on Coron Island are Indigenous communities within a recognised ancestral domain. Visitors reach selected public sites by boat, but many places are sacred or restricted. Community rules come first.",
        sights: ["Kayangan Lake", "Barracuda Lake", "Twin Lagoon"],
      },
      {
        name: "Siete Pecados & the eastern reefs",
        kind: "Marine protected area",
        story:
          "A cluster of small islands close to town and a well-known marine park. Coral, seagrass and fish make it a popular snorkelling area; use moorings where provided and do not stand on reef.",
        sights: ["Siete Pecados Marine Park", "Twin Peaks Reef"],
      },
      {
        name: "Busuanga's rural barangays",
        kind: "Island communities",
        story:
          "Beyond the town, barangays such as Bintuan, Decalachao, Guadalupe and San Nicolas are working communities spread across a large island. Local roads and boat crossings connect them; the best visits are arranged with local hosts.",
        sights: ["Bintuan mangrove boardwalk", "Calauit area", "Local farms and coast"],
      },
    ],
    sights: [
      {
        name: "Kayangan Lake",
        community: "Coron Island · Banuang Daan",
        kind: "Ancestral-domain lake",
        story:
          "A clear lake within steep limestone walls, reached by a short climb from the shore. The Tagbanwa community governs access; designated swimming areas and local instructions protect the site.",
        note: "Follow the community's rules, wear the required safety equipment and do not enter restricted waters.",
      },
      {
        name: "Barracuda Lake & Twin Lagoon",
        community: "Coron Island",
        kind: "Karst lakes and lagoon",
        story:
          "Two very different experiences of limestone water: a deep lake with layered water and a lagoon connected through a narrow passage. Both are visited under community-set access rules.",
        note: "Access times, route options and restrictions are set locally and may change.",
      },
      {
        name: "Coron Bay shipwrecks",
        community: "Busuanga and Coron Bay",
        kind: "World War II maritime heritage",
        story:
          "Several Japanese vessels were sunk in the bay during the 24 September 1944 carrier attack. Their hulls are now historic wrecks and artificial reefs; they should be treated as graves and protected sites, not explored for souvenirs.",
        note: "Dive only within certification and operator safety limits. Never remove artefacts or penetrate a wreck without appropriate training and guidance.",
      },
      {
        name: "Siete Pecados Marine Park",
        community: "Near Coron town",
        kind: "Reef and marine sanctuary",
        story:
          "A group of seven small rocky islands and reef habitat close to town. It offers an accessible introduction to the marine life of the Calamianes when sea conditions are suitable.",
      },
      {
        name: "Mount Tapyas & Maquinit",
        community: "Coron town, Busuanga",
        kind: "Town viewpoint and hot spring",
        story:
          "A climb above town and a geothermal soak on the shore make a good land-based counterpoint to the boat day. They belong to the town side of Coron, not the ancestral island.",
      },
    ],
    barangays: [
      "Banuang Daan", "Bintuan", "Borac", "Buenavista", "Bulalacao", "Cabugao", "Decabobo", "Decalachao", "Guadalupe", "Lajala", "Malawig", "Marcilla", "Barangay I (Poblacion)", "Barangay II (Poblacion)", "Barangay III (Poblacion)", "Barangay IV (Poblacion)", "Barangay V (Poblacion)", "Barangay VI (Poblacion)", "San Jose", "San Nicolas", "Tagumpay", "Tara", "Turda",
    ],
    barangayContext:
      "Coron municipality has 23 barangays across Busuanga and Coron Island. Banuang Daan and Cabugao are the two barangays on Coron Island identified in the UNESCO Tentative List. The other communities are on Busuanga or nearby islands.",
    travelerNote:
      "Coron Island's ancestral domain is not an open-access theme park. Some areas are sacred or closed; pay required community fees, follow the guide's instructions and never photograph people without consent.",
    sources: [sources.coronTourism, sources.coronUnesco, sources.coronICCA, sources.coronWrecks],
  },

  balabac: {
    title: "The far south, told by the Molbog and the sea",
    standfirst:
      "Balabac is an archipelago at the southern edge of Palawan, closer to Sabah than to the island's northern resorts. Its Malay maritime history, Molbog communities, lighthouse and remarkable islands deserve to be approached with care, not as a last-minute add-on.",
    chapters: [
      {
        title: "A maritime frontier, not an empty edge",
        body: [
          "The Balabac Strait has long connected Palawan with the southern Sulu Sea and the routes toward Borneo. The islands' original communities include the Molbog, whose history and identity are rooted in this southern seascape. Trade, fishing, Islam and contact with neighbouring Sulu and Sabah communities shaped a culture that is distinct within Palawan.",
          "The Molbog name and heritage are not a backdrop for tourism. Ask permission before photographing, use local guides, and support community-run services. Some land and water are ancestral or sacred; access is decided locally.",
        ],
      },
      {
        title: "A lighthouse built for the strait",
        body: [
          "At Cape Melville, a Spanish-era lighthouse was first lit in 1892 to guide vessels through the reef-strewn strait. The original stone tower is a National Historical Landmark; a modern light now serves navigation nearby. The old tower is a fragile heritage structure, not a climbable viewpoint.",
          "The lighthouse belongs to Barangay Melville. Reaching it means planning a remote boat journey and a local land approach, with the weather and community access setting the terms.",
        ],
      },
      {
        title: "Islands with their own names",
        body: [
          "Onuk, Bugsuk, Pandanan, Bancalaan and the outer sandbars each have different shorelines, reefs and custodians. Punta Sebaring's long pale beach is on Bugsuk; Onuk is a small island and reef setting; Bancalaan is a settled community as well as a jumping-off point for the wider island group.",
          "Routes, overnight access and fees are not universal. Several sites have faced access or environmental changes; confirm the current arrangements with the municipal tourism office and local operators before publishing or booking a route.",
        ],
      },
    ],
    communities: [
      {
        name: "Melville",
        kind: "Barangay · Cape Melville",
        story:
          "At the far south of Balabac Island, Melville is the community closest to the historic lighthouse. The station is still an active maritime landmark, but the original Spanish tower is a protected and fragile structure.",
        sights: ["Cape Melville Lighthouse", "Balabac Strait"],
      },
      {
        name: "Bancalaan",
        kind: "Island barangay · Molbog homeland",
        story:
          "A community with its own daily life and local leadership, not simply a transit point to nearby islands. The Molbog are Indigenous to this southern Palawan region; learn from hosts who choose to share their culture.",
        sights: ["Bancalaan Caves", "Nearby reef and island routes"],
      },
      {
        name: "Bugsuk & Punta Sebaring",
        kind: "Island and long beach",
        story:
          "Bugsuk is a large island with settlements and coastal ecosystems; Punta Sebaring is a long beach on its shore. The sand is striking, but the island is not an uninhabited resort landscape.",
        sights: ["Punta Sebaring", "Bugsuk coast", "Mangrove and reef edges"],
      },
      {
        name: "Onuk & Pandanan",
        kind: "Outer islands",
        story:
          "Small offshore islands known for pale sand and shallow clear water. Landing, overnight stays and marine access depend on current local permissions; do not assume a beach is open because it appears on a map.",
        sights: ["Onuk Island", "Pandanan Islands", "Candaraman Island"],
      },
    ],
    sights: [
      {
        name: "Cape Melville Lighthouse",
        community: "Barangay Melville",
        kind: "National Historical Landmark · first lit 1892",
        story:
          "A Spanish-era stone lighthouse placed above the strait's dangerous waters. NHCP recognised the site as a National Historical Landmark in 1996; a newer light handles modern navigation.",
        note: "The historic tower is fragile. Visit with local guidance; do not climb, mark or disturb the structure.",
      },
      {
        name: "Punta Sebaring",
        community: "Bugsuk Island",
        kind: "Long white-sand shore",
        story:
          "A long stretch of sand facing the southern islands. Its quietness is a product of remoteness and local access arrangements, not an absence of people or ownership.",
      },
      {
        name: "Onuk Island",
        community: "Balabac archipelago",
        kind: "Island reef and sandbar",
        story:
          "A small island surrounded by shallow, clear water. It is among the provincial tourism office's named Balabac attractions; ask the local tourism office about current access before planning a visit.",
        note: "Access, landing and overnight rules can change. Confirm with a municipal or community operator.",
      },
      {
        name: "Bancalaan Caves & mangroves",
        community: "Bancalaan",
        kind: "Caves and coastal forest",
        story:
          "The provincial tourism listing names the Bancalaan caves and the mangrove forest among the municipality's attractions. Their value is both ecological and local; visit with permission and a guide.",
      },
    ],
    barangays: [
      "Agutayan", "Bugsuk", "Bancalaan", "Indalawan", "Catagupan", "Malaking Ilog", "Mangsee", "Melville", "Pandanan", "Pasig", "Rabor", "Ramos", "Salang", "Sebaring", "Poblacion I", "Poblacion II", "Poblacion III", "Poblacion IV", "Poblacion V", "Poblacion VI",
    ],
    barangayContext:
      "The PSA lists 20 barangays in Balabac. The municipality is also an Indigenous Molbog ancestral landscape. The directory is here for orientation; it is not permission to enter any barangay, island or sacred place.",
    travelerNote:
      "Balabac is remote and marine conditions can change quickly. Confirm a current route with the municipal tourism office, travel with local operators, respect Molbog community permissions and do not publish unofficial access instructions for sensitive sites.",
    sources: [sources.balabacTourism, sources.balabacLighthouse, sources.molbogCulture, sources.molbogICCA],
  },

  "cuyo-archipelago": {
    title: "Cuyonon country, where the fort meets the Sulu Sea",
    standfirst:
      "The Cuyo Archipelago is not one resort island. It is a chain of communities and sea routes with a long Cuyonon history, a walled church-fort in Cuyo town and private islands such as Pamalican that require a journey of their own.",
    chapters: [
      {
        title: "A crossroads between Palawan and the Visayas",
        body: [
          "Cuyo sits on an old sea route between Palawan, Panay and the wider Sulu Sea. The Spanish established a mission in 1622; the town later became a provincial administrative centre. Cuyonon language, music and island traditions remain part of the archipelago's identity today.",
          "Cuyo is one municipality within a wider island group that also includes neighbouring municipal waters and settlements. A Cuyo barangay directory therefore does not describe every island in the archipelago.",
        ],
      },
      {
        title: "The fort is a church, too",
        body: [
          "The coral-stone Fort Cuyo was completed around 1680 after an attack on the early settlement. Its walls enclose the Church of San Agustin and the convent — a building that held religious, civic and defensive life together. The NHCP registers Fort Cuyo as a historic site.",
          "A later episode preserved in local memory tells of a child born inside the refuge in 1899, nicknamed Kota for the fort. Whether you come for the architecture or the story, the fort is still part of a lived town, with worship and community celebrations continuing inside its walls.",
        ],
      },
      {
        title: "A festival that carries memory forward",
        body: [
          "The Purongitan Festival gathers Cuyonon performance, music and devotion around the feast of San Agustin. Palawan Tourism lists the island's traditions — including Pinundo-pundo, Sayaw, Comedia and Sinulog — alongside the fort, beaches and pilgrimage to Mount Aguado.",
          "The archipelago also holds Pamalican, where Amanpulo sits. That private-island retreat is a separate experience and access is arranged through the resort; it is not a public stop on the Cuyo town walk.",
        ],
      },
      {
        title: "1680: what the marker actually says",
        body: [
          "The NHCP registry records Fort Cuyo as a square stone-and-mortar fortification with four bastions, built around 1680 by the Recollect Augustinians under the Rev. Juan de San Severo. A 1939 Philippines Historical Committee marker gives it Level II historical-marker status.",
          "Those dates matter because the fort is often described as scenery. It was a defensive and religious structure in a period of maritime raids, and it remains part of parish life. Read the marker, stay in public areas, and treat the church as a working place of worship.",
        ],
      },
    ],
    communities: [
      {
        name: "Cuyo town · the poblacion",
        kind: "Heritage centre",
        story:
          "The town centre clusters around the fort, San Agustin Church, municipal hall and pier. Walk the plaza slowly; the architecture makes more sense when read as one fortified civic landscape.",
        sights: ["Fort Cuyo", "San Agustin Church", "Lighthouse by the pier"],
      },
      {
        name: "Manamoc",
        kind: "Island barangay",
        story:
          "Manamoc is a Cuyonon island community within the municipality. Its sea routes connect the island group with the north-west coast of Palawan; Pamalican lies within the wider Manamoc area.",
        sights: ["Local beaches and reefs", "Pamalican Island (private resort access)"],
      },
      {
        name: "Pawa & the south coast",
        kind: "Coastal barangay",
        story:
          "The provincial tourism listing includes Pawa Beach and the Pawa-Tarebeng mangrove among Cuyo's lesser-known places. Ask local hosts about tides, boat access and the right time to visit.",
        sights: ["Pawa Beach", "Pawa-Tarebeng mangroves"],
      },
      {
        name: "Mount Aguado",
        kind: "Pilgrimage landscape",
        story:
          "A hill above town with a Stations of the Cross route. The climb becomes a communal pilgrimage during Holy Week; outside that season, approach it as a place of faith, not just a viewpoint.",
        sights: ["Aguado Pilgrimage", "Cuyo town panorama"],
      },
    ],
    sights: [
      {
        name: "Fort Cuyo & San Agustin Church",
        community: "Cuyo town · poblacion",
        kind: "National historical landmark · 1680",
        story:
          "A one-hectare fortification of coral stone, with the church and convent inside the walls. The complex was built after the 1636 raid and became shelter as well as a place of worship.",
        note: "The church remains an active religious site; be respectful of services and local use.",
      },
      {
        name: "Mount Aguado pilgrimage",
        community: "Cuyo town",
        kind: "Holy Week route",
        story:
          "A hillside Stations of the Cross route and an important Cuyonon devotional tradition. Its meaning is communal and religious, not only panoramic.",
      },
      {
        name: "Purongitan Festival",
        community: "Cuyo town and barangays",
        kind: "Cuyonon performance and patronal feast",
        story:
          "Palawan Tourism describes a living repertoire of Cuyonon music, dance and theatre. Festival dates and events are set each year; confirm with the municipality before travelling.",
        note: "Ask before photographing performers, worshippers or cultural ceremonies.",
      },
      {
        name: "Capusan & Tabunan beaches",
        community: "Cuyo town",
        kind: "Coastal landscape",
        story:
          "Two locally known beaches and part of the island's everyday shore. They are a quiet counterpoint to the fortified town and a reminder that Cuyo is a working island, not only a heritage stop.",
      },
      {
        name: "Pamalican Island",
        community: "Manamoc · Cuyo municipality",
        kind: "Private island retreat",
        story:
          "Pamalican is part of the wider Cuyo island landscape and home to Amanpulo. This is a private-resort experience, reached and arranged through the property, not an open public beach stop.",
        note: "For resort access, contact Amanpulo directly; do not arrive without a confirmed arrangement.",
      },
    ],
    barangays: [
      "Balading", "Bangcal", "Cabigsing", "Caburian", "Caponayan", "Catadman", "Funda", "Lagaoriao", "Lubid", "Manamoc", "Maringian", "Lungsod", "Pawa", "San Carlos", "Suba", "Tenga-tenga", "Tocadan",
    ],
    barangayContext:
      "These are the 17 barangays of Cuyo municipality, per PSA. The Cuyo Archipelago is wider than this single municipality and includes neighbouring islands and local governments; Pamalican is within Manamoc, while Amanpulo is privately accessed.",
    travelerNote:
      "The island group is reached by sea and plans depend on current transport. Festival dates, services and access to private islands should be reconfirmed before travel.",
    sources: [sources.cuyoTourism, sources.cuyoFort, sources.cuyoFestival, sources.cuyoBarangays],
  },
};

export function getDestinationGuide(slug: string): DestinationGuide | undefined {
  return destinationGuides[slug];
}
