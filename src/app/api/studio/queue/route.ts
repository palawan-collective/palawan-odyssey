import { eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { editorialResearch, researchQueue } from "@/db/schema";
import { adminTokenConfigured, hasAccessIdentity, isAdminRequest } from "@/lib/admin-auth";
import { destinations } from "@/lib/destinations";
import { retreats } from "@/lib/retreats";

export const runtime = "nodejs";

const STATUSES = new Set(["queued", "running", "done", "error", "skipped"]);

function adminError(request: Request) {
  if (isAdminRequest(request)) return null;
  if (!adminTokenConfigured() && !hasAccessIdentity(request)) {
    return NextResponse.json({ ok: false, error: "EDITORIAL_ADMIN_TOKEN is not configured." }, { status: 503 });
  }
  return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
}

type DraftStatus = { targetKind: string; targetSlug: string; status: string };

function draftMap(rows: DraftStatus[]) {
  const map = new Map<string, string[]>();
  for (const row of rows) {
    const key = `${row.targetKind}:${row.targetSlug}`;
    map.set(key, [...(map.get(key) ?? []), row.status]);
  }
  return map;
}

export async function GET(request: Request) {
  const denied = adminError(request);
  if (denied) return denied;

  try {
    // A "running" row left behind by a closed tab is claimable again.
    await db
      .update(researchQueue)
      .set({ status: "queued", updatedAt: new Date() })
      .where(eq(researchQueue.status, "running"));

    const [rows, drafts] = await Promise.all([
      db.select().from(researchQueue).orderBy(researchQueue.priority, researchQueue.id),
      db
        .select({
          targetKind: editorialResearch.targetKind,
          targetSlug: editorialResearch.targetSlug,
          status: editorialResearch.status,
        })
        .from(editorialResearch),
    ]);

    const byTarget = draftMap(drafts);
    const coverage = (kind: "destination" | "retreat", list: { slug: string }[]) => ({
      total: list.length,
      researched: list.filter((item) => (byTarget.get(`${kind}:${item.slug}`) ?? []).length > 0).length,
      published: list.filter((item) => (byTarget.get(`${kind}:${item.slug}`) ?? []).includes("published")).length,
    });

    return NextResponse.json({
      ok: true,
      rows,
      stats: {
        destinations: coverage("destination", destinations),
        retreats: coverage("retreat", retreats),
        queue: {
          queued: rows.filter((row) => row.status === "queued").length,
          running: rows.filter((row) => row.status === "running").length,
          done: rows.filter((row) => row.status === "done").length,
          error: rows.filter((row) => row.status === "error").length,
        },
      },
    });
  } catch (error) {
    console.error("Could not load the research queue", error);
    return NextResponse.json({ ok: false, error: "The research queue could not be loaded." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const denied = adminError(request);
  if (denied) return denied;

  try {
    const targets = [
      ...destinations.map((item) => ({ kind: "destination" as const, slug: item.slug, name: item.name })),
      ...retreats.map((item) => ({ kind: "retreat" as const, slug: item.slug, name: item.name })),
    ];
    const drafts = await db
      .select({
        targetKind: editorialResearch.targetKind,
        targetSlug: editorialResearch.targetSlug,
        status: editorialResearch.status,
      })
      .from(editorialResearch);
    const byTarget = draftMap(drafts);

    let added = 0;
    let skipped = 0;
    for (const target of targets) {
      const statuses = byTarget.get(`${target.kind}:${target.slug}`) ?? [];
      // Never duplicate work: a pending or published draft already covers it.
      if (statuses.some((status) => status === "pending" || status === "published")) {
        skipped += 1;
        continue;
      }
      const priority = statuses.length === 0 ? 1 : 2;
      await db
        .insert(researchQueue)
        .values({
          targetKind: target.kind,
          targetSlug: target.slug,
          targetName: target.name,
          priority,
        })
        .onConflictDoUpdate({
          target: [researchQueue.targetKind, researchQueue.targetSlug],
          set: { status: "queued", priority, lastError: null, updatedAt: new Date() },
        });
      added += 1;
    }

    return NextResponse.json({ ok: true, added, skipped });
  } catch (error) {
    console.error("Could not build the research queue", error);
    return NextResponse.json({ ok: false, error: "The research queue could not be built." }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  const denied = adminError(request);
  if (denied) return denied;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON request." }, { status: 400 });
  }

  const id = Number(body.id);
  const status = typeof body.status === "string" ? body.status : "";
  if (!Number.isSafeInteger(id) || id < 1) {
    return NextResponse.json({ ok: false, error: "Invalid queue item." }, { status: 400 });
  }
  if (!STATUSES.has(status)) {
    return NextResponse.json({ ok: false, error: "Invalid queue status." }, { status: 400 });
  }

  try {
    await db
      .update(researchQueue)
      .set({
        status,
        draftId: Number.isSafeInteger(Number(body.draftId)) ? Number(body.draftId) : null,
        lastError: typeof body.lastError === "string" ? body.lastError.slice(0, 1000) : null,
        attempts: status === "running" ? sql`${researchQueue.attempts} + 1` : researchQueue.attempts,
        updatedAt: new Date(),
      })
      .where(eq(researchQueue.id, id));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Could not update the research queue", error);
    return NextResponse.json({ ok: false, error: "The queue item could not be updated." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  const denied = adminError(request);
  if (denied) return denied;

  try {
    await db.delete(researchQueue);
    return NextResponse.json({ ok: true, message: "Research queue cleared." });
  } catch (error) {
    console.error("Could not clear the research queue", error);
    return NextResponse.json({ ok: false, error: "The research queue could not be cleared." }, { status: 503 });
  }
}
