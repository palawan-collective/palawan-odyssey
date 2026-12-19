"use client";

import { useEffect, useState } from "react";

type Target = { slug: string; name: string };

type Kind = "destination" | "retreat";

/**
 * Reviews and edits the curated destination-card and retreat-profile records.
 * Records are stored in `site_content` and rendered on the public pages; every
 * field is optional and unverified links are never displayed publicly.
 */
export function ProfileEditor({
  token,
  destinations,
  retreats,
}: {
  token: string;
  destinations: Target[];
  retreats: Target[];
}) {
  const [kind, setKind] = useState<Kind>("destination");
  const [slug, setSlug] = useState(destinations[0]?.slug ?? "");
  const [text, setText] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const targets = kind === "destination" ? destinations : retreats;

  useEffect(() => {
    void load(kind, slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, slug]);

  async function load(nextKind: Kind, nextSlug: string) {
    if (!nextSlug) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        `/api/admin/profile?kind=${nextKind}&slug=${encodeURIComponent(nextSlug)}`,
        { headers: token ? { Authorization: `Bearer ${token}` } : {}, cache: "no-store" },
      );
      const data = (await response.json()) as { ok?: boolean; error?: string; profile?: unknown; saved?: boolean };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Could not load the profile.");
      setText(JSON.stringify(data.profile, null, 2));
      setIsSaved(data.saved === true);
      setLoaded(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load the profile.");
      setLoaded(false);
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    let profile: unknown;
    try {
      profile = JSON.parse(text);
    } catch {
      setError("The profile is not valid JSON. Fix the syntax before saving.");
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), "Content-Type": "application/json" },
        body: JSON.stringify({ kind, slug, profile }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string; message?: string; profile?: unknown };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Could not save the profile.");
      if (data.profile) setText(JSON.stringify(data.profile, null, 2));
      setIsSaved(true);
      setNotice(data.message ?? "Profile saved.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not save the profile.");
    } finally {
      setBusy(false);
    }
  }

  async function reset() {
    if (!window.confirm(`Reset the ${kind} profile for ${slug} to built-in defaults?`)) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/profile", {
        method: "DELETE",
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), "Content-Type": "application/json" },
        body: JSON.stringify({ kind, slug }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string; message?: string; profile?: unknown };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Could not reset the profile.");
      if (data.profile) setText(JSON.stringify(data.profile, null, 2));
      setIsSaved(false);
      setNotice(data.message ?? "Profile reset.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not reset the profile.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="border border-navy/10 bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow text-gold-deep">Curated profiles</p>
          <h2 className="display mt-2 text-[1.8rem] text-navy">Destination cards &amp; retreat profiles</h2>
          <p className="mt-2 max-w-2xl text-[12px] leading-relaxed text-navy/55">
            Verified links, galleries, transport notes, facilities and sources for
            the public destination cards and property profiles. Only links marked{" "}
            <code className="font-mono text-[11px]">verified</code> are shown publicly.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={[
              "border px-3 py-1.5 font-label text-[8px] uppercase tracking-[0.14em]",
              isSaved ? "border-forest/40 text-forest" : "border-gold/50 text-gold-deep",
            ].join(" ")}
          >
            {isSaved ? "Published record" : "Not populated yet"}
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label>
          <span className="field-label">Record type</span>
          <select
            value={kind}
            onChange={(event) => {
              const next = event.target.value as Kind;
              setKind(next);
              setSlug((next === "destination" ? destinations : retreats)[0]?.slug ?? "");
            }}
            className="field"
          >
            <option value="destination">Destination card</option>
            <option value="retreat">Retreat profile</option>
          </select>
        </label>
        <label>
          <span className="field-label">Target</span>
          <select value={slug} onChange={(event) => setSlug(event.target.value)} className="field">
            {targets.map((target) => (
              <option key={target.slug} value={target.slug}>
                {target.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 block">
        <span className="field-label">Profile record · JSON</span>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          spellCheck={false}
          disabled={!loaded}
          className="mt-1 min-h-[520px] w-full border border-navy/20 bg-ivory/60 p-4 font-mono text-[11px] leading-relaxed text-navy outline-none focus:border-gold"
        />
      </label>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" disabled={busy || !loaded} onClick={() => void save()} className="btn btn-navy disabled:opacity-40">
          {busy ? "Working…" : "Save & publish"}
        </button>
        <button type="button" disabled={busy || !loaded} onClick={() => void load(kind, slug)} className="btn btn-outline-navy disabled:opacity-40">
          Reload
        </button>
        <button type="button" disabled={busy || !loaded} onClick={() => void reset()} className="font-label text-[8px] uppercase tracking-[0.16em] text-navy/45 hover:text-navy disabled:opacity-40">
          Reset to defaults
        </button>
      </div>

      {notice ? <p role="status" className="mt-4 text-[11px] text-forest">{notice}</p> : null}
      {error ? <p role="alert" className="mt-4 field-error">{error}</p> : null}
    </section>
  );
}
