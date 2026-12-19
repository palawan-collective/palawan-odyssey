/**
 * Route transfer metadata for the Palawan Collective itinerary.
 *
 * Times are indicative planning figures, not schedules: Palawan transfers vary
 * with season, tide, daylight and aircraft availability. The concierge confirms
 * current routing, duration and — for seaplane legs — a charter quote before
 * anything is booked.
 */

export type TransferMode = "private_van" | "seaplane_charter";

export type FlightWindow = "Morning" | "Afternoon";

export const transferModes: { value: TransferMode; label: string; short: string }[] = [
  {
    value: "private_van",
    label: "Private Luxury Van",
    short: "Van",
  },
  {
    value: "seaplane_charter",
    label: "Premium Seaplane Charter",
    short: "Seaplane",
  },
];

export const flightWindows: FlightWindow[] = ["Morning", "Afternoon"];

export const passengerOptions = ["1–2", "3–4", "5–6", "7–8", "9+"];

export const seaplanePartner = {
  name: "seaplanes.ph",
  url: "https://seaplanes.ph/",
  disclaimer:
    "Operated via seaplanes.ph. Charter rates, baggage limits, and flight windows are subject to weather and aircraft availability; our concierge will confirm your exact quote.",
};

export type TransferLeg = {
  id: string;
  legNumber: number;
  legName: string;
  from: string;
  to: string;
  /** Indicative private-van door-to-door duration. */
  groundTime: string;
  groundDetail: string;
  /** Indicative direct charter duration, including boarding. */
  seaplaneTime: string;
  seaplaneDetail: string;
  /** False when the leg has no dependable water-landing point or is too short. */
  seaplaneEligible: boolean;
  /** Saved hours at the most favourable estimate — used only for comparison copy. */
  timeSaved: string;
};

/**
 * The itinerary legs, in travel order. Every duration is an indicative planning
 * range and is repeated as such in the interface.
 */
export const transferLegs: TransferLeg[] = [
  {
    id: "leg-1",
    legNumber: 1,
    legName: "Puerto Princesa → San Vicente / Port Barton",
    from: "Puerto Princesa",
    to: "San Vicente / Port Barton",
    groundTime: "4½–5½ hrs",
    groundDetail:
      "Private van along the coast road to San Vicente and Port Barton. Scenic, unhurried, and easy to break with a stop.",
    seaplaneTime: "35–45 min",
    seaplaneDetail:
      "A direct aerial crossing of the coast, trading five hours on the road for one sweeping view of the shoreline.",
    seaplaneEligible: true,
    timeSaved: "about 4 hrs",
  },
  {
    id: "leg-2",
    legNumber: 2,
    legName: "San Vicente / Port Barton → Taytay",
    from: "San Vicente / Port Barton",
    to: "Taytay",
    groundTime: "3½–4½ hrs",
    groundDetail:
      "Private van overland, with a sea crossing or road connection depending on the season and the tide.",
    seaplaneTime: "25–35 min",
    seaplaneDetail:
      "A short scenic hop between two coasts, landing directly on calm water close to your onward transfer.",
    seaplaneEligible: true,
    timeSaved: "about 3 hrs",
  },
  {
    id: "leg-3",
    legNumber: 3,
    legName: "Taytay → El Nido",
    from: "Taytay",
    to: "El Nido",
    groundTime: "1½–2 hrs",
    groundDetail:
      "Private van north along the coast road — a short, comfortable leg that does not warrant an aircraft.",
    seaplaneTime: "Not offered",
    seaplaneDetail:
      "This leg is not currently seaplane-eligible: the drive is brief, and water-landing conditions on this stretch are unreliable.",
    seaplaneEligible: false,
    timeSaved: "—",
  },
  {
    id: "leg-4",
    legNumber: 4,
    legName: "El Nido → Coron",
    from: "El Nido",
    to: "Coron",
    groundTime: "6–8 hrs",
    groundDetail:
      "Private van to the pier and a scheduled sea crossing between island groups — a long, full day of travel.",
    seaplaneTime: "30–40 min",
    seaplaneDetail:
      "The signature leg: a direct charter over Bacuit Bay and the Linapacan islands, landing on the water at Coron.",
    seaplaneEligible: true,
    timeSaved: "over 5 hrs",
  },
];

export type TransferSelection = {
  legId: string;
  legName: string;
  mode: TransferMode;
  passengerCount: string;
  preferredFlightWindow: FlightWindow;
};

export function defaultSelection(leg: TransferLeg): TransferSelection {
  return {
    legId: leg.id,
    legName: leg.legName,
    mode: "private_van",
    passengerCount: "3–4",
    preferredFlightWindow: "Morning",
  };
}

export const defaultSelections: TransferSelection[] = transferLegs.map(defaultSelection);

/** Shape sent with an enquiry to the concierge and the backoffice webhook. */
export type TransferPayload = {
  leg_name: string;
  mode: TransferMode;
  passenger_count: string;
  preferred_flight_window: FlightWindow;
};

export function toTransferPayload(
  selections: TransferSelection[],
): TransferPayload[] {
  return selections.map((selection) => ({
    leg_name: selection.legName,
    mode: selection.mode,
    passenger_count: selection.passengerCount,
    preferred_flight_window: selection.preferredFlightWindow,
  }));
}

export function modeLabel(mode: TransferMode) {
  return mode === "seaplane_charter"
    ? "Seaplane Upgrade Requested"
    : "Private Luxury Van";
}

export function legShortName(leg: TransferLeg) {
  return `${leg.from} → ${leg.to}`;
}
