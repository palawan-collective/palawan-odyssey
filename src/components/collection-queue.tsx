"use client";

import { useEffect, useRef, useState } from "react";

type QueueRow = {
  id: number;
  targetKind: string;
  targetSlug: string;
  targetName: string;
  priority: number;
  status: string;
  attempts: number;
  lastError: string | null;
};

type Coverage = { total: number; researched: number; published: number };

type Stats = {
  destinations: Coverage;
  retreats: Coverage;
  queue: { queued: number; running: number; done: number; error: number };
};

const focusFor = (kind: string) =>
  kind === "destination"
    ? "Research this destination's local history, communities, named heritage and natural sights, and practical visitor information. Treat existing site copy as leads, not proof. Cite every factual claim and flag anything that needs checking."
    : "Research this property's official details: location, accommodation, facilities, dining, access, contact and sustainability claims. Do not invent prices, room counts or availability. Cite every factual claim and flag anything that needs checking.";

/**
 * Persistent collection-wide research runner. The queue lives in PostgreSQL,
 * so stopping or closing the tab loses nothing: work resumes from the first
 * queued target and finished targets are never researched twice.
 */
export function CollectionQueue({ token }: { token: string }) {
  const [rows, setRows] = useState<QueueRow[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [busy, setBusy] = useState(false);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const stopRef = useRef(false);

  const authHeaders = (): Record<string, string> => (token ? { Authorization: `Bearer ${token}` } : {});

  async function fetchQueue(): Promise<QueueRow[]> {
    const response = await fetch("/api/studio/queue", { headers: authHeaders(), cache: "no-store" });
    const data = (await response.json()) as { ok?: boolean; error?: string; rows?: QueueRow[]; stats?: Stats };
    if (!response.ok || !data.ok) throw new Error(data.error ?? "Could not load the queue.");
    setRows(data.rows ?? []);
    setStats(data.stats ?? null);
    return data.rows ?? [];
  }

  async function load() {
    try {
      await fetchQueue();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load the queue.");
    }
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function build() {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/studio/queue", { method: "POST", headers: authHeaders() });
      const data = (await response.json()) as { ok?: boolean; error?: string; added?: number; skipped?: number };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Could not build the queue.");
      setMessage(`Queue built: ${data.added ?? 0} targets added, ${data.skipped ?? 0} already have a pending or published draft.`);
      await load();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not build the queue.");
    } finally {
      setBusy(false);
    }
  }

  async function clearQueue() {
    if (!window.confirm("Clear the research queue? Finished drafts stay in the review queue.")) return;
    setBusy(true);
    try {
      const response = await fetch("/api/studio/queue", { method: "DELETE", headers: authHeaders() });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Could not clear the queue.");
      await load();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not clear the queue.");
    } finally {
      setBusy(false);
    }
  }

  async function mark(id: number, status: string, draftId: number | null = null, lastError: string | null = null) {
    await fetch("/api/studio/queue", {
      method: "PATCH",
      headers: { ...authHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, draftId, lastError }),
    });
  }

  async function runQueue() {
    if (running) return;
    setRunning(true);
    setError("");
    setMessage("");
    stopRef.current = false;
    try {
      const queue = (await fetchQueue()).filter((row) => row.status === "queued" || row.status === "running");
      for (const row of queue) {
        if (stopRef.current) break;
        await mark(row.id, "running");
        try {
          const response = await fetch("/api/studio/research", {
            method: "POST",
            headers: { ...authHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify({
              targetKind: row.targetKind,
              targetSlug: row.targetSlug,
              focus: focusFor(row.targetKind),
            }),
          });
          const data = (await response.json()) as { ok?: boolean; error?: string; draft?: { id?: number } };
          if (!response.ok || !data.ok) throw new Error(data.error ?? "Research failed.");
          await mark(row.id, "done", data.draft?.id ?? null, null);
          setMessage(`Researched ${row.targetName}.`);
        } catch (reason) {
          const text = reason instanceof Error ? reason.message : "Research failed.";
          await mark(row.id, "error", null, text);
          setError(`${row.targetName}: ${text}`);
        }
        await load();
      }
    } finally {
      setRunning(false);
      await load();
    }
  }

  const queue = stats?.queue;
  const total = queue ? queue.queued + queue.running + queue.done + queue.error : 0;
  const complete = queue && total > 0 ? Math.round((queue.done / total) * 100) : 0;

  return (
    <section id="collection-queue" className="border border-navy/10 bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow text-gold-deep">Collection-wide research</p>
          <h2 className="display mt-2 text-[1.8rem] text-navy">Research queue</h2>
          <p className="mt-2 max-w-2xl text-[12px] leading-relaxed text-navy/55">
            Builds one queue across all nine destinations and ten retreats, skips targets that
            already have a pending or published draft, and resumes after an interruption.
            Drafts are saved for human review; nothing is published automatically.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" disabled={busy || running} onClick={() => void build()} className="btn btn-outline-navy disabled:opacity-40">
            Build queue
          </button>
          <button type="button" disabled={busy || running || !queue?.queued} onClick={() => void runQueue()} className="btn btn-navy disabled:opacity-40">
            {running ? "Researching…" : "Run queue"}
          </button>
          <button type="button" disabled={!running} onClick={() => { stopRef.current = true; }} className="btn btn-outline-navy disabled:opacity-40">
            Stop
          </button>
          <button type="button" disabled={busy || running} onClick={() => void clearQueue()} className="font-label text-[8px] uppercase tracking-[0.16em] text-navy/45 hover:text-navy disabled:opacity-40">
            Clear
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Destinations researched", stats ? `${stats.destinations.researched}/${stats.destinations.total}` : "—"],
          ["Retreats researched", stats ? `${stats.retreats.researched}/${stats.retreats.total}` : "—"],
          ["Published profiles", stats ? `${stats.destinations.published + stats.retreats.published}/19` : "—"],
          ["Queue errors", queue ? String(queue.error) : "—"],
        ].map(([label, value]) => (
          <div key={label} className="border-t border-navy/15 pt-3">
            <p className="font-label text-[8px] uppercase tracking-[0.14em] text-navy/40">{label}</p>
            <p className="mt-1 font-display text-[1.35rem] font-light text-navy">{value}</p>
          </div>
        ))}
      </div>

      {total > 0 ? (
        <div className="mt-5">
          <div className="flex items-center justify-between font-label text-[8px] uppercase tracking-[0.14em] text-navy/40">
            <span>{queue?.done ?? 0} of {total} complete · {queue?.queued ?? 0} queued · {queue?.running ?? 0} running</span>
            <span>{complete}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full bg-sand/60">
            <div className="h-full bg-forest transition-all duration-500" style={{ width: `${complete}%` }} />
          </div>
        </div>
      ) : null}

      {rows.length > 0 ? (
        <ul className="mt-5 max-h-[360px] overflow-y-auto">
          {rows.map((row) => (
            <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 border-t border-navy/10 py-2.5">
              <span className="flex items-center gap-3">
                <span
                  className={[
                    "h-2 w-2 rounded-full",
                    row.status === "done" ? "bg-forest" : row.status === "running" ? "bg-gold" : row.status === "error" ? "bg-[#9b3b2f]" : "bg-navy/25",
                  ].join(" ")}
                  aria-hidden
                />
                <span className="text-[12px] text-navy/75">{row.targetName}</span>
                <span className="font-label text-[7.5px] uppercase tracking-[0.12em] text-navy/35">{row.targetKind}</span>
              </span>
              <span className="font-label text-[8px] uppercase tracking-[0.12em] text-navy/45">
                {row.status}{row.attempts > 1 ? ` · ${row.attempts} attempts` : ""}
              </span>
              {row.lastError ? <p className="w-full pl-5 text-[10px] text-[#9b3b2f]">{row.lastError}</p> : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 border-t border-navy/10 pt-3 text-[11px] text-navy/45">
          No queue yet. Build it to cover all 19 targets.
        </p>
      )}

      {message ? <p role="status" className="mt-4 text-[11px] text-forest">{message}</p> : null}
      {error ? <p role="alert" className="mt-4 field-error">{error}</p> : null}
      <p className="mt-4 border-t border-navy/10 pt-3 text-[10px] leading-relaxed text-navy/40">
        Requires an enabled agent with a working OpenRouter key or a reachable local model
        (configure them in the AI agent panel above).
      </p>
    </section>
  );
}
