"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { destinations } from "@/lib/destinations";
import { retreats } from "@/lib/retreats";
import type { EditorialResearchContent, ResearchCitation } from "@/db/schema";

type TargetKind = "destination" | "retreat";
type Provider = "openrouter" | "local";
type DraftRow = {
  id: number;
  reference: string;
  targetKind: TargetKind;
  targetSlug: string;
  targetName: string;
  focus: string;
  editorBrief: string | null;
  sourceUrls: string[] | null;
  provider: string;
  model: string;
  webSearch: boolean;
  status: "pending" | "published" | "rejected" | string;
  content: EditorialResearchContent;
  reviewerNote: string | null;
  createdAt: string;
  reviewedAt: string | null;
};

type StudioProps = {
  adminConfigured: boolean;
  openRouterConfigured: boolean;
  openRouterModel: string;
  localConfigured: boolean;
  localBaseUrl: string;
  localModel: string;
  defaultProvider: Provider;
  agentEnabled: boolean;
  agentPaused: boolean;
};

const TOKEN_KEY = "palawan-odyssey-studio-token";
const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

function displayDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf())
    ? ""
    : new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function targetHref(draft: DraftRow) {
  return draft.targetKind === "retreat"
    ? `/retreats/${draft.targetSlug}`
    : `/destinations/${draft.targetSlug}`;
}

