"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AgentControls } from "@/components/agent-controls";
import { BrandingPanel } from "@/components/branding-panel";
import { CollectionQueue } from "@/components/collection-queue";
import { ProfileEditor } from "@/components/profile-editor";
import type { BrandingRecord } from "@/lib/branding";
import type { SiteContent, SiteContentKey } from "@/lib/site-content";

const groups: { title: string; keys: SiteContentKey[] }[] = [
  { title: "Site frame", keys: ["header", "footer"] },
  { title: "Homepage sections", keys: ["hero", "introduction", "collection", "journey", "experiences", "routeMap", "destinations", "amuma", "journalSection", "faq", "enquiry", "interludes"] },
  { title: "Structured collections", keys: ["retreatsData", "destinationsData", "destinationGuidesData", "journeyData", "journalData"] },
];

const labels: Record<SiteContentKey, string> = {
  branding: "Logo & brand sizing",
  transfers: "Transfer planner copy",
  header: "Header & navigation",
  hero: "Hero",
  introduction: "Editorial introduction",
  collection: "Retreat collection",
  journey: "14-day itinerary",
  experiences: "Experiences",
  routeMap: "Route map copy",
  destinations: "Destination index",
  amuma: "Amuma philosophy",
  journalSection: "Journal index",
  faq: "Frequently asked questions",
  enquiry: "Enquiry section",
  footer: "Footer",
  interludes: "Editorial interludes",
  retreatsData: "Retreat records",
  destinationsData: "Destination records",
  destinationGuidesData: "Community stories & guide notes",
  journeyData: "Journey stops & facts",
  journalData: "Journal articles",
};

const helpText: Record<SiteContentKey, string> = {
  branding: "Upload the logo, check its transparency, preview it on real surfaces and set its size in the header, footer and hero.",
  transfers: "Headline, comparison copy, summary wording and the seaplane disclaimer shown in the transfer planner.",
  header: "Brand name, navigation labels and the journey CTA.",
  hero: "Hero headline, supporting copy, image reference, buttons and indicators.",
  introduction: "The opening Palawan story, its image composition and discover link.",
  collection: "Collection title, lead resort selection, descriptive copy and CTAs.",
  journey: "The signature route, stop-by-stop days, bases, activity tags and facts.",
  experiences: "The experience cards, labels, story copy and destination links.",
  routeMap: "Map section copy and the default signature route.",
  destinations: "Destination discovery section headline and introduction.",
  amuma: "Amuma philosophy headline, text, image references and principles.",
  journalSection: "Journal section headline and introductory copy.",
  faq: "Questions and answers shown on the homepage.",
  enquiry: "Concierge heading, process steps and contact details.",
  footer: "Footer brand, navigation, social links, contact and image disclosure.",
  interludes: "The two editorial image-and-quote interludes on the homepage.",
  retreatsData: "All ten retreat names, locations, descriptions, highlights and photography references.",
  destinationsData: "Destination summaries, coordinates, experiences and related retreat slugs.",
  destinationGuidesData: "Long-form history, barangay/community notes, named sights and references for every destination.",
  journeyData: "Advanced itinerary data. The journey section also has a visual editor above.",
  journalData: "Full article data: titles, dek, stories, pull-quotes and photo references.",
};

const previewLinks: Partial<Record<SiteContentKey, string>> = {
  header: "/",
  hero: "/#top",
  introduction: "/#retreats",
  collection: "/#retreats",
  journey: "/#journey",
  experiences: "/#experiences",
  routeMap: "/#route-map",
  destinations: "/#destinations",
  amuma: "/#amuma",
  journalSection: "/#journal",
  faq: "/#faq",
  enquiry: "/#enquire",
  footer: "/#footer",
  retreatsData: "/#retreats",
  destinationsData: "/#destinations",
  destinationGuidesData: "/#destinations",
  journeyData: "/#journey",
  journalData: "/#journal",
};

type AdminProps = {
  adminConfigured: boolean;
  initialContent: SiteContent;
  updated: Record<string, string>;
};

function titleCase(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function blankLike(value: unknown): unknown {
  if (Array.isArray(value)) return [];
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value as Record<string, unknown>).map(([key, item]) => [key, blankLike(item)]));
  }
  if (typeof value === "number") return 0;
  if (typeof value === "boolean") return false;
  if (typeof value === "string") return "";
  return null;
}

