import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { enquiries } from "@/db/schema";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const GUEST_OPTIONS = new Set([
  "1–2 guests",
  "3–4 guests",
  "5–8 guests",
  "9+ guests",
]);

const DESTINATION_OPTIONS = new Set([
  "Puerto Princesa",
  "Taytay",
  "San Vicente",
  "Port Barton",
  "El Nido",
  "Linapacan",
  "Coron",
  "Balabac",
  "Cuyo Archipelago",
]);

type Payload = {
  name?: unknown;
  email?: unknown;
  travelDates?: unknown;
  guests?: unknown;
  destinations?: unknown;
  retreats?: unknown;
  transfers?: unknown;
  message?: unknown;
  kind?: unknown;
  company?: unknown;
};

function cleanString(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed.slice(0, maxLength) : null;
}

function cleanList(value: unknown, allowed: Set<string>): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item): item is string => typeof item === "string"))]
    .map((item) => item.trim())
    .filter((item) => allowed.has(item))
    .slice(0, 12);
}

type TransferPayloadItem = {
  leg_name: string;
  mode: "private_van" | "seaplane_charter";
  passenger_count: string;
  preferred_flight_window: string;
};

const PASSENGER_OPTIONS = new Set(["1–2", "3–4", "5–6", "7–8", "9+"]);
const FLIGHT_WINDOWS = new Set(["Morning", "Afternoon"]);

/**
 * Transfer preferences are a concierge request, not a priced order. Only the
 * documented fields are stored; everything else in the payload is discarded.
 */
function cleanTransfers(value: unknown): TransferPayloadItem[] {
  if (!Array.isArray(value)) return [];
  const result: TransferPayloadItem[] = [];
  for (const entry of value.slice(0, 12)) {
    if (typeof entry !== "object" || entry === null) continue;
    const row = entry as Record<string, unknown>;
    const legName = cleanString(row.leg_name, 160);
    if (!legName) continue;
    const mode = row.mode === "seaplane_charter" ? "seaplane_charter" : "private_van";
    const passengerCount = cleanString(row.passenger_count, 20) ?? "3–4";
    const window = cleanString(row.preferred_flight_window, 20) ?? "Morning";
    result.push({
      leg_name: legName,
      mode,
      passenger_count: PASSENGER_OPTIONS.has(passengerCount) ? passengerCount : "3–4",
      preferred_flight_window: FLIGHT_WINDOWS.has(window) ? window : "Morning",
    });
  }
  return result;
}

function makeReference(): string {
  const now = new Date();
  const date = [
    String(now.getFullYear()).slice(-2),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("");
  return `PO-${date}-${randomInt(1000, 9999)}`;
}

export async function POST(request: Request) {
  let payload: Payload;

  try {
    payload = (await request.json()) as Payload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "We could not read that enquiry. Please try again." },
      { status: 400 },
    );
  }

  // Honeypot: silently accept but do not store.
  if (cleanString(payload.company, 100)) {
    return NextResponse.json({ ok: true, reference: "PO-RECEIVED" });
  }

  const name = cleanString(payload.name, 120);
  const email = cleanString(payload.email, 200);
  const travelDates = cleanString(payload.travelDates, 120);
  const message = cleanString(payload.message, 2000);
  const guests = cleanString(payload.guests, 40);
  const kind = cleanString(payload.kind, 24) ?? "journey";

  const errors: Record<string, string> = {};

  if (!name || name.length < 2) {
    errors.name = "Please tell us your name.";
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!guests || !GUEST_OPTIONS.has(guests)) {
    errors.guests = "Please choose the number of guests.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", errors },
      { status: 400 },
    );
  }

  const destinationList = cleanList(payload.destinations, DESTINATION_OPTIONS);
  const transferList = cleanTransfers(payload.transfers);
  const retreatList = Array.isArray(payload.retreats)
    ? [...new Set(
        payload.retreats.filter(
          (item): item is string => typeof item === "string" && item.trim().length > 0,
        ),
      )]
        .map((item) => item.trim().slice(0, 160))
        .slice(0, 12)
    : [];

  const reference = makeReference();
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

  try {
    const [saved] = await db
      .insert(enquiries)
      .values({
        reference,
        kind,
        name: name!,
        email: email!,
        travelDates,
        guests: guests!,
        destinations: destinationList.length > 0 ? destinationList : null,
        retreats: retreatList.length > 0 ? retreatList : null,
        transfers: transferList.length > 0 ? transferList : null,
        message,
        ipAddress: forwardedFor ?? null,
      })
      .returning({ reference: enquiries.reference });

    // Optional concierge/backoffice relay. The enquiry is already stored in
    // PostgreSQL above, so a webhook failure never loses the request.
    const webhookUrl = process.env.CONCIERGE_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            reference: saved.reference,
            kind,
            name,
            email,
            travelDates,
            guests,
            destinations: destinationList,
            retreats: retreatList,
            transfers: transferList,
            message,
          }),
          signal: AbortSignal.timeout(8000),
        });
      } catch (webhookError) {
        console.error("Concierge webhook could not be reached", webhookError);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        reference: saved.reference,
        message:
          "Thank you. Your enquiry has been received by the Palawan Collective concierge team.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Enquiry could not be saved", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not save your enquiry just now. Please email concierge@palawancollective.com and we will pick it up manually.",
      },
      { status: 503 },
    );
  }
}