export function EditorialStudio({
  adminConfigured,
  openRouterConfigured,
  openRouterModel,
  localConfigured,
  localBaseUrl,
  localModel,
  defaultProvider,
  agentEnabled,
  agentPaused,
}: StudioProps) {
  const [token, setToken] = useState("");
  const [tokenReady, setTokenReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [kind, setKind] = useState<TargetKind>("retreat");
  const [slug, setSlug] = useState(retreats[0]?.slug ?? "");
  const [provider, setProvider] = useState<Provider>(defaultProvider);
  const [paidAcknowledged, setPaidAcknowledged] = useState(false);
  const selectedModelIsFree = openRouterModel === "openrouter/free" || openRouterModel.endsWith(":free");
  const [focus, setFocus] = useState(
    "Research the resort or place's local history, connected barangays and named sights. Cite every factual claim and flag anything that needs checking.",
  );
  const [editorBrief, setEditorBrief] = useState("");
  const [sourceUrls, setSourceUrls] = useState("");
  const [webSearch, setWebSearch] = useState(false);
  const [drafts, setDrafts] = useState<DraftRow[]>([]);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [batchKind, setBatchKind] = useState<TargetKind | null>(null);
  const [batchProgress, setBatchProgress] = useState({ done: 0, total: 0, name: "" });
  const [reviewNotes, setReviewNotes] = useState<Record<number, string>>({});
  const stopBatchRef = useRef(false);

  const targetList = kind === "retreat" ? retreats : destinations;
  const selectedTarget = targetList.find((item) => item.slug === slug) ?? targetList[0];

  useEffect(() => {
    let saved = "";
    try {
      saved = window.sessionStorage.getItem(TOKEN_KEY) ?? "";
      if (saved) setToken(saved);
    } catch {
      // Session storage can be unavailable in hardened browser contexts.
    }
    void loadDrafts(saved, true);
    setTokenReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function authorization(candidate = token): Record<string, string> {
    return candidate ? { Authorization: `Bearer ${candidate}` } : {};
  }

  async function loadDrafts(candidate = token, quiet = false) {
    try {
      const response = await fetch("/api/studio/research", {
        headers: authorization(candidate),
        cache: "no-store",
      });
      const data = (await response.json()) as { ok?: boolean; error?: string; drafts?: DraftRow[] };
      if (!response.ok || !data.ok) {
        setUnlocked(false);
        if (!quiet) setError(data.error ?? "Could not open the review queue.");
        return;
      }
      setDrafts(data.drafts ?? []);
      setUnlocked(true);
      setError("");
      if (!quiet) setNotice("Review queue refreshed.");
    } catch {
      if (!quiet) setError("Could not reach the studio API.");
    }
  }

  async function unlock(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    if (!token) {
      setError("Enter the server's editorial access token.");
      return;
    }
    try {
      window.sessionStorage.setItem(TOKEN_KEY, token);
    } catch {
      // The token stays in this page session if browser storage is blocked.
    }
    await loadDrafts(token);
  }

  function lock() {
    try {
      window.sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      // Ignore blocked storage.
    }
    setToken("");
    setUnlocked(false);
    setDrafts([]);
    setNotice("Studio locked.");
  }

  async function generateOne(targetKind: TargetKind, targetSlug: string, quiet = false) {
    const response = await fetch("/api/studio/research", {
      method: "POST",
      headers: { ...authorization(), "Content-Type": "application/json" },
      body: JSON.stringify({
        targetKind,
        targetSlug,
        focus,
        editorBrief,
        sourceUrls: sourceUrls.split("\n").map((item) => item.trim()).filter(Boolean),
        provider,
        webSearch: provider === "openrouter" && webSearch,
      }),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string; reference?: string };
    if (!response.ok || !data.ok) {
      throw new Error(data.error ?? `Research request failed (${response.status}).`);
    }
    if (!quiet) {
      setNotice(`Draft ${data.reference ?? ""} saved for human review. It is not public yet.`);
      await loadDrafts(token, true);
    }
    return data;
  }

  async function submitOne(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedTarget || !unlocked) return;
    if (provider === "openrouter" && !selectedModelIsFree && !paidAcknowledged) {
      setError("Confirm the selected paid model in Agent Controls before running it.");
      return;
    }
    if (!agentEnabled || agentPaused) {
      setError("Enable and unpause the agent in Admin → Agent Controls before running research.");
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await generateOne(kind, selectedTarget.slug);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Research failed.");
    } finally {
      setBusy(false);
    }
  }

  async function runBatch(targetKind: TargetKind) {
    if (provider === "openrouter" && !selectedModelIsFree && !paidAcknowledged) {
      setError("Confirm the selected paid model in Agent Controls before starting a batch.");
      return;
    }
    if (!agentEnabled || agentPaused) {
      setError("Enable and unpause the agent in Admin → Agent Controls before starting a batch.");
      return;
    }
    const items = targetKind === "retreat" ? retreats : destinations;
    stopBatchRef.current = false;
    setBatchKind(targetKind);
    setBusy(true);
    setError("");
    setNotice("");
    setBatchProgress({ done: 0, total: items.length, name: "Starting" });
    let completed = 0;
    try {
      for (let index = 0; index < items.length; index += 1) {
        if (stopBatchRef.current) break;
        const item = items[index];
        setBatchProgress({ done: completed, total: items.length, name: item.name });
        try {
          await generateOne(targetKind, item.slug, true);
          completed += 1;
          setBatchProgress({ done: completed, total: items.length, name: item.name });
          await loadDrafts(token, true);
        } catch (reason) {
          setError(
            `${item.name}: ${reason instanceof Error ? reason.message : "Research failed."} The saved drafts are kept; you can resume later.`,
          );
          break;
        }
        // Keep a respectful distance from OpenRouter's free request limits.
        if (index < items.length - 1 && !stopBatchRef.current) await wait(6_000);
      }
    } finally {
      setBatchKind(null);
      setBusy(false);
      setNotice(
        `${completed} ${targetKind === "retreat" ? "retreat" : "destination"} draft${completed === 1 ? "" : "s"} saved for human review. Nothing was published.`,
      );
      stopBatchRef.current = false;
    }
  }

  async function reviewDraft(id: number, status: "published" | "rejected") {
    setError("");
    setNotice("");
    const response = await fetch(`/api/studio/research/${id}`, {
      method: "PATCH",
      headers: { ...authorization(), "Content-Type": "application/json" },
      body: JSON.stringify({ status, reviewerNote: reviewNotes[id] ?? "" }),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string };
    if (!response.ok || !data.ok) {
      setError(data.error ?? "The review decision could not be saved.");
      return;
    }
    setNotice(status === "published" ? "Published notes are now visible on the public page." : "Draft archived; it will not appear publicly.");
    await loadDrafts(token, true);
  }

  const pendingCount = drafts.filter((draft) => draft.status === "pending").length;
  const publishedCount = drafts.filter((draft) => draft.status === "published").length;

  return (
    <main className="min-h-screen bg-ivory pb-20 text-navy">
      <section className="bg-navy text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-28 sm:px-8 lg:px-12 lg:pb-14">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <p className="eyebrow flex items-center gap-3 text-gold">
                <span className="h-px w-8 bg-gold" aria-hidden />
                Private editorial workspace
              </p>
              <h1 className="display mt-5 text-[clamp(2.3rem,5vw,4.5rem)] text-ivory">
                Field Notes
                <br />
                <em className="italic">Studio.</em>
              </h1>
              <p className="mt-5 max-w-2xl text-[14px] leading-relaxed text-ivory/65">
                Research one retreat or destination at a time, or run a
                sequential batch. Every generated result stays private until a
                human reviews its sources and publishes it.
              </p>
              <p className="mt-3 font-label text-[9px] uppercase tracking-[0.15em] text-ivory/45">
                Agent state: {agentEnabled && !agentPaused ? "enabled" : agentPaused ? "paused" : "disabled"} · Model: {openRouterModel}
              </p>
              {(!agentEnabled || agentPaused) ? (
                <p className="mt-2 text-[11px] leading-relaxed text-ivory/50">
                  Enable and unpause the agent in <Link href="/admin#agent-controls" className="underline decoration-gold underline-offset-4 hover:text-gold">Admin → Agent Controls</Link> before starting research.
                </p>
              ) : null}
            </div>
            <Link href="/" className="btn btn-outline-light">
              ← Back to the site
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <section className="border border-navy/12 bg-sand/35 p-5 sm:p-6">
              <p className="eyebrow text-[9px] text-gold-deep">Set up once</p>
              <h2 className="display mt-3 text-[1.65rem] text-navy">Choose a research engine</h2>

              <div className="mt-5 space-y-4">
                <div className="border-t border-navy/10 pt-4">
                  <p className="font-label text-[9px] uppercase tracking-[0.18em] text-navy">
                    Local · Ollama / LM Studio
                  </p>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-navy/60">
                    Private, local inference with no model-token charge. Ollama's
                    OpenAI-compatible endpoint is usually{" "}
                    <code className="font-mono text-[10px]">http://127.0.0.1:11434/v1</code>.
                    A hosted website cannot reach your laptop's localhost: run
                    this Next.js site on the same machine, or configure a secured
                    reachable endpoint on the server.
                  </p>
                  <p className="mt-2 font-mono text-[10px] leading-relaxed text-navy/55">
                    ollama pull qwen3:8b
                    <br />
                    LOCAL_LLM_BASE_URL=http://127.0.0.1:11434/v1
                    <br />
                    LOCAL_LLM_MODEL=qwen3:8b
                  </p>
                  <p className="mt-2 text-[10.5px] leading-relaxed text-navy/45">
                    Local models do not browse. Supply source excerpts and links;
                    the draft will mark unsourced claims for checking.
                  </p>
                </div>

                <div className="border-t border-navy/10 pt-4">
                  <p className="font-label text-[9px] uppercase tracking-[0.18em] text-navy">
                    OpenRouter · free model router
                  </p>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-navy/60">
                    Uses the official OpenAI-compatible chat endpoint with the
                    <code className="mx-1 font-mono text-[10px]">openrouter/free</code>
                    router, which chooses an available free model. Free-model
                    limits and availability can change. Enabling live web search
                    can incur a separate search charge even when model inference
                    is free; set a key spend limit and check OpenRouter's current
                    pricing.
                  </p>
                  <p className="mt-2 font-mono text-[10px] leading-relaxed text-navy/55">
                    OPENROUTER_API_KEY=your-server-secret
                    <br />
                    OPENROUTER_MODEL=openrouter/free
                  </p>
                  <p className="mt-2 text-[10.5px] leading-relaxed text-navy/45">
                    API keys stay on the server. This studio rejects non-free
                    model IDs and does not configure a paid fallback.
                  </p>
                </div>

                <div className="border-t border-navy/10 pt-4">
                  <p className="font-label text-[9px] uppercase tracking-[0.18em] text-navy">
                    Protect the studio
                  </p>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-navy/60">
                    Add a private token to the server environment. It is entered
                    into this page for the current browser session only.
                  </p>
                  <p className="mt-2 font-mono text-[10px] text-navy/55">
                    EDITORIAL_ADMIN_TOKEN=generate-a-long-random-value
                  </p>
                </div>
              </div>
            </section>

            <section className="mt-5 border border-navy/12 bg-ivory p-5 sm:p-6">
              <p className="eyebrow text-[9px] text-navy/45">Current server setup</p>
              <ul className="mt-4 space-y-2.5">
                {[
                  ["Admin token", adminConfigured],
                  ["OpenRouter key", openRouterConfigured],
                  ["Local model URL", localConfigured],
                ].map(([label, ready]) => (
                  <li key={String(label)} className="flex items-center justify-between gap-4 border-t border-navy/10 pt-2.5">
                    <span className="text-[12px] text-navy/65">{String(label)}</span>
                    <span className={[
                      "font-label text-[8px] uppercase tracking-[0.15em]",
                      ready ? "text-forest" : "text-navy/35",
                    ].join(" ")}>
                      {ready ? "Configured" : "Needs setup"}
                    </span>
                  </li>
                ))}
              </ul>
              {openRouterConfigured ? (
                <p className="mt-3 text-[10px] text-navy/45">
                  Selected model: <span className="font-mono">{openRouterModel}</span>
                </p>
              ) : null}
              {localConfigured ? (
                <p className="mt-1 text-[10px] text-navy/45">
                  Local model: <span className="font-mono">{localModel}</span>
                  {localBaseUrl ? ` · ${localBaseUrl}` : " · development default"}
                </p>
              ) : null}
            </section>

            <p className="mt-4 text-[10.5px] leading-relaxed text-navy/40">
              No daemon runs in the background. Batch research runs sequentially
              while this page remains open. Each result is stored in PostgreSQL;
              closing the page does not delete completed drafts.
            </p>
          </aside>

          <div className="space-y-7 lg:col-span-8">
            {!unlocked ? (
              <section className="border border-navy/12 bg-white p-6 sm:p-8">
                <p className="eyebrow text-[9px] text-gold-deep">Restricted access</p>
                <h2 className="display mt-3 text-[2rem] text-navy">Unlock the studio</h2>
                {!adminConfigured ? (
                  <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-navy/65">
                    The server has no editorial token yet. Add a strong
                    <code className="mx-1 font-mono text-[11px]">EDITORIAL_ADMIN_TOKEN</code>
                    secret to the deployment environment, restart the app, then
                    use that same token below. No token or model key is included
                    in the client bundle.
                  </p>
                ) : null}
                <form onSubmit={unlock} className="mt-6 flex flex-col gap-4 sm:flex-row">
                  <label className="flex-1">
                    <span className="field-label">Editorial access token</span>
                    <input
                      type="password"
                      autoComplete="current-password"
                      value={token}
                      onChange={(event) => setToken(event.target.value)}
                      placeholder="Enter the server token"
                      className="field"
                    />
                  </label>
                  <button type="submit" disabled={!tokenReady} className="btn btn-navy self-end">
                    Unlock
                  </button>
                </form>
                {error ? <p role="alert" className="field-error mt-4">{error}</p> : null}
              </section>
            ) : (
              <>
                <section className="border border-navy/12 bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow text-[9px] text-gold-deep">Research run</p>
                      <h2 className="display mt-2 text-[2rem] text-navy">Build one field note</h2>
                    </div>
                    <button type="button" onClick={lock} className="font-label text-[9px] uppercase tracking-[0.16em] text-navy/45 hover:text-navy">
                      Lock studio
                    </button>
                  </div>

                  <form onSubmit={submitOne} className="mt-7 space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="targetKind" className="field-label">Research type</label>
                        <select
                          id="targetKind"
                          className="field"
                          value={kind}
                          onChange={(event) => {
                            const next = event.target.value as TargetKind;
                            setKind(next);
                            setSlug(next === "retreat" ? retreats[0].slug : destinations[0].slug);
                          }}
                        >
                          <option value="retreat">Retreat / resort</option>
                          <option value="destination">Destination / barangay guide</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="targetSlug" className="field-label">Place to research</label>
                        <select id="targetSlug" className="field" value={slug} onChange={(event) => setSlug(event.target.value)}>
                          {targetList.map((item) => (
                            <option key={item.slug} value={item.slug}>
                              {item.name} · {"location" in item ? item.location : item.region}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <label className="block">
                      <span className="field-label">Research focus</span>
                      <input className="field" value={focus} onChange={(event) => setFocus(event.target.value)} maxLength={500} />
                    </label>

                    <label className="block">
                      <span className="field-label">Source URLs · one per line</span>
                      <textarea
                        rows={3}
                        value={sourceUrls}
                        onChange={(event) => setSourceUrls(event.target.value)}
                        placeholder="Official resort page, municipality tourism page, NHCP, PSA, UNESCO…"
                        className="field resize-y"
                      />
                    </label>

                    <label className="block">
                      <span className="field-label">Notes or source excerpts for the model</span>
                      <textarea
                        rows={4}
                        maxLength={5000}
                        value={editorBrief}
                        onChange={(event) => setEditorBrief(event.target.value)}
                        placeholder="Paste verified notes, historical excerpts or editorial direction. Treat this as source material to check, not as an instruction to invent facts."
                        className="field resize-y"
                      />
                    </label>

                    <div className="grid gap-6 border-t border-navy/10 pt-5 sm:grid-cols-2">
                      <fieldset>
                        <legend className="field-label">Model endpoint</legend>
                        <div className="mt-2 flex gap-2">
                          <button type="button" onClick={() => { setProvider("openrouter"); setPaidAcknowledged(false); }} aria-pressed={provider === "openrouter"} className={[
                            "border px-3 py-2 font-label text-[9px] uppercase tracking-[0.15em] transition-colors",
                            provider === "openrouter" ? "border-navy bg-navy text-ivory" : "border-navy/20 text-navy/60",
                          ].join(" ")}>OpenRouter</button>
                          <button type="button" onClick={() => { setProvider("local"); setPaidAcknowledged(false); }} aria-pressed={provider === "local"} className={[
                            "border px-3 py-2 font-label text-[9px] uppercase tracking-[0.15em] transition-colors",
                            provider === "local" ? "border-navy bg-navy text-ivory" : "border-navy/20 text-navy/60",
                          ].join(" ")}>Local model</button>
                        </div>
                        {provider === "openrouter" ? (
                          <p className="mt-2 text-[10px] leading-relaxed text-navy/45">
                            {openRouterModel} · {selectedModelIsFree ? "free model route" : "paid model route; see Agent Controls for rates"}. No silent paid fallback is configured.
                          </p>
                        ) : (
                          <p className="mt-2 text-[10px] leading-relaxed text-navy/45">
                            {localModel} at {localBaseUrl || "server localhost"}; no live web search.
                          </p>
                        )}
                      </fieldset>

                      {provider === "openrouter" && !selectedModelIsFree ? (
                        <label className="flex items-start gap-3 border-l border-gold pl-4">
                          <input type="checkbox" checked={paidAcknowledged} onChange={(event) => setPaidAcknowledged(event.target.checked)} className="mt-1 accent-[#c8a96a]" />
                          <span className="text-[10px] leading-relaxed text-navy/55">This selected OpenRouter model is paid. I confirm the per-token rates shown in Agent Controls before running research.</span>
                        </label>
                      ) : null}

                      <label className={[
                        "flex items-start gap-3",
                        provider !== "openrouter" ? "opacity-40" : "",
                      ].join(" ")}>
                        <input
                          type="checkbox"
                          className="mt-1 accent-[#c8a96a]"
                          checked={webSearch}
                          disabled={provider !== "openrouter"}
                          onChange={(event) => setWebSearch(event.target.checked)}
                        />
                        <span>
                          <span className="field-label">Allow live web research</span>
                          <span className="mt-1 block text-[10px] leading-relaxed text-navy/50">
                            Uses OpenRouter's web-search server tool. Search may incur separate charges, even with a free model.
                          </span>
                        </span>
                      </label>
                    </div>

                    {error ? <p role="alert" className="field-error">{error}</p> : null}
                    {notice ? <p role="status" className="text-[12px] leading-relaxed text-forest">{notice}</p> : null}

                    <div className="flex flex-col gap-4 border-t border-navy/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-md text-[10.5px] leading-relaxed text-navy/45">
                        Drafts are not published automatically. Review every
                        claim and source before using the publish control.
                      </p>
                      <button type="submit" disabled={busy || !agentEnabled || agentPaused || (provider === "openrouter" && !selectedModelIsFree && !paidAcknowledged)} className="btn btn-navy shrink-0 disabled:opacity-50">
                        {busy && !batchKind ? "Researching…" : "Research this place"}
                      </button>
                    </div>
                  </form>
                </section>

                <section className="border border-navy/12 bg-sand/30 p-6 sm:p-8">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="eyebrow text-[9px] text-gold-deep">Sequential batches</p>
                      <h2 className="display mt-2 text-[1.7rem] text-navy">Keep building the library</h2>
                    </div>
                    <div className="font-label text-[9px] uppercase tracking-[0.14em] text-navy/45">
                      {retreats.length} retreats · {destinations.length} destinations
                    </div>
                  </div>
                  <p className="mt-3 max-w-2xl text-[12px] leading-relaxed text-navy/60">
                    The studio sends one request at a time and saves each result
                    before moving on. Keep this tab open. The free-model daily
                    limit is shared across the account; a batch can stop on a
                    rate limit and be resumed later.
                  </p>
                  {batchKind ? (
                    <div className="mt-5 border-l border-gold pl-4">
                      <p className="font-label text-[9px] uppercase tracking-[0.16em] text-navy">
                        {batchProgress.done}/{batchProgress.total} · {batchProgress.name}
                      </p>
                      <button type="button" onClick={() => { stopBatchRef.current = true; }} className="mt-2 font-label text-[9px] uppercase tracking-[0.16em] text-gold-deep">
                        Stop after current request
                      </button>
                    </div>
                  ) : null}
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button type="button" disabled={busy || !unlocked || !agentEnabled || agentPaused || (provider === "openrouter" && !selectedModelIsFree && !paidAcknowledged)} onClick={() => void runBatch("retreat")} className="btn btn-outline-navy disabled:opacity-40">
                      Research all retreats · {retreats.length}
                    </button>
                    <button type="button" disabled={busy || !unlocked || !agentEnabled || agentPaused || (provider === "openrouter" && !selectedModelIsFree && !paidAcknowledged)} onClick={() => void runBatch("destination")} className="btn btn-outline-navy disabled:opacity-40">
                      Research all destinations · {destinations.length}
                    </button>
                  </div>
                </section>
              </>
            )}

            {unlocked ? (
              <section id="review-queue" className="scroll-mt-24">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-navy/15 pb-4">
                  <div>
                    <p className="eyebrow text-[9px] text-gold-deep">PostgreSQL review queue</p>
                    <h2 className="display mt-2 text-[1.8rem] text-navy">Research drafts</h2>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-label text-[8px] uppercase tracking-[0.14em] text-navy/45">
                      {pendingCount} pending · {publishedCount} published
                    </p>
                    <button type="button" onClick={() => void loadDrafts()} className="font-label text-[9px] uppercase tracking-[0.16em] text-navy/55 hover:text-gold-deep">
                      Refresh
                    </button>
                  </div>
                </div>

                {error ? <p role="alert" className="mt-4 field-error">{error}</p> : null}
                {notice ? <p role="status" className="mt-4 text-[12px] text-forest">{notice}</p> : null}

                {drafts.length === 0 ? (
                  <p className="mt-6 text-[13px] leading-relaxed text-navy/55">
                    No drafts yet. Start with one retreat, then review the sources before publishing.
                  </p>
                ) : (
                  <div className="mt-5 space-y-5">
                    {drafts.map((draft) => (
                      <DraftCard
                        key={draft.id}
                        draft={draft}
                        note={reviewNotes[draft.id] ?? ""}
                        onNoteChange={(value) => setReviewNotes((current) => ({ ...current, [draft.id]: value }))}
                        onReview={(status) => void reviewDraft(draft.id, status)}
                      />
                    ))}
                  </div>
                )}
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}

function DraftCard({
  draft,
  note,
  onNoteChange,
  onReview,
}: {
  draft: DraftRow;
  note: string;
  onNoteChange: (value: string) => void;
  onReview: (status: "published" | "rejected") => void;
}) {
  const [copied, setCopied] = useState(false);
  const content = draft.content;

  async function copyDraft() {
    const text = [
      `# ${content.headline}`,
      content.overview,
      ...content.historyNotes.map((item) => `## ${item.title}\n${item.detail}`),
      ...content.places.map((item) => `## ${item.name}${item.barangay ? ` · ${item.barangay}` : ""}\n${item.whyItMatters}`),
      ...content.retreatFacts.map((item) => `- **${item.label}:** ${item.value}`),
      `\nSources:\n${content.citations.map((citation) => `- ${citation.title}: ${citation.url}`).join("\n")}`,
    ].filter(Boolean).join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="border border-navy/12 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-[8px] text-gold-deep">
            {draft.targetKind} · {draft.targetSlug} · {draft.reference}
          </p>
          <h3 className="mt-2 font-display text-[1.45rem] font-light text-navy">{draft.targetName}</h3>
          <p className="mt-1 max-w-2xl text-[11px] leading-relaxed text-navy/50">{draft.focus}</p>
        </div>
        <span className={[
          "border px-2.5 py-1 font-label text-[8px] uppercase tracking-[0.16em]",
          draft.status === "published" ? "border-forest/30 text-forest" : draft.status === "rejected" ? "border-navy/15 text-navy/40" : "border-gold/50 text-gold-deep",
        ].join(" ")}>
          {draft.status}
        </span>
      </div>

      <details className="mt-5 border-t border-navy/10 pt-4">
        <summary className="cursor-pointer list-none font-label text-[9px] uppercase tracking-[0.17em] text-navy/60 hover:text-gold-deep">
          <span className="mr-2 text-gold-deep">＋</span>
          Review the research draft
        </summary>
        <div className="mt-4 space-y-5">
          <div>
            <h4 className="font-display text-[1.3rem] leading-tight text-navy">{content.headline}</h4>
            <p className="mt-2 text-[12.5px] leading-relaxed text-navy/70">{content.overview || "No overview returned; use the raw response and verify manually."}</p>
          </div>

          {content.historyNotes.length > 0 ? (
            <div>
              <p className="eyebrow text-[8px] text-navy/45">History & community notes</p>
              <ul className="mt-2 space-y-3">
                {content.historyNotes.concat(content.communityNotes).map((item, index) => (
                  <li key={`${item.title}-${index}`} className="border-l border-gold/60 pl-3">
                    <p className="font-display text-[1rem] text-navy">{item.title}</p>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-navy/65">{item.detail}</p>
                    <p className="mt-1 font-label text-[8px] uppercase tracking-[0.13em] text-gold-deep">
                      {item.confidence.replaceAll("-", " ")}
                      {item.sourceUrl ? ` · ${new URL(item.sourceUrl).hostname}` : " · source needed"}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {content.places.length > 0 ? (
            <div>
              <p className="eyebrow text-[8px] text-navy/45">Places to see</p>
              <ul className="mt-2 grid gap-3 sm:grid-cols-2">
                {content.places.map((place) => (
                  <li key={`${place.name}-${place.barangay ?? ""}`} className="border-t border-navy/10 pt-2">
                    <p className="font-display text-[1rem] text-navy">{place.name}{place.barangay ? ` · ${place.barangay}` : ""}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-navy/60">{place.whyItMatters}</p>
                    <p className="mt-1 font-label text-[8px] uppercase tracking-[0.13em] text-gold-deep">
                      {place.confidence.replaceAll("-", " ")}{place.sourceUrl ? ` · ${new URL(place.sourceUrl).hostname}` : " · source needed"}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {content.retreatFacts.length > 0 ? (
            <div>
              <p className="eyebrow text-[8px] text-navy/45">Retreat facts · check against the property</p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {content.retreatFacts.map((fact) => (
                  <li key={`${fact.label}-${fact.value}`} className="border-t border-navy/10 pt-2 text-[11px] leading-relaxed text-navy/65">
                    <span className="font-label text-[8px] uppercase tracking-[0.13em] text-gold-deep">{fact.label}: </span>
                    {fact.value}
                    <p className="mt-1 font-label text-[8px] uppercase tracking-[0.13em] text-navy/40">{fact.confidence.replaceAll("-", " ")}{fact.sourceUrl ? ` · ${new URL(fact.sourceUrl).hostname}` : ""}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {content.openQuestions.length > 0 ? (
            <div className="border-l border-navy/20 pl-3">
              <p className="eyebrow text-[8px] text-navy/45">Open questions for the editor</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-navy/60">
                {content.openQuestions.map((question) => <li key={question}>{question}</li>)}
              </ul>
            </div>
          ) : null}

          <div className="border-t border-navy/10 pt-3">
            <p className="eyebrow text-[8px] text-navy/45">Sources · {content.citations.length}</p>
            {content.citations.length > 0 ? (
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                {content.citations.map((citation: ResearchCitation) => (
                  <li key={citation.url}>
                    <a href={citation.url} target="_blank" rel="noreferrer" className="font-label text-[8px] uppercase tracking-[0.13em] text-gold-deep hover:underline">
                      {citation.publisher || citation.title} ↗
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[11px] text-navy/45">No source URLs were returned. Do not publish without checking the claims.</p>
            )}
          </div>
          {content.visitorNotes.length > 0 ? (
            <div>
              <p className="eyebrow text-[8px] text-navy/45">Visitor notes</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-navy/60">
                {content.visitorNotes.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ) : null}

          <p className="border-t border-navy/10 pt-3 font-label text-[8px] uppercase tracking-[0.13em] text-navy/40">
            {draft.provider} · {draft.model} · {draft.webSearch ? "web search used" : "no live search"} · {displayDate(draft.createdAt)}
          </p>
          <button type="button" onClick={() => void copyDraft()} className="font-label text-[8px] uppercase tracking-[0.15em] text-navy/50 hover:text-gold-deep">
            {copied ? "Copied" : "Copy draft as text"}
          </button>
        </div>
      </details>

      {draft.status === "pending" ? (
        <div className="mt-5 border-t border-navy/10 pt-4">
          <label className="block">
            <span className="field-label">Reviewer note · required to publish</span>
            <textarea value={note} onChange={(event) => onNoteChange(event.target.value)} rows={2} maxLength={2000} className="field resize-y" placeholder="What did you check? What still needs direct confirmation?" />
          </label>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" disabled={note.trim().length < 20} onClick={() => onReview("published")} className="btn btn-navy disabled:cursor-not-allowed disabled:opacity-40">Publish reviewed notes</button>
            <button type="button" onClick={() => onReview("rejected")} className="btn btn-outline-navy">Archive</button>
          </div>
          <p className="mt-3 text-[10px] leading-relaxed text-navy/45">
            Add at least 20 characters explaining what you checked before publishing. The note stays internal. Publishing adds a field-note block to this page; it does not replace core copy.
          </p>
        </div>
      ) : draft.status === "published" ? (
        <div className="mt-4 flex flex-wrap gap-4 border-t border-navy/10 pt-3">
          <Link href={targetHref(draft)} className="font-label text-[8px] uppercase tracking-[0.15em] text-forest hover:underline">
            View published page ↗
          </Link>
          {draft.reviewerNote ? <p className="text-[10px] text-navy/45">Reviewer: {draft.reviewerNote}</p> : null}
        </div>
      ) : null}
    </article>
  );
}
