"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  defaultSelections,
  transferLegs,
  type FlightWindow,
  type TransferMode,
  type TransferSelection,
} from "@/lib/transfers";

/**
 * Transfer choices for the itinerary legs. Kept in this browser only, so a guest
 * can build an itinerary across pages and carry it into the enquiry without an
 * account. Nothing is priced or booked here — selections are a concierge request.
 */
const STORAGE_KEY = "palawan-collective.transfers.v1";
const CHANGE_EVENT = "palawan-collective:transfers";
const EMPTY = "[]";

function readRaw(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function parse(raw: string): TransferSelection[] {
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return defaultSelections;
    const known = new Map(transferLegs.map((leg) => [leg.id, leg]));
    const merged = defaultSelections.map((fallback) => {
      const match = value.find(
        (item): item is Partial<TransferSelection> =>
          typeof item === "object" &&
          item !== null &&
          (item as Partial<TransferSelection>).legId === fallback.legId,
      );
      if (!match) return fallback;
      const leg = known.get(fallback.legId);
      return {
        ...fallback,
        mode:
          match.mode === "seaplane_charter" && leg?.seaplaneEligible
            ? "seaplane_charter"
            : "private_van",
        passengerCount:
          typeof match.passengerCount === "string" ? match.passengerCount : fallback.passengerCount,
        preferredFlightWindow:
          match.preferredFlightWindow === "Afternoon" ? "Afternoon" : "Morning",
      } as TransferSelection;
    });
    return merged;
  } catch {
    return defaultSelections;
  }
}

function write(selections: TransferSelection[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selections));
  } catch {
    // Storage can be unavailable; the session still works in memory.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useTransferSelections() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => EMPTY);
  const selections = useMemo(() => parse(raw), [raw]);

  const update = useCallback(
    (legId: string, patch: Partial<TransferSelection>) => {
      const next = parse(readRaw()).map((selection) =>
        selection.legId === legId ? { ...selection, ...patch } : selection,
      );
      write(next);
    },
    [],
  );

  const setMode = useCallback(
    (legId: string, mode: TransferMode) => {
      const leg = transferLegs.find((item) => item.id === legId);
      if (mode === "seaplane_charter" && leg && !leg.seaplaneEligible) return;
      update(legId, { mode });
    },
    [update],
  );

  const setPassengerCount = useCallback(
    (legId: string, passengerCount: string) => update(legId, { passengerCount }),
    [update],
  );

  const setPreferredWindow = useCallback(
    (legId: string, preferredFlightWindow: FlightWindow) =>
      update(legId, { preferredFlightWindow }),
    [update],
  );

  /** Opt the whole eligible itinerary into seaplane in one action. */
  const applyFullAerial = useCallback(() => {
    const next = parse(readRaw()).map((selection) => {
      const leg = transferLegs.find((item) => item.id === selection.legId);
      return leg?.seaplaneEligible
        ? { ...selection, mode: "seaplane_charter" as const }
        : selection;
    });
    write(next);
  }, []);

  /** Return every leg to the included private-van transfer. */
  const resetToVan = useCallback(() => {
    write(parse(readRaw()).map((selection) => ({ ...selection, mode: "private_van" as const })));
  }, []);

  const seaplaneLegs = useMemo(
    () => selections.filter((selection) => selection.mode === "seaplane_charter"),
    [selections],
  );

  return {
    selections,
    seaplaneLegs,
    setMode,
    setPassengerCount,
    setPreferredWindow,
    applyFullAerial,
    resetToVan,
  };
}
