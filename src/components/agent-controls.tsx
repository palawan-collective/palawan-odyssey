"use client";

import { useEffect, useState } from "react";

type Model = {
  id: string;
  name: string;
  contextLength: number | null;
  promptPricePerMillion: number | null;
  completionPricePerMillion: number | null;
  free: boolean;
};

type AgentRun = {
  id: number;
  runType: string;
  targetSlug?: string | null;
  targetName?: string | null;
  provider: string;
  model: string;
  status: string;
  promptTokens: number | null;
  completionTokens: number | null;
  estimatedCostUsd: number | null;
  durationMs: number | null;
  webSearch: boolean;
  error: string | null;
  createdAt: string;
};

type ControlConfig = {
  provider: "openrouter" | "local";
  model: string;
  enabled: boolean;
  paused: boolean;
  visitorEnabled: boolean;
  webResearchEnabled: boolean;
  scheduleEnabled: boolean;
  scheduleHours: number;
  localBaseUrl: string;
  localModel: string;
  openRouterKeySet: boolean;
  openRouterKeySource: string;
  localKeySet: boolean;
  localKeySource: string;
  connectionStatus: { status: string; message: string | null; testedAt: string | null } | null;
};

type ConfigResponse = {
  ok: boolean;
  error?: string;
  config?: ControlConfig;
  models?: Model[];
  usage?: { requests: number; errors: number; estimatedCostUsd: number; promptTokens: number; completionTokens: number };
  runs?: AgentRun[];
  openRouterKeyStatus?: Record<string, unknown> | null;
};

