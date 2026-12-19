import { timingSafeEqual } from "node:crypto";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { editorialResearch } from "@/db/schema";

type Props = { params: Promise<{ id: string }> };
type ReviewBody = { status?: unknown; reviewerNote?: unknown };

function isAuthorized(request: Request): boolean {
  const expected = process.env.EDITORIAL_ADMIN_TOKEN;
  if (!expected || expected.length < 24) return false;
  const header = request.headers.get("authorization") ?? "";
  const candidate = header.startsWith("Bearer ") ? header.slice(7) : "";
  const actual = Buffer.from(candidate);
  const secret = Buffer.from(expected);
  return actual.length === secret.length && timingSafeEqual(actual, secret);
}

export async function PATCH(request: Request, { params }: Props) {
  if (!process.env.EDITORIAL_ADMIN_TOKEN || process.env.EDITORIAL_ADMIN_TOKEN.length < 24) {
    return NextResponse.json(
      { ok: false, error: "The editorial workspace is not enabled." },
      { status: 503 },
    );
  }
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const { id: rawId } = await params;
  const id = Number.parseInt(rawId, 10);
  if (!Number.isSafeInteger(id) || id < 1) {
    return NextResponse.json({ ok: false, error: "Invalid draft ID." }, { status: 400 });
  }

  let body: ReviewBody;
  try {
    body = (await request.json()) as ReviewBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON request." }, { status: 400 });
  }

  if (body.status !== "published" && body.status !== "rejected") {
    return NextResponse.json(
      { ok: false, error: "Choose publish or archive." },
      { status: 400 },
    );
  }
  const reviewerNote = typeof body.reviewerNote === "string" ? body.reviewerNote.trim().slice(0, 2000) : "";

  try {
    const [existing] = await db
      .select({
        id: editorialResearch.id,
        status: editorialResearch.status,
        citations: editorialResearch.content,
      })
      .from(editorialResearch)
      .where(eq(editorialResearch.id, id))
      .limit(1);

    if (!existing) {
      return NextResponse.json({ ok: false, error: "Research draft not found." }, { status: 404 });
    }
    if (existing.status !== "pending") {
      return NextResponse.json(
        { ok: false, error: "This draft has already been reviewed." },
        { status: 409 },
      );
    }

    if (body.status === "published" && reviewerNote.length < 20) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Add a reviewer note of at least 20 characters confirming what you checked before publishing.",
        },
        { status: 400 },
      );
    }

    const [updated] = await db
      .update(editorialResearch)
      .set({
        status: body.status,
        reviewerNote: reviewerNote || null,
        reviewedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(editorialResearch.id, id))
      .returning({ id: editorialResearch.id, reference: editorialResearch.reference, status: editorialResearch.status });

    return NextResponse.json({ ok: true, draft: updated });
  } catch (error) {
    console.error("Could not review editorial research draft", error);
    return NextResponse.json(
      { ok: false, error: "The draft could not be updated." },
      { status: 503 },
    );
  }
}
