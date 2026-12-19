import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { agentConfig, agentRuns } from "@/db/schema";
import { adminTokenConfigured, hasAccessIdentity, isAdminRequest } from "@/lib/admin-auth";
import { encryptSecret, getAgentConfig } from "@/lib/agent-config";

export const runtime = "nodejs";

function adminError(request: Request) {
  if (isAdminRequest(request)) return null;
  if (!adminTokenConfigured() && !hasAccessIdentity(request)) {
    return NextResponse.json({ ok: false, error: "EDITORIAL_ADMIN_TOKEN is not configured." }, { status: 503 });
  }
  return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
}

function isFreeModel(model: string) {
  return model === "openrouter/free" || model.endsWith(":free");
}

async function fetchOpenRouterModels(apiKey: string) {
  try {
    const url = new URL("https://openrouter.ai/api/v1/models");
    url.searchParams.set("endpoints", "/api/v1/chat/completions");
    const response = await fetch(url, {
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : {},
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    if (!response.ok) return [];
    const data = await response.json() as { data?: Array<Record<string, unknown>> };
    return (data.data ?? []).map((model) => {
      const pricing = model.pricing && typeof model.pricing === "object" ? model.pricing as Record<string, unknown> : {};
      const prompt = typeof pricing.prompt === "string" ? Number(pricing.prompt) : Number(pricing.prompt ?? NaN);
      const completion = typeof pricing.completion === "string" ? Number(pricing.completion) : Number(pricing.completion ?? NaN);
      const id = typeof model.id === "string" ? model.id : "";
      return {
        id,
        name: typeof model.name === "string" ? model.name : id,
        contextLength: typeof model.context_length === "number" ? model.context_length : null,
        promptPricePerMillion: Number.isFinite(prompt) ? prompt * 1_000_000 : null,
        completionPricePerMillion: Number.isFinite(completion) ? completion * 1_000_000 : null,
        free: id.endsWith(":free") || (prompt === 0 && completion === 0),
      };
    }).filter((model) => model.id).sort((a, b) => Number(b.free) - Number(a.free) || a.name.localeCompare(b.name)).slice(0, 150);
  } catch {
    return [];
  }
}

export async function GET(request: Request) {
  const denied = adminError(request);
  if (denied) return denied;

  try {
    const [settings, runs] = await Promise.all([
      getAgentConfig(),
      db.select().from(agentRuns).orderBy(desc(agentRuns.createdAt)).limit(100),
    ]);

    let openRouterKeyStatus: Record<string, unknown> | null = null;
    if (settings.openRouterApiKey) {
      try {
        const response = await fetch("https://openrouter.ai/api/v1/key", {
          headers: { Authorization: `Bearer ${settings.openRouterApiKey}` },
          signal: AbortSignal.timeout(12_000),
          cache: "no-store",
        });
        const data = await response.json() as { data?: Record<string, unknown> };
        if (response.ok) openRouterKeyStatus = data.data ?? null;
      } catch {
        openRouterKeyStatus = null;
      }
    }

    const models = await fetchOpenRouterModels(settings.openRouterApiKey);
    const aggregate = runs.reduce((sum, run) => ({
      requests: sum.requests + 1,
      errors: sum.errors + (run.status === "error" ? 1 : 0),
      estimatedCostUsd: sum.estimatedCostUsd + (run.estimatedCostUsd ?? 0),
      promptTokens: sum.promptTokens + (run.promptTokens ?? 0),
      completionTokens: sum.completionTokens + (run.completionTokens ?? 0),
    }), { requests: 0, errors: 0, estimatedCostUsd: 0, promptTokens: 0, completionTokens: 0 });

    return NextResponse.json({
      ok: true,
      config: {
        provider: settings.provider,
        model: settings.model,
        enabled: settings.enabled,
        paused: settings.paused,
        visitorEnabled: settings.visitorEnabled,
        webResearchEnabled: settings.webResearchEnabled,
        scheduleEnabled: settings.scheduleEnabled,
        scheduleHours: settings.scheduleHours,
        localBaseUrl: settings.localBaseUrl,
        localModel: settings.localModel,
        openRouterKeySet: Boolean(settings.openRouterApiKey),
        openRouterKeySource: settings.openRouterKeySource,
        localKeySet: Boolean(settings.localApiKey),
        localKeySource: settings.localKeySource,
        connectionStatus: (await db.select({ status: agentConfig.connectionStatus, message: agentConfig.connectionMessage, testedAt: agentConfig.lastTestedAt, lastScheduledAt: agentConfig.lastScheduledAt }).from(agentConfig).where(eq(agentConfig.id, 1)).limit(1))[0] ?? null,
      },
      openRouterKeyStatus,
      models: [{ id: "openrouter/free", name: "OpenRouter Free Models Router", contextLength: null, promptPricePerMillion: 0, completionPricePerMillion: 0, free: true }, ...models],
      usage: aggregate,
      runs,
    });
  } catch (error) {
    console.error("Could not load AI agent configuration", error);
    return NextResponse.json({ ok: false, error: "Agent configuration could not be loaded." }, { status: 503 });
  }
}

export async function PUT(request: Request) {
  const denied = adminError(request);
  if (denied) return denied;

  let body: Record<string, unknown>;
  try {
    body = await request.json() as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON request." }, { status: 400 });
  }

  const provider = body.provider === "local" ? "local" : body.provider === "openrouter" ? "openrouter" : null;
  if (!provider) return NextResponse.json({ ok: false, error: "Choose OpenRouter or local inference." }, { status: 400 });
  const model = typeof body.model === "string" ? body.model.trim().slice(0, 180) : "";
  if (!model) return NextResponse.json({ ok: false, error: "Choose a model." }, { status: 400 });
  if (provider === "openrouter" && !/^[a-zA-Z0-9._/-]+(?::free)?$/.test(model)) {
    return NextResponse.json({ ok: false, error: "Model ID contains unsupported characters." }, { status: 400 });
  }
  const paidAcknowledged = body.paidAcknowledged === true;
  if (provider === "openrouter" && !isFreeModel(model) && !paidAcknowledged) {
    return NextResponse.json({ ok: false, error: "Confirm paid usage before selecting a paid model." }, { status: 400 });
  }

  const localBaseUrl = typeof body.localBaseUrl === "string" ? body.localBaseUrl.trim().slice(0, 500) : "";
  if (provider === "local" && localBaseUrl) {
    try {
      const url = new URL(localBaseUrl);
      if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error();
    } catch {
      return NextResponse.json({ ok: false, error: "Local model URL must be a valid http:// or https:// URL." }, { status: 400 });
    }
  }

  const openRouterKey = typeof body.openRouterApiKey === "string" ? body.openRouterApiKey.trim() : "";
  const localApiKey = typeof body.localApiKey === "string" ? body.localApiKey.trim() : "";
  let openRouterKeyEncrypted: string | undefined;
  let localApiKeyEncrypted: string | undefined;
  try {
    if (openRouterKey) {
      if (!openRouterKey.startsWith("sk-or-")) throw new Error("OpenRouter keys must start with sk-or-.");
      openRouterKeyEncrypted = encryptSecret(openRouterKey);
    }
    if (localApiKey) localApiKeyEncrypted = encryptSecret(localApiKey);
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Encryption key configuration failed." }, { status: 400 });
  }

  const scheduleHours = Math.min(720, Math.max(24, Number(body.scheduleHours) || 168));
  try {
    await db.insert(agentConfig).values({
      id: 1,
      provider,
      model,
      enabled: body.enabled === true,
      paused: body.paused !== false,
      visitorEnabled: body.visitorEnabled === true,
      webResearchEnabled: body.webResearchEnabled === true,
      scheduleEnabled: body.scheduleEnabled === true,
      scheduleHours,
      localBaseUrl: localBaseUrl || null,
      localModel: typeof body.localModel === "string" ? body.localModel.trim().slice(0, 180) : "qwen3:8b",
      ...(openRouterKeyEncrypted ? { openRouterKeyEncrypted } : {}),
      ...(localApiKeyEncrypted ? { localApiKeyEncrypted } : {}),
      updatedAt: new Date(),
    }).onConflictDoUpdate({
      target: agentConfig.id,
      set: {
        provider,
        model,
        enabled: body.enabled === true,
        paused: body.paused !== false,
        visitorEnabled: body.visitorEnabled === true,
        webResearchEnabled: body.webResearchEnabled === true,
        scheduleEnabled: body.scheduleEnabled === true,
        scheduleHours,
        localBaseUrl: localBaseUrl || null,
        localModel: typeof body.localModel === "string" ? body.localModel.trim().slice(0, 180) : "qwen3:8b",
        ...(openRouterKeyEncrypted ? { openRouterKeyEncrypted } : {}),
        ...(localApiKeyEncrypted ? { localApiKeyEncrypted } : {}),
        updatedAt: new Date(),
      },
    });
    return NextResponse.json({ ok: true, message: "Agent settings saved securely." });
  } catch (error) {
    console.error("Could not save AI agent settings", error);
    return NextResponse.json({ ok: false, error: "Agent settings could not be saved." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const denied = adminError(request);
  if (denied) return denied;

  const started = Date.now();
  const settings = await getAgentConfig();
  const provider = settings.provider;
  const model = settings.model;
  let status = "success";
  let errorText: string | null = null;
  let promptTokens: number | null = null;
  let completionTokens: number | null = null;
  let estimatedCostUsd: number | null = null;
  let remoteName = "";

  try {
    if (provider === "openrouter") {
      if (!settings.openRouterApiKey) throw new Error("Add an OpenRouter API key in Agent Controls first.");
      const response = await fetch("https://openrouter.ai/api/v1/key", {
        headers: { Authorization: `Bearer ${settings.openRouterApiKey}` },
        signal: AbortSignal.timeout(15_000),
        cache: "no-store",
      });
      const data = await response.json() as { data?: { label?: string } };
      if (!response.ok) throw new Error(`OpenRouter key test failed (${response.status}).`);
      remoteName = data.data?.label ?? "OpenRouter API key";
      const modelResponse = await fetch("https://openrouter.ai/api/v1/models?endpoints=%2Fapi%2Fv1%2Fchat%2Fcompletions", {
        headers: { Authorization: `Bearer ${settings.openRouterApiKey}` },
        signal: AbortSignal.timeout(15_000),
        cache: "no-store",
      });
      if (!modelResponse.ok) throw new Error(`OpenRouter model catalog check failed (${modelResponse.status}).`);
      // A real one-token completion proves the selected model answers, not just
      // that the key is valid.
      const chatResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${settings.openRouterApiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL ?? "https://palawancollective.com",
          "X-OpenRouter-Title": "Palawan Collective Admin",
        },
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: "Reply with OK." }],
          max_tokens: 1,
        }),
        signal: AbortSignal.timeout(30_000),
        cache: "no-store",
      });
      if (!chatResponse.ok) {
        const detail = (await chatResponse.text()).slice(0, 300);
        throw new Error(`Model ${model} did not respond (${chatResponse.status}): ${detail}`);
      }
      remoteName = `${remoteName} · ${model} responded`;
    } else {
      if (!settings.localBaseUrl) throw new Error("Set a local model URL in Agent Controls first.");
      const base = settings.localBaseUrl.replace(/\/+$/, "");
      const modelsUrl = base.endsWith("/v1") ? `${base}/models` : `${base}/v1/models`;
      const headers: Record<string, string> = {};
      if (settings.localApiKey) headers.Authorization = `Bearer ${settings.localApiKey}`;
      const response = await fetch(modelsUrl, { headers, signal: AbortSignal.timeout(12_000), cache: "no-store" });
      if (!response.ok) throw new Error(`Local model endpoint returned ${response.status}. Ensure Ollama/LM Studio is reachable from the Next.js server.`);
      const data = await response.json() as { data?: Array<{ id?: string; name?: string }> };
      remoteName = (data.data ?? []).map((entry) => entry.id ?? entry.name ?? "").filter(Boolean).slice(0, 12).join(", ") || "Local OpenAI-compatible endpoint";
      const chatUrl = base.endsWith("/v1") ? `${base}/chat/completions` : `${base}/v1/chat/completions`;
      const chatResponse = await fetch(chatUrl, {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: settings.localModel,
          messages: [{ role: "user", content: "Reply with OK." }],
          max_tokens: 1,
        }),
        signal: AbortSignal.timeout(30_000),
        cache: "no-store",
      });
      if (!chatResponse.ok) {
        const detail = (await chatResponse.text()).slice(0, 300);
        throw new Error(`Local model ${settings.localModel} did not respond (${chatResponse.status}): ${detail}`);
      }
      remoteName = `${remoteName} · ${settings.localModel} responded`;
    }
  } catch (error) {
    status = "error";
    errorText = error instanceof Error ? error.message.slice(0, 1000) : "Connection test failed.";
  }

  try {
    await db.insert(agentRuns).values({
      runType: "connection-test",
      provider,
      model,
      status,
      durationMs: Date.now() - started,
      promptTokens,
      completionTokens,
      estimatedCostUsd,
      webSearch: false,
      error: errorText,
    });
    await db.update(agentConfig).set({
      connectionStatus: status === "success" ? "connected" : "error",
      connectionMessage: status === "success" ? `Connected · ${remoteName}` : errorText,
      lastTestedAt: new Date(),
      updatedAt: new Date(),
    }).where(eq(agentConfig.id, 1));
  } catch (logError) {
    console.error("Could not record agent connection test", logError);
  }

  return NextResponse.json({ ok: status === "success", status, provider, model, message: status === "success" ? `Connection successful · ${remoteName}` : errorText });
}
