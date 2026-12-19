import { timingSafeEqual } from "node:crypto";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { siteContent } from "@/db/schema";
import { defaultSiteContent, type SiteContentKey, getSiteContent } from "@/lib/site-content";
import { validateBranding } from "@/lib/branding";

export const runtime = "nodejs";

function isAuthorized(request: Request): boolean {
  const expected = process.env.EDITORIAL_ADMIN_TOKEN;
  if (!expected || expected.length < 24) return false;
  const header = request.headers.get("authorization") ?? "";
  const candidate = header.startsWith("Bearer ") ? header.slice(7) : "";
  const actual = Buffer.from(candidate);
  const secret = Buffer.from(expected);
  return actual.length === secret.length && timingSafeEqual(actual, secret);
}

function shapeMatches(template: unknown, candidate: unknown, path = "content"): string | null {
  if (Array.isArray(template)) {
    if (!Array.isArray(candidate)) return `${path} must be an array.`;
    if (template.length > 0 && candidate.length === 0) return `${path} must keep at least one item.`;
    if (template.length === 0) return null;
    for (let index = 0; index < candidate.length; index += 1) {
      const mismatch = shapeMatches(template[0], candidate[index], `${path}[${index}]`);
      if (mismatch) return mismatch;
    }
    return null;
  }
  if (template !== null && typeof template === "object") {
    if (candidate === null || typeof candidate !== "object" || Array.isArray(candidate)) {
      return `${path} must be an object.`;
    }
    const templateRecord = template as Record<string, unknown>;
    const candidateRecord = candidate as Record<string, unknown>;
    for (const [key, value] of Object.entries(templateRecord)) {
      if (!(key in candidateRecord)) return `${path}.${key} is required.`;
      const mismatch = shapeMatches(value, candidateRecord[key], `${path}.${key}`);
      if (mismatch) return mismatch;
    }
    return null;
  }
  if (template === null) return candidate === null ? null : null;
  if (typeof template !== typeof candidate) return `${path} has the wrong value type.`;
  return null;
}

function getContentKey(value: unknown): SiteContentKey | null {
  return typeof value === "string" && Object.hasOwn(defaultSiteContent, value)
    ? (value as SiteContentKey)
    : null;
}

export async function GET(request: Request) {
  if (!process.env.EDITORIAL_ADMIN_TOKEN || process.env.EDITORIAL_ADMIN_TOKEN.length < 24) {
    return NextResponse.json({ ok: false, error: "EDITORIAL_ADMIN_TOKEN is not configured." }, { status: 503 });
  }
  if (!isAuthorized(request)) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  try {
    const [content, savedRows] = await Promise.all([
      getSiteContent(),
      db.select({ key: siteContent.key, updatedAt: siteContent.updatedAt }).from(siteContent),
    ]);
    const updated = Object.fromEntries(savedRows.map((row) => [row.key, row.updatedAt.toISOString()]));
    return NextResponse.json({ ok: true, content, defaults: defaultSiteContent, updated });
  } catch (error) {
    console.error("Could not load site CMS content", error);
    return NextResponse.json({ ok: false, error: "Site content could not be loaded." }, { status: 503 });
  }
}

export async function PUT(request: Request) {
  if (!process.env.EDITORIAL_ADMIN_TOKEN || process.env.EDITORIAL_ADMIN_TOKEN.length < 24) {
    return NextResponse.json({ ok: false, error: "EDITORIAL_ADMIN_TOKEN is not configured." }, { status: 503 });
  }
  if (!isAuthorized(request)) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  let body: { key?: unknown; value?: unknown };
  try {
    body = (await request.json()) as { key?: unknown; value?: unknown };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON request." }, { status: 400 });
  }

  const key = getContentKey(body.key);
  if (!key) return NextResponse.json({ ok: false, error: "Unknown site-content section." }, { status: 400 });
  if (body.value === null || typeof body.value !== "object") {
    return NextResponse.json({ ok: false, error: "Section content must be a JSON object or array." }, { status: 400 });
  }

  let encoded: string;
  try {
    encoded = JSON.stringify(body.value);
  } catch {
    return NextResponse.json({ ok: false, error: "Section content could not be serialized." }, { status: 400 });
  }
  if (Buffer.byteLength(encoded, "utf8") > 3_500_000) {
    return NextResponse.json({ ok: false, error: "A content section must be smaller than 3 MB." }, { status: 413 });
  }

  const mismatch = shapeMatches(defaultSiteContent[key], body.value, key);
  if (mismatch) return NextResponse.json({ ok: false, error: mismatch }, { status: 400 });

  if (key === "branding") {
    const brandingError = validateBranding(body.value);
    if (brandingError) {
      return NextResponse.json({ ok: false, error: brandingError }, { status: 400 });
    }
  }

  try {
    const [saved] = await db
      .insert(siteContent)
      .values({ key, content: body.value, updatedBy: "editorial-admin" })
      .onConflictDoUpdate({
        target: siteContent.key,
        set: { content: body.value, updatedAt: new Date(), updatedBy: "editorial-admin" },
      })
      .returning({ key: siteContent.key, updatedAt: siteContent.updatedAt });
    return NextResponse.json({ ok: true, key: saved.key, updatedAt: saved.updatedAt.toISOString() });
  } catch (error) {
    console.error("Could not save site CMS content", error);
    return NextResponse.json({ ok: false, error: "Site content could not be saved." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  if (!process.env.EDITORIAL_ADMIN_TOKEN || process.env.EDITORIAL_ADMIN_TOKEN.length < 24) {
    return NextResponse.json({ ok: false, error: "EDITORIAL_ADMIN_TOKEN is not configured." }, { status: 503 });
  }
  if (!isAuthorized(request)) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  let body: { key?: unknown };
  try {
    body = (await request.json()) as { key?: unknown };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON request." }, { status: 400 });
  }
  const key = getContentKey(body.key);
  if (!key) return NextResponse.json({ ok: false, error: "Unknown site-content section." }, { status: 400 });

  try {
    await db.delete(siteContent).where(eq(siteContent.key, key));
    return NextResponse.json({ ok: true, key, message: "Saved override removed; built-in defaults are active." });
  } catch (error) {
    console.error("Could not reset site CMS section", error);
    return NextResponse.json({ ok: false, error: "Section could not be reset." }, { status: 503 });
  }
}
