import { timingSafeEqual } from "node:crypto";

/**
 * Privileged requests are authorized by either:
 *
 * 1. A bearer `EDITORIAL_ADMIN_TOKEN` — used by local development and scripts,
 *    and as a fallback whenever Cloudflare Access is not in front of a path.
 * 2. Cloudflare Access identity. Access authenticates the editor at the edge
 *    before the request reaches the Worker, then adds the
 *    `Cf-Access-Jwt-Assertion` and `Cf-Access-Authenticated-User-Email` headers.
 *    Access strips client-supplied copies of these headers, so on an
 *    Access-protected path their presence means the request passed a policy.
 *
 * The allowed Access emails are configured with `ADMIN_EMAILS`
 * (comma-separated); the default is the site owner.
 */
const DEFAULT_ALLOWED_EMAILS = "david@palawancollective.com";

export function adminTokenConfigured(): boolean {
  const expected = process.env.EDITORIAL_ADMIN_TOKEN;
  return Boolean(expected && expected.length >= 24);
}

export function hasAccessIdentity(request: Request): boolean {
  return Boolean(
    request.headers.get("cf-access-authenticated-user-email") &&
      request.headers.get("cf-access-jwt-assertion"),
  );
}

function accessEmailAllowed(request: Request): boolean {
  const email = request.headers.get("cf-access-authenticated-user-email");
  if (!email) return false;
  const allowed = (process.env.ADMIN_EMAILS ?? DEFAULT_ALLOWED_EMAILS)
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(email.toLowerCase());
}

export function isAdminRequest(request: Request): boolean {
  const expected = process.env.EDITORIAL_ADMIN_TOKEN;
  if (expected && expected.length >= 24) {
    const header = request.headers.get("authorization") ?? "";
    const candidate = header.startsWith("Bearer ") ? header.slice(7) : "";
    if (candidate) {
      const actual = Buffer.from(candidate);
      const secret = Buffer.from(expected);
      if (actual.length === secret.length && timingSafeEqual(actual, secret)) {
        return true;
      }
    }
  }

  return hasAccessIdentity(request) && accessEmailAllowed(request);
}