export function AgentControls({ token }: { token: string }) {
  const [config, setConfig] = useState<ControlConfig | null>(null);
  const [models, setModels] = useState<Model[]>([]);
  const [runs, setRuns] = useState<AgentRun[]>([]);
  const [usage, setUsage] = useState<ConfigResponse["usage"]>();
  const [openRouterKeyStatus, setOpenRouterKeyStatus] = useState<Record<string, unknown> | null>(null);
  const [openRouterKey, setOpenRouterKey] = useState("");
  const [localApiKey, setLocalApiKey] = useState("");
  const [testMessage, setTestMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [paidAcknowledged, setPaidAcknowledged] = useState(false);

  async function load() {
    if (!token) return;
    try {
      const response = await fetch("/api/admin/agent", {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      const data = await response.json() as ConfigResponse;
      if (!response.ok || !data.ok || !data.config) throw new Error(data.error ?? "Could not load agent settings.");
      setConfig(data.config);
      setModels(data.models ?? []);
      setRuns(data.runs ?? []);
      setUsage(data.usage);
      setOpenRouterKeyStatus(data.openRouterKeyStatus ?? null);
      setError("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load agent settings.");
    }
  }

  useEffect(() => { void load(); /* token changes only on login */ }, [token]);

  function update<K extends keyof ControlConfig>(key: K, value: ControlConfig[K]) {
    setConfig((current) => current ? { ...current, [key]: value } : current);
  }

  async function refreshModels() {
    setRefreshing(true);
    setError("");
    try {
      await load();
      setTestMessage("Model catalog refreshed from OpenRouter.");
    } finally {
      setRefreshing(false);
    }
  }

  async function save() {
    if (!config) return;
    const keyEntered = Boolean(openRouterKey);
    const provider = config.provider;
    setBusy(true);
    setError("");
    setTestMessage("");
    try {
      const response = await fetch("/api/admin/agent", {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          ...config,
          openRouterApiKey: openRouterKey,
          localApiKey,
          paidAcknowledged,
        }),
      });
      const data = await response.json() as { ok?: boolean; error?: string; message?: string };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Could not save agent settings.");
      setOpenRouterKey("");
      setLocalApiKey("");
      setTestMessage(data.message ?? "Agent settings saved securely.");
      if (keyEntered && provider === "openrouter") {
        await testConnection();
      } else {
        await load();
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not save agent settings.");
    } finally {
      setBusy(false);
    }
  }

  async function testConnection() {
    setBusy(true);
    setError("");
    setTestMessage("");
    try {
      const response = await fetch("/api/admin/agent", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ action: "test" }),
      });
      const data = await response.json() as { ok?: boolean; status?: string; message?: string; error?: string };
      setTestMessage(data.message ?? data.error ?? "Test completed.");
      if (!response.ok || !data.ok) setError(data.error ?? data.message ?? "Connection test failed.");
      await load();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not test connection.");
    } finally {
      setBusy(false);
    }
  }

  if (!config) {
    return (
      <section id="agent-controls" className="border border-navy/10 bg-white p-5 sm:p-7">
        <p className="eyebrow text-gold-deep">Dedicated site agent</p>
        {error ? <p role="alert" className="field-error mt-3">{error}</p> : <p className="mt-3 text-[12px] text-navy/55">Loading agent configuration…</p>}
      </section>
    );
  }

  const selectedModel = models.find((model) => model.id === config.model);
  const selectedFree = config.provider === "openrouter" && (config.model === "openrouter/free" || Boolean(selectedModel?.free));
  const connectionState = config.connectionStatus?.status;
  const lightClass =
    connectionState === "connected"
      ? "bg-forest shadow-[0_0_6px_rgba(49,72,60,0.55)]"
      : connectionState === "error"
        ? "bg-[#9b3b2f]"
        : "bg-navy/25";
  const lightLabel =
    connectionState === "connected" ? "Model online" : connectionState === "error" ? "Model test failed" : "Not tested";

  return (
    <section id="agent-controls" className="border border-navy/10 bg-white p-5 sm:p-7 lg:p-8">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="eyebrow text-gold-deep">Dedicated Palawan Collective agent</p>
          <h2 className="display mt-2 text-[1.8rem] text-navy">Agent back office</h2>
          <p className="mt-2 max-w-2xl text-[12px] leading-relaxed text-navy/55">
            One site-specific research editor and concierge. The model, status,
            visitor access, schedule and request history are visible here.
          </p>
        </div>
        <div className="flex gap-3">
          <span className={[
            "border px-3 py-2 font-label text-[8px] uppercase tracking-[0.15em]",
            config.enabled && !config.paused ? "border-forest/40 text-forest" : "border-navy/15 text-navy/40",
          ].join(" ")}>
            {config.enabled && !config.paused ? "Agent active" : config.paused ? "Paused" : "Disabled"}
          </span>
          <a href="/studio" className="font-label text-[8px] uppercase tracking-[0.15em] text-gold-deep hover:underline">Research workspace ↗</a>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {[
          ["Requests", usage?.requests ?? 0],
          ["Errors", usage?.errors ?? 0],
          ["Estimated cost", `$${(usage?.estimatedCostUsd ?? 0).toFixed(4)}`],
          ["Prompt tokens", (usage?.promptTokens ?? 0).toLocaleString()],
          ["Completion tokens", (usage?.completionTokens ?? 0).toLocaleString()],
        ].map(([label, value]) => (
          <div key={String(label)} className="border-t border-navy/15 pt-3">
            <p className="font-label text-[8px] uppercase tracking-[0.14em] text-navy/40">{label}</p>
            <p className="mt-1 font-display text-[1.35rem] font-light text-navy">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-7 grid gap-8 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="eyebrow text-[8px] text-navy/45">Model and provider</p>
            <span className="inline-flex items-center gap-1.5" title={config.connectionStatus?.message ?? "Run a connection test to check the model."}>
              <span className={`h-2 w-2 rounded-full ${lightClass}`} aria-hidden />
              <span className="font-label text-[8px] uppercase tracking-[0.14em] text-navy/45">{lightLabel}</span>
            </span>
          </div>
          <div className="mt-3 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="agent-provider" className="field-label">Provider</label>
              <select id="agent-provider" value={config.provider} onChange={(event) => update("provider", event.target.value as ControlConfig["provider"])} className="field">
                <option value="openrouter">OpenRouter</option>
                <option value="local">Local OpenAI-compatible model</option>
              </select>
            </div>
            {config.provider === "openrouter" ? (
              <div>
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="agent-model" className="field-label">Free model</label>
                  <button
                    type="button"
                    onClick={() => void refreshModels()}
                    disabled={refreshing || busy}
                    className="font-label text-[8px] uppercase tracking-[0.14em] text-gold-deep hover:underline disabled:opacity-40"
                  >
                    {refreshing ? "Refreshing…" : "Refresh models"}
                  </button>
                </div>
                <select id="agent-model" value={config.model} onChange={(event) => { update("model", event.target.value); setPaidAcknowledged(false); }} className="field">
                  <option value="openrouter/free">OpenRouter Free Models Router · Free</option>
                  <optgroup label="Free model variants">
                    {models.filter((model) => model.id !== "openrouter/free" && model.free).map((model) => <option key={model.id} value={model.id}>{model.name} · Free</option>)}
                  </optgroup>
                  <optgroup label="Paid models">
                    {models.filter((model) => !model.free).map((model) => <option key={model.id} value={model.id}>{model.name} · ${model.promptPricePerMillion?.toFixed(3) ?? "?"}/M input</option>)}
                  </optgroup>
                </select>
              </div>
            ) : (
              <div>
                <label htmlFor="agent-local-model" className="field-label">Local model name</label>
                <input id="agent-local-model" value={config.localModel} onChange={(event) => update("localModel", event.target.value)} className="field" placeholder="qwen3:8b" />
              </div>
            )}
          </div>

          {config.provider === "openrouter" ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="field-label">OpenRouter API key · never returned to browser</span>
                <input type="password" autoComplete="new-password" value={openRouterKey} onChange={(event) => setOpenRouterKey(event.target.value)} className="field" placeholder={config.openRouterKeySet ? `Key stored (${config.openRouterKeySource}); enter to replace` : "sk-or-v1-…"} />
              </label>
              <div className="border-l border-gold/60 pl-4 text-[10.5px] leading-relaxed text-navy/50">
                {selectedFree ? (
                  <>Selected route is free at the model-token level. Provider limits and availability vary. Web search and other tools may cost extra.</>
                ) : (
                  <>Paid route selected. Estimate: input ${selectedModel?.promptPricePerMillion?.toFixed(4) ?? "unknown"}/M tokens; output ${selectedModel?.completionPricePerMillion?.toFixed(4) ?? "unknown"}/M tokens. Set an OpenRouter key spending limit before enabling.</>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="field-label">Local model endpoint · reachable from the Next.js server</span>
                <input value={config.localBaseUrl} onChange={(event) => update("localBaseUrl", event.target.value)} className="field" placeholder="http://127.0.0.1:11434/v1" />
              </label>
              <label className="block sm:col-span-2">
                <span className="field-label">Optional local API key</span>
                <input type="password" autoComplete="new-password" value={localApiKey} onChange={(event) => setLocalApiKey(event.target.value)} className="field" placeholder={config.localKeySet ? `Key stored (${config.localKeySource}); enter to replace` : "Usually not required for Ollama"} />
              </label>
              <p className="sm:col-span-2 text-[10px] leading-relaxed text-navy/45">
                For a computer on another network, localhost will not reach it.
                Use a private authenticated tunnel or the provided outbound
                bridge when enabled; do not expose Ollama directly to the public
                internet.
              </p>
            </div>
          )}

          {config.provider === "openrouter" && !selectedFree ? (
            <label className="mt-4 flex items-start gap-3 border-l border-gold pl-4">
              <input type="checkbox" checked={paidAcknowledged} onChange={(event) => setPaidAcknowledged(event.target.checked)} className="mt-1 accent-[#c8a96a]" />
              <span className="text-[10.5px] leading-relaxed text-navy/60">I understand this model is paid; requests may incur charges at the displayed rates.</span>
            </label>
          ) : null}

          <div className="mt-6 grid gap-4 border-t border-navy/10 pt-5 sm:grid-cols-2">
            <Toggle label="Enable dedicated agent" checked={config.enabled} onChange={(value) => update("enabled", value)} />
            <Toggle label="Pause all agent activity" checked={config.paused} onChange={(value) => update("paused", value)} />
            <Toggle label="Enable public concierge" checked={config.visitorEnabled} onChange={(value) => update("visitorEnabled", value)} />
            <Toggle label="Enable scheduled research" checked={config.scheduleEnabled} onChange={(value) => update("scheduleEnabled", value)} />
          </div>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-navy/10 pt-5">
            <label>
              <span className="field-label">Research interval · scheduled trigger required</span>
              <select value={config.scheduleHours} onChange={(event) => update("scheduleHours", Number(event.target.value))} className="field min-w-[190px]">
                <option value={24}>Every 24 hours</option>
                <option value={168}>Weekly</option>
                <option value={336}>Every two weeks</option>
                <option value={720}>Monthly (30 days)</option>
              </select>
            </label>
            <div className="flex gap-3">
              <button type="button" disabled={busy} onClick={() => void testConnection()} className="btn btn-outline-navy disabled:opacity-40">{busy ? "Testing…" : "Test connection"}</button>
              <button type="button" disabled={busy || (config.provider === "openrouter" && !selectedFree && !paidAcknowledged)} onClick={() => void save()} className="btn btn-navy disabled:opacity-40">{busy ? "Saving…" : "Save agent settings"}</button>
            </div>
          </div>

          {testMessage ? <p role="status" className="mt-4 text-[11px] text-forest">{testMessage}</p> : null}
          {error ? <p role="alert" className="mt-4 field-error">{error}</p> : null}
          {config.connectionStatus ? (
            <div className="mt-4 border-t border-navy/10 pt-3 text-[10px] leading-relaxed text-navy/45">
              Last connection: <span className={config.connectionStatus.status === "connected" ? "text-forest" : "text-navy/50"}>{config.connectionStatus.status}</span>
              {config.connectionStatus.message ? ` · ${config.connectionStatus.message}` : ""}
              {config.connectionStatus.testedAt ? ` · ${new Date(config.connectionStatus.testedAt).toLocaleString()}` : ""}
            </div>
          ) : null}
        </div>

        <aside className="xl:col-span-5">
          <div className="border border-navy/10 bg-ivory p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow text-[8px] text-navy/45">Transparent activity</p>
                <h3 className="font-display text-[1.35rem] font-light text-navy">Recent agent runs</h3>
              </div>
              <button type="button" onClick={() => void load()} className="font-label text-[8px] uppercase tracking-[0.14em] text-navy/40 hover:text-gold-deep">Refresh</button>
            </div>
            <div className="mt-4 max-h-[420px] overflow-y-auto">
              {runs.length === 0 ? <p className="border-t border-navy/10 pt-3 text-[11px] text-navy/45">No agent runs recorded yet.</p> : (
                <ul>
                  {runs.slice(0, 30).map((run) => (
                    <li key={run.id} className="border-t border-navy/10 py-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-label text-[8px] uppercase tracking-[0.14em] text-navy/60">{run.runType} · {run.provider}</span>
                        <span className={run.status === "success" ? "font-label text-[8px] uppercase text-forest" : "font-label text-[8px] uppercase text-[#9b3b2f]"}>{run.status}</span>
                      </div>
                      <p className="mt-1 truncate font-mono text-[9px] text-navy/45">{run.model}{run.targetSlug ? ` · ${run.targetSlug}` : ""}</p>
                      <p className="mt-1 text-[9px] text-navy/35">{new Date(run.createdAt).toLocaleString()} · {(run.promptTokens ?? 0) + (run.completionTokens ?? 0)} tokens · ~${(run.estimatedCostUsd ?? 0).toFixed(5)}</p>
                      {run.error ? <p className="mt-1 text-[10px] text-[#9b3b2f]">{run.error}</p> : null}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex items-center justify-between gap-4 border-t border-navy/10 pt-3">
      <span className="font-label text-[8px] uppercase tracking-[0.14em] text-navy/60">{label}</span>
      <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={[
        "relative h-5 w-9 border transition-colors",
        checked ? "border-forest bg-forest" : "border-navy/25 bg-sand/40",
      ].join(" ")}>
        <span className={["absolute top-[2px] h-3.5 w-3.5 bg-white transition-transform", checked ? "translate-x-[17px]" : "translate-x-[2px]"].join(" ")} />
      </button>
    </label>
  );
}
