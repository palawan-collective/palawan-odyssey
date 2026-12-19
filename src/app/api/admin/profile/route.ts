import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { siteContent } from "@/db/schema";
import { adminTokenConfigured, hasAccessIdentity, isAdminRequest } from "@/lib/admin-auth";
import { getDestination } from "@/lib/destinations";
import { getRetreat } from "@/lib/retreats";
import {
  destinationProfileKey,
  emptyDestinationProfile,
  emptyRetreatProfile,
  normalizeDestinationProfile,
  normalizeRetreatProfile,
  retreatProfileKey,
  validateDestinationProfile,
  validateRetreatProfile,
} from "@/lib/profiles";

export const runtime = "nodejs";

function adminError(request: Request) {
  if (isAdminRequest(request)) return null;
  if (!adminTokenConfigured() && !hasAccessIdentity(request)) {
    return NextResponse.json({ ok: false, error: "EDITORIAL_ADMIN_TOKEN is not configured." }, { status: 503 });
  }
  return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
}

function resolveTarget(kind: unknown, slug: unknown) {
  if (kind === "destination" && typeof slug === "string" && getDestination(slug)) {
    return { kind: "destination" as const, slug, key: destinationProfileKey(slug) };
  }
  if (kind === "retreat" && typeof slug === "string" && getRetreat(slug)) {
    return { kind: "retreat" as const, slug, key: retreatProfileKey(slug) };
  }
  return null;
}

export async function GET(request: Request) {
  const denied = adminError(request);
  if (denied) return denied;

  const url = new URL(request.url);
  const target = resolveTarget(url.searchParams.get("kind"), url.searchParams.get("slug"));
  if (!target) {
    return NextResponse.json({ ok: false, error: "Choose a listed destination or retreat." }, { status: 400 });
  }

  try {
    const [row] = await db
      .select({ content: siteContent.content })
      .from(siteContent)
      .where(eq(siteContent.key, target.key))
      .limit(1);
    const saved = row?.content ?? null;
    const profile =
      target.kind === "destination"
        ? normalizeDestinationProfile(target.slug, saved)
        : normalizeRetreatProfile(target.slug, saved);
    return NextResponse.json({
      ok: true,
      kind: target.kind,
      slug: target.slug,
      key: target.key,
      saved: saved !== null,
      profile,
    });
  } catch (error) {
    console.error("Could not load profile", error);
    return NextResponse.json({ ok: false, error: "The profile could not be loaded." }, { status: 503 });
  }
}

export async function PUT(request: Request) {
  const denied = adminError(request);
  if (denied) return denied;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON request." }, { status: 400 });
  }

  const target = resolveTarget(body.kind, body.slug);
  if (!target) {
    return NextResponse.json({ ok: false, error: "Choose a listed destination or retreat." }, { status: 400 });
  }

  const problem =
    target.kind === "destination"
      ? validateDestinationProfile(body.profile)
      : validateRetreatProfile(body.profile);
  if (problem) return NextResponse.json({ ok: false, error: problem }, { status: 400 });

  const profile =
    target.kind === "destination"
      ? normalizeDestinationProfile(target.slug, body.profile)
      : normalizeRetreatProfile(target.slug, body.profile);

  try {
    await db
      .insert(siteContent)
      .values({
        key: target.key,
        content: profile,
        updatedBy: "editorial-admin",
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: siteContent.key,
        set: { content: profile, updatedBy: "editorial-admin", updatedAt: new Date() },
      });
    return NextResponse.json({ ok: true, profile, message: "Profile saved and published." });
  } catch (error) {
    console.error("Could not save profile", error);
    return NextResponse.json({ ok: false, error: "The profile could not be saved." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  const denied = adminError(request);
  if (denied) return denied;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON request." }, { status: 400 });
  }

  const target = resolveTarget(body.kind, body.slug);
  if (!target) {
    return NextResponse.json({ ok: false, error: "Choose a listed destination or retreat." }, { status: 400 });
  }

  try {
    await db.delete(siteContent).where(eq(siteContent.key, target.key));
    const profile =
      target.kind === "destination"
        ? emptyDestinationProfile(target.slug)
        : emptyRetreatProfile(target.slug);
    return NextResponse.json({ ok: true, profile, message: "Profile reset to the built-in defaults." });
  } catch (error) {
    console.error("Could not reset profile", error);
    return NextResponse.json({ ok: false, error: "The profile could not be reset." }, { status: 503 });
  }
}