function isMultiline(key: string, value: string) {
  return value.length > 100 || value.includes("\n") || /body|description|introduction|paragraph|story|detail|answer|disclosure|summary|overview|message|blurb|note|question/i.test(key);
}

function ValueEditor({
  value,
  fieldKey,
  onChange,
  depth = 0,
}: {
  value: unknown;
  fieldKey: string;
  onChange: (next: unknown) => void;
  depth?: number;
}) {
  if (typeof value === "string") {
    return (
      <label className="block min-w-0">
        <span className="field-label">{titleCase(fieldKey)}</span>
        {isMultiline(fieldKey, value) ? (
          <textarea value={value} rows={Math.max(2, Math.min(7, value.split("\n").length + 1))} onChange={(event) => onChange(event.target.value)} className="field resize-y text-[13px] leading-relaxed" />
        ) : (
          <input value={value} onChange={(event) => onChange(event.target.value)} className="field text-[13px]" />
        )}
      </label>
    );
  }

  if (typeof value === "number") {
    return (
      <label className="block">
        <span className="field-label">{titleCase(fieldKey)}</span>
        <input type="number" value={value} onChange={(event) => onChange(Number(event.target.value))} className="field text-[13px]" />
      </label>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-3 py-2">
        <input type="checkbox" checked={value} onChange={(event) => onChange(event.target.checked)} className="accent-[#c8a96a]" />
        <span className="font-label text-[9px] uppercase tracking-[0.14em] text-navy/65">{titleCase(fieldKey)}</span>
      </label>
    );
  }

  if (Array.isArray(value)) {
    const template = value[0];
    return (
      <fieldset className="min-w-0 border-l border-gold/50 pl-4">
        <legend className="field-label">{titleCase(fieldKey)} · {value.length}</legend>
        <div className="space-y-4">
          {value.map((item, index) => (
            <div key={`${fieldKey}-${index}`} className="relative min-w-0 border-t border-navy/10 pt-3">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-label text-[8px] uppercase tracking-[0.16em] text-gold-deep">Item {String(index + 1).padStart(2, "0")}</span>
                <button type="button" onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))} className="font-label text-[8px] uppercase tracking-[0.13em] text-navy/35 hover:text-red-700">Remove</button>
              </div>
              <ValueEditor
                value={item}
                fieldKey={`${fieldKey} item`}
                depth={depth + 1}
                onChange={(next) => onChange(value.map((current, itemIndex) => itemIndex === index ? next : current))}
              />
            </div>
          ))}
        </div>
        <button type="button" onClick={() => onChange([...value, blankLike(template ?? "")])} className="mt-3 font-label text-[8px] uppercase tracking-[0.15em] text-gold-deep hover:text-navy">
          + Add {fieldKey.endsWith("s") ? fieldKey.slice(0, -1) : "item"}
        </button>
      </fieldset>
    );
  }

  if (value !== null && typeof value === "object") {
    const object = value as Record<string, unknown>;
    return (
      <div className={[
        "grid min-w-0 gap-4",
        depth === 0 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1",
      ].join(" ")}>
        {Object.entries(object).map(([key, item]) => (
          <div key={key} className={key === "paragraphs" || key === "items" || key === "navigation" || key === "principles" || key === "steps" || key === "indicators" || key === "links" || key === "socials" || key === "stops" || key === "facts" ? "sm:col-span-2" : ""}>
            <ValueEditor
              value={item}
              fieldKey={key}
              depth={depth + 1}
              onChange={(next) => onChange({ ...object, [key]: next })}
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <label className="block">
      <span className="field-label">{titleCase(fieldKey)} · null</span>
      <input value="" placeholder="Leave blank for null" onChange={(event) => onChange(event.target.value || null)} className="field text-[13px]" />
    </label>
  );
}

export function SiteAdmin({ adminConfigured, initialContent, updated: initialUpdated }: AdminProps) {
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [updated, setUpdated] = useState(initialUpdated);
  const [activeKey, setActiveKey] = useState<SiteContentKey>("hero");
  const [draftText, setDraftText] = useState(JSON.stringify(initialContent.hero, null, 2));
  const [token, setToken] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [ready, setReady] = useState(false);
  const [rawMode, setRawMode] = useState(false);
  const [tab, setTab] = useState<"content" | "branding" | "agent" | "profiles">("content");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const savedText = useMemo(() => JSON.stringify(content[activeKey], null, 2), [content, activeKey]);
  const dirty = draftText !== savedText;
  const isDataCollection = activeKey.endsWith("Data") || activeKey === "journeyData";
  const previewHref = previewLinks[activeKey];

  useEffect(() => {
    let saved = "";
    try {
      saved = window.sessionStorage.getItem("palawan-odyssey-studio-token") ?? "";
      if (saved) setToken(saved);
    } catch {
      // Browser storage may be unavailable.
    }
    void refresh(saved, true);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function bearer(value = token): Record<string, string> {
    return value ? { Authorization: `Bearer ${value}` } : {};
  }

  async function refresh(value = token, quiet = false) {
    try {
      const response = await fetch("/api/admin/content", { headers: bearer(value), cache: "no-store" });
      const data = await response.json() as { ok?: boolean; error?: string; content?: SiteContent; defaults?: SiteContent; updated?: Record<string, string> };
      if (!response.ok || !data.ok || !data.content) {
        setUnlocked(false);
        if (!quiet) setError(data.error ?? "Could not load the CMS.");
        return;
      }
      setContent(data.content);
      setUpdated(data.updated ?? {});
      setDraftText(JSON.stringify(data.content[activeKey], null, 2));
      setUnlocked(true);
      setError("");
      setNotice("Content loaded from the live site defaults and saved overrides.");
    } catch {
      if (!quiet) setError("Could not reach the site content API.");
    }
  }

  async function unlock(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try { window.sessionStorage.setItem("palawan-odyssey-studio-token", token); } catch {}
    await refresh(token);
  }

  function selectSection(key: SiteContentKey) {
    setActiveKey(key);
    setDraftText(JSON.stringify(content[key], null, 2));
    setRawMode(key.endsWith("Data") || key === "journeyData");
    setError("");
    setNotice("");
  }

  function updateVisualValue(value: unknown) {
    setDraftText(JSON.stringify(value, null, 2));
  }

  async function save() {
    setError("");
    setNotice("");
    let value: unknown;
    try {
      value = JSON.parse(draftText);
    } catch {
      setError("This JSON has a syntax error. Correct it before saving.");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { ...bearer(), "Content-Type": "application/json" },
        body: JSON.stringify({ key: activeKey, value }),
      });
      const data = await response.json() as { ok?: boolean; error?: string; key?: string; updatedAt?: string };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Could not save content.");
      setContent((current) => ({ ...current, [activeKey]: value } as SiteContent));
      setUpdated((current) => ({ ...current, [activeKey]: data.updatedAt ?? new Date().toISOString() }));
      setDraftText(JSON.stringify(value, null, 2));
      setNotice(`${labels[activeKey]} saved to PostgreSQL and published to the live site.`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not save content.");
    } finally {
      setBusy(false);
    }
  }

  async function reset() {
    if (!window.confirm(`Restore ${labels[activeKey]} to the built-in defaults?`)) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/content", {
        method: "DELETE",
        headers: { ...bearer(), "Content-Type": "application/json" },
        body: JSON.stringify({ key: activeKey }),
      });
      const data = await response.json() as { ok?: boolean; error?: string; message?: string };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Could not restore defaults.");
      const responseAgain = await fetch("/api/admin/content", { headers: bearer(), cache: "no-store" });
      const refreshed = await responseAgain.json() as { ok?: boolean; content?: SiteContent; updated?: Record<string, string> };
      if (refreshed.content) {
        setContent(refreshed.content);
        setDraftText(JSON.stringify(refreshed.content[activeKey], null, 2));
        setUpdated(refreshed.updated ?? {});
      }
      setNotice("Built-in defaults restored for this section.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not restore defaults.");
    } finally {
      setBusy(false);
    }
  }

  if (!unlocked) {
    return (
      <main className="min-h-screen bg-ivory px-5 pb-20 pt-28 text-navy sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl border border-navy/12 bg-white p-7 sm:p-10">
          <p className="eyebrow text-gold-deep">Palawan Collective · Private CMS</p>
          <h1 className="display mt-4 text-[clamp(2.3rem,5vw,4rem)]">Site Administration</h1>
          <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-navy/65">
            Edit every homepage section, retreat, destination guide, itinerary,
            journal article, FAQ and footer item. Changes are stored in
            PostgreSQL and appear on the live site immediately after save.
          </p>
          {!adminConfigured ? (
            <div className="mt-6 border-l border-gold pl-4 text-[12px] leading-relaxed text-navy/60">
              Add a strong server-side <code className="font-mono">EDITORIAL_ADMIN_TOKEN</code> before unlocking the admin API. See <a className="underline" href="/STUDIO_SETUP.md">STUDIO_SETUP.md</a>.
            </div>
          ) : null}
          <form onSubmit={unlock} className="mt-8 flex flex-col gap-4 sm:flex-row">
            <label className="flex-1">
              <span className="field-label">Editorial admin token</span>
              <input type="password" value={token} onChange={(event) => setToken(event.target.value)} className="field" placeholder="Server-only secret" autoComplete="current-password" />
            </label>
            <button disabled={!ready || !token} className="btn btn-navy self-end">Unlock admin</button>
          </form>
          {error ? <p role="alert" className="field-error mt-4">{error}</p> : null}
          <Link href="/" className="link-gold mt-8 inline-flex">← Return to Palawan Collective</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f1ece2] pb-20 pt-24 text-navy">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-7 lg:px-10">
        <header className="flex flex-wrap items-end justify-between gap-5 border-b border-navy/15 pb-6">
          <div>
            <p className="eyebrow text-gold-deep">Palawan Collective · Content management</p>
            <h1 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">Site Administration</h1>
            <p className="mt-2 max-w-2xl text-[12px] leading-relaxed text-navy/55">Edit the site frame, every homepage section, FAQs and all structured travel records. Save publishes the change immediately.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/studio" className="btn btn-outline-navy">Open AI research studio</Link>
            <Link href="/" target="_blank" className="btn btn-navy">View live site ↗</Link>
          </div>
        </header>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-navy/10 bg-white px-4 py-3">
          <p className="text-[11px] leading-relaxed text-navy/60">Research drafts are separate from CMS content. The AI never edits live copy by itself; publish reviewed AI notes in the research studio.</p>
          <button type="button" onClick={() => { try { window.sessionStorage.removeItem("palawan-odyssey-studio-token"); } catch {} setUnlocked(false); setToken(""); }} className="font-label text-[8px] uppercase tracking-[0.16em] text-navy/45 hover:text-navy">Lock admin</button>
        </div>

        <nav aria-label="Admin workspaces" className="mt-6 flex flex-wrap gap-2">
          {(
            [
              ["content", "Site content"],
              ["branding", "Branding & logo"],
              ["agent", "AI agent"],
              ["profiles", "Destination & retreat profiles"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              aria-pressed={tab === key}
              className={[
                "border px-4 py-2.5 font-label text-[9px] uppercase tracking-[0.18em] transition-colors",
                tab === key
                  ? "border-navy bg-navy text-ivory"
                  : "border-navy/20 text-navy/60 hover:border-gold hover:text-navy",
              ].join(" ")}
            >
              {label}
            </button>
          ))}
        </nav>

        {tab === "agent" ? (
          <div className="mt-6 space-y-6">
            <AgentControls token={token} />
            <CollectionQueue token={token} />
          </div>
        ) : null}

        {tab === "profiles" ? (
          <div className="mt-6">
            <ProfileEditor
              token={token}
              destinations={content.destinationsData.map((item) => ({ slug: item.slug, name: item.name }))}
              retreats={content.retreatsData.map((item) => ({ slug: item.slug, name: item.name }))}
            />
          </div>
        ) : null}

        {tab === "branding" ? (
          <div className="mt-6">
            <BrandingPanel
              token={token}
              saved={content.branding}
              onSaved={(value, updatedAt) => {
                setContent((current) => ({ ...current, branding: value }));
                setUpdated((current) => ({ ...current, branding: updatedAt }));
              }}
            />
          </div>
        ) : null}

        <div
          className={[
            "mt-7 grid gap-6 lg:grid-cols-[265px_minmax(0,1fr)]",
            tab === "content" ? "" : "hidden",
          ].join(" ")}
        >
          <aside className="space-y-5">
            {groups.map((group) => (
              <section key={group.title} className="border border-navy/10 bg-white p-4">
                <p className="eyebrow mb-3 text-[8px] text-navy/40">{group.title}</p>
                <ul className="space-y-1">
                  {group.keys.map((key) => (
                    <li key={key}>
                      <button type="button" onClick={() => selectSection(key)} className={[
                        "w-full px-3 py-2.5 text-left font-label text-[9px] uppercase leading-snug tracking-[0.12em] transition-colors",
                        activeKey === key ? "bg-navy text-ivory" : "text-navy/60 hover:bg-sand/60 hover:text-navy",
                      ].join(" ")}>
                        <span className="block">{labels[key]}</span>
                        {updated[key] ? <span className={activeKey === key ? "mt-1 block text-[7px] normal-case tracking-normal text-ivory/55" : "mt-1 block text-[7px] normal-case tracking-normal text-navy/35"}>Saved {new Date(updated[key]).toLocaleDateString()}</span> : null}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </aside>

          <section className="min-w-0 border border-navy/10 bg-white">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-navy/10 px-5 py-5 sm:px-7">
              <div>
                <p className="eyebrow text-[8px] text-gold-deep">Live content section</p>
                <h2 className="display mt-2 text-[1.7rem]">{labels[activeKey]}</h2>
                <p className="mt-2 max-w-2xl text-[11px] leading-relaxed text-navy/55">{helpText[activeKey]}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {previewHref ? <Link href={previewHref} target="_blank" className="font-label text-[8px] uppercase tracking-[0.15em] text-navy/50 hover:text-gold-deep">Preview ↗</Link> : null}
                <button type="button" onClick={() => setRawMode((value) => !value)} className="font-label text-[8px] uppercase tracking-[0.15em] text-navy/50 hover:text-gold-deep">{rawMode ? "Visual fields" : "Raw JSON"}</button>
              </div>
            </div>

            <div className="px-5 py-6 sm:px-7">
              {rawMode ? (
                <label className="block">
                  <span className="field-label">JSON content · advanced editor</span>
                  <textarea spellCheck={false} value={draftText} onChange={(event) => setDraftText(event.target.value)} rows={28} className="mt-2 w-full border border-navy/15 bg-[#fbfaf7] p-4 font-mono text-[11px] leading-relaxed text-navy outline-none focus:border-gold" />
                </label>
              ) : (
                <div className="space-y-6">
                  <ValueEditor value={JSON.parse(draftText)} fieldKey={activeKey} onChange={updateVisualValue} />
                  <details className="border-t border-navy/10 pt-4">
                    <summary className="cursor-pointer font-label text-[8px] uppercase tracking-[0.15em] text-navy/45">Show the underlying JSON</summary>
                    <pre className="mt-3 max-h-[420px] overflow-auto bg-[#fbfaf7] p-4 font-mono text-[9px] leading-relaxed text-navy/65">{draftText}</pre>
                  </details>
                </div>
              )}

              {error ? <p role="alert" className="field-error mt-5">{error}</p> : null}
              {notice ? <p role="status" className="mt-5 text-[11px] text-forest">{notice}</p> : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-5">
                <div className="flex items-center gap-4">
                  <span className={dirty ? "font-label text-[8px] uppercase tracking-[0.14em] text-gold-deep" : "font-label text-[8px] uppercase tracking-[0.14em] text-navy/35"}>{dirty ? "Unsaved changes" : "All changes saved"}</span>
                  {updated[activeKey] ? <span className="text-[9px] text-navy/35">Last saved {new Date(updated[activeKey]).toLocaleString()}</span> : null}
                </div>
                <div className="flex flex-wrap gap-3">
                  <button type="button" disabled={busy} onClick={() => void reset()} className="btn btn-outline-navy disabled:opacity-40">Restore defaults</button>
                  <button type="button" disabled={busy || !dirty} onClick={() => void save()} className="btn btn-navy disabled:opacity-40">{busy ? "Saving…" : "Save & publish"}</button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
