import { desc } from "drizzle-orm";
import { defaultBranding } from "@/lib/branding";
import { db } from "@/db";
import { siteContent } from "@/db/schema";
import { photographs } from "@/lib/images";
import { destinations } from "@/lib/destinations";
import { journeyFacts, journeyStops } from "@/lib/journey";
import { journal } from "@/lib/journal";
import { destinationGuides } from "@/lib/destination-guides";
import { retreats } from "@/lib/retreats";

export const defaultSiteContent = {
  header: {
    brand: "PALAWAN COLLECTIVE",
    navigation: [
      { label: "Retreats", hash: "retreats" },
      { label: "Destinations", hash: "destinations" },
      { label: "The Journey", hash: "journey" },
      { label: "Experiences", hash: "experiences" },
      { label: "Journal", hash: "journal" },
      { label: "FAQ", hash: "faq" },
      { label: "Enquire", hash: "enquire" },
    ],
    ctaLabel: "Plan Your Journey",
    ctaHash: "enquire",
    mobileDescriptor: "An independent luxury travel collection.",
    mobileRoute: "Puerto Princesa · Taytay · El Nido · Coron",
  },
  hero: {
    eyebrow: "Palawan · Philippines",
    titleLines: ["Two Weeks.", "Ten Retreats.", "One Palawan."],
    body: "An extraordinary journey through the islands of Palawan. Discover secluded retreats, private-island escapes and unforgettable experiences along the Philippine frontier.",
    primaryCta: { label: "Explore the Journey", hash: "journey" },
    secondaryCta: { label: "Discover the Retreats", hash: "retreats" },
    indicators: [
      { value: "10", label: "Curated Retreats" },
      { value: "14", label: "Day Adventure" },
      { value: "4", label: "Destinations" },
    ],
    locationCaption: "El Nido · Bacuit Bay",
    image: photographs.heroElNido,
  },
  introduction: {
    eyebrow: "A Different Kind of Escape",
    titleLines: ["A Different Kind of", "Island Escape."],
    paragraphs: [
      "Palawan isn’t a single destination. It’s an extraordinary archipelago of islands, hidden lagoons, pristine reefs and places that invite you to slow down.",
      "From secluded private islands to extraordinary eco-luxury retreats, discover a collection of destinations chosen for their character, setting and sense of place.",
    ],
    ctaLabel: "Discover Palawan",
    ctaHash: "destinations",
    closingLabel: "West Philippine Sea",
    images: [photographs.dumaranIsland, photographs.lagoonBoats, photographs.resortPoolTwo],
  },
  collection: {
    eyebrow: "The Collection",
    titleLines: ["Extraordinary Places.", "Unforgettable Stays."],
    subtitle: "Ten exceptional retreats chosen for character, privacy, natural beauty and distinctive hospitality.",
    countLabel: "10 retreats · 4 destinations",
    leadLabel: "Lead Feature · El Nido",
    leadRetreatSlug: "lagen-island-resort",
    remainingLabel: "The remaining nine",
    closingNote: "Each retreat was chosen for its setting and its sense of place — never for familiarity.",
    exploreCta: "Explore Retreat",
    enquireCta: "Enquire About This Retreat",
  },
  journey: {
    eyebrow: "The Signature Journey",
    title: "The Palawan Passage",
    subtitle: "14 Days. Four Destinations. One Extraordinary Journey.",
    introduction: "The route travels northbound along the island, reducing unnecessary backtracking. Four stops, each with its own rhythm — and no single day that feels like a checklist.",
    routeNote: "An indicative itinerary. Transfers, flights and boat schedules are confirmed with our concierge before travel.",
    ctaLabel: "Request the Full Itinerary",
    facts: journeyFacts,
    stops: journeyStops,
  },
  experiences: {
    eyebrow: "Experiences",
    titleLines: ["The Reasons", "To Go."],
    introduction: "Four extraordinary experiences that give Palawan its character — and that no photograph quite prepares you for.",
    items: [
      { title: "The Underground River", tag: "Puerto Princesa", blurb: "Explore one of Palawan’s extraordinary natural wonders, entered by small boat.", image: photographs.undergroundRiver, href: "/destinations/puerto-princesa" },
      { title: "Your Own Private Island", tag: "Taytay", blurb: "Experience the exclusivity of Floral Island — the beach belongs to you.", image: photographs.palawanBeach, href: "/destinations/taytay" },
      { title: "The Lagoons of Bacuit Bay", tag: "El Nido", blurb: "Discover El Nido’s spectacular limestone landscapes and turquoise water.", image: photographs.lagoonBoats, href: "/destinations/el-nido" },
      { title: "Coron’s Underwater World", tag: "Coron", blurb: "Explore clear lakes, reefs and historic shipwreck diving experiences.", image: photographs.reefTwo, href: "/destinations/coron" },
    ],
  },
  routeMap: {
    eyebrow: "The Route Map",
    titleLines: ["Palawan,", "Northbound."],
    introduction: "A single sweep along the west coast — from the gardens of Puerto Princesa to the clear water of Coron. Choose your destinations and the map draws the journey as you go.",
    signatureRoute: ["puerto-princesa", "taytay", "el-nido", "coron"],
  },
  destinations: {
    eyebrow: "Destination Discovery",
    titleLines: ["Explore Palawan", "Independently."],
    introduction: "Nine destinations, each with its own weather, its own water and its own reason to stay. Explore them without the itinerary.",
  },
  amuma: {
    eyebrow: "Amuma",
    titleLines: ["Luxury Is How a Place", "Makes You Feel."],
    introduction: "Palawan’s hospitality has a word for it: amuma. To nurture. To care for. To pamper. It is not a marketing line — it is how a good host looks after you without making a performance of it.",
    principles: [
      { label: "Land & Sea", text: "We work with people who care for the forest and the reef as part of daily practice, not as a campaign." },
      { label: "Local Craft", text: "The best properties in this collection are built from timber, weave and hands — local materials, local makers." },
      { label: "Slow Days", text: "We believe in slowing down. The best afternoons in Palawan are the ones with nothing planned." },
    ],
    closingLine: "Amuma — to care for, and to be cared for.",
    images: [photographs.filipinoSpread, photographs.sunsetDinner],
  },
  journalSection: {
    eyebrow: "The Journal",
    titleLines: ["Stories from", "the Islands."],
    introduction: "Travel stories, island guides, retreat features and cultural discoveries from the Palawan passage.",
    latestLabel: "Read the latest",
  },
  faq: {
    eyebrow: "A Few Good Questions",
    titleLines: ["Before the", "journey begins."],
    introduction: "A few practical notes to help you imagine the route. Your concierge will confirm current access, transfers and property details before travel.",
    items: [
      { question: "Is the Palawan Passage a fixed package?", answer: "No. The 14-day passage is an editorial route and a starting point for a conversation. We shape dates, stays, transfers and experiences around your interests and what is available when you travel." },
      { question: "Can I visit only one or two destinations?", answer: "Yes. You can build a shorter stay around one place, or select several destinations in the interactive route map and save your favourites to a local shortlist." },
      { question: "Are the resorts booked through this site?", answer: "No booking or payment is taken here. Send an enquiry and our concierge will discuss the right next steps. Nothing is confirmed until you and the relevant property have agreed the details." },
      { question: "Are the photos of the named resorts?", answer: "Where we do not have verified property photography, images are labelled as destination imagery. They show Palawan or the surrounding landscape, not an actual room or facility at a named property." },
      { question: "How do I reach the islands?", answer: "Access varies by destination and season. Flights, boat crossings and land transfers can change; your concierge confirms current options and operating schedules before travel." },
      { question: "Can you confirm resort facilities and availability?", answer: "We do not publish live availability or unverified amenities. Property details, reopening status and current facilities are confirmed directly with the resort during the enquiry process." },
      { question: "Can the trip be tailored to a special interest?", answer: "Yes. Share your interests — diving, archaeology, food, quiet beaches, photography, local history or a private-island stay — and the concierge will suggest a route to explore." },
      { question: "What is the Amuma philosophy?", answer: "Amuma is a Bisaya word for nurturing, caring for and pampering. For us it means thoughtful hospitality, respect for place and time to slow down." },
    ],
  },
  enquiry: {
    eyebrow: "Private Travel Concierge",
    titleLines: ["Your Palawan", "Begins Here."],
    introduction: "Every extraordinary journey begins with a conversation. Tell us what inspires you, and let’s create an unforgettable island experience.",
    steps: [
      { title: "We read your note", text: "Personally, by our concierge team — never by an automated system." },
      { title: "We suggest a route", text: "A shortlist of retreats and a shape for the journey, with honest notes on access." },
      { title: "You decide", text: "Nothing is booked and nothing is charged until you are happy." },
    ],
    contactLabel: "Concierge",
    contactEmail: "concierge@palawancollective.com",
    responseNote: "Replies within two working days",
  },
  footer: {
    brand: "PALAWAN COLLECTIVE",
    tagline: ["Extraordinary islands.", "Thoughtfully curated journeys."],
    description: "An independent luxury travel collection across Palawan, Philippines. Two weeks, ten retreats, four destinations — one northbound journey.",
    philosophy: "To nurture, to care for, to pamper — the Filipino idea of hospitality that shapes everything we do.",
    navigationHeading: "Explore",
    contactHeading: "Concierge",
    contactEmail: "concierge@palawancollective.com",
    adminLinkLabel: "Admin Login",
    location: "Manila · Palawan, Philippines",
    response: "Replies within two working days",
    links: [
      { label: "The Collection", href: "/#retreats" },
      { label: "Destinations", href: "/#destinations" },
      { label: "The Journey", href: "/#journey" },
      { label: "Experiences", href: "/#experiences" },
      { label: "Journal", href: "/#journal" },
      { label: "FAQ", href: "/#faq" },
      { label: "Enquire", href: "/#enquire" },
    ],
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/" },
      { label: "Pinterest", href: "https://www.pinterest.com/" },
      { label: "Journal", href: "/#journal" },
    ],
    disclosure: "Photography is destination imagery of Palawan and the Philippines, not photographs of the named properties. Property details and itinerary notes are indicative and should be confirmed directly before travel.",
  },
  interludes: {
    first: { image: photographs.lagoonClouds, quote: "There is no correct order for this island. There is only the right amount of time.", source: "Palawan · West Philippine Sea" },
    second: { image: photographs.bacuitSunset, quote: "The best afternoons in Palawan are the ones with nothing planned.", source: "Coron Bay · Golden hour" },
  },
  transfers: {
    eyebrow: "Inter-Island Transfers",
    titleLines: ["Choose how you travel", "between the islands."],
    introduction:
      "Every journey includes a private luxury van between each destination. For eligible legs you can request a premium seaplane charter — a scenic aerial crossing instead of an overland drive. Choose leg by leg, or upgrade the whole route.",
    compareLabel: "Compare Transfers",
    compareOpenLabel: "Hide comparison",
    fullAerialLabel: "Full Aerial Upgrade",
    fullAerialNote:
      "Switches every seaplane-eligible leg to a charter request in one step. Legs that cannot be flown stay on the road.",
    resetLabel: "Return all legs to private van",
    summaryTitle: "Booking summary",
    summaryEmpty: "Every leg is on the included private luxury van. Select a seaplane upgrade to see it here.",
    summaryCta: "Send this to the concierge",
    summaryNote:
      "Seaplane legs are quoted, not checked out. Tell us your party size and preferred window and the concierge confirms the aircraft, timing and exact rate.",
    partnerLabel: "Operated with seaplanes.ph — fleet, safety and operator details",
    disclaimer:
      "Operated via seaplanes.ph. Charter rates, baggage limits, and flight windows are subject to weather and aircraft availability; our concierge will confirm your exact quote.",
    comparison: {
      vanTitle: "Private Luxury Van",
      vanSubtitle: "Included with your journey",
      vanPoints: [
        "Door-to-door comfort with a private driver and room for luggage",
        "Flexible departure, with stops for photographs and coffee",
        "The overland view: villages, farmland and the coast road",
      ],
      seaplaneTitle: "Premium Seaplane Charter",
      seaplaneSubtitle: "Request a charter quote",
      seaplanePoints: [
        "Hours on the road become a scenic half-hour in the air",
        "Exclusive private charter — your party only, no shared cabin",
        "Water landing close to your onward transfer or resort jetty",
      ],
      baggageNote:
        "Baggage allowance is set by the operator and the aircraft on the day. Your concierge confirms the limit before the charter is held.",
      timeSavedLabel: "Time saved",
    },
  },
  branding: defaultBranding,
  retreatsData: retreats,
  destinationsData: destinations,
  destinationGuidesData: destinationGuides,
  journeyData: { stops: journeyStops, facts: journeyFacts },
  journalData: journal,
};

export type SiteContent = typeof defaultSiteContent;
export type SiteContentKey = keyof SiteContent;

/** Read a saved CMS section, falling back to the editorial source defaults. */
export async function getSiteContent(): Promise<SiteContent> {
  try {
    const rows = await db.select().from(siteContent).orderBy(desc(siteContent.updatedAt));
    const saved = new Map(rows.map((row) => [row.key, row.content]));
    const merged: Record<string, unknown> = { ...defaultSiteContent };
    for (const key of Object.keys(defaultSiteContent) as SiteContentKey[]) {
      if (saved.has(key)) merged[key] = saved.get(key);
    }
    return merged as SiteContent;
  } catch (error) {
    console.error("Could not load saved site content; using defaults", error);
    return defaultSiteContent;
  }
}
