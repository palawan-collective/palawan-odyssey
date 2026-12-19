import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { agentConfig } from "@/db/schema";

export type AgentProvider = "openrouter" | "local";

export type RuntimeAgentConfig = {
  provider: AgentProvider;
  model: string;
  enabled: boolean;
  paused: boolean;
  visitorEnabled: boolean;
  webResearchEnabled: boolean;
  scheduleEnabled: boolean;
  scheduleHours: number;
  localBaseUrl: string;
  localModel: string;
  openRouterApiKey: string;
  localApiKey: string;
  openRouterKeySource: "environment" | "database" | "missing";
  localKeySource: "environment" | "database" | "none";
};

function encryptionKey(): Buffer {
  const raw = process.env.AI_SECRET_ENCRYPTION_KEY?.trim();
  if (!raw || !/^[0-9a-fA-F]{64}$/.test(raw)) {
    throw new Error("AI_SECRET_ENCRYPTION_KEY must be a 64-character hex value (32 random bytes). Generate one with openssl rand -hex 32.");
  }
  return Buffer.from(raw, "hex");
}

export function encryptSecret(value: string): string {
  const key = encryptionKey();
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("hex")}.${tag.toString("hex")}.${encrypted.toString("base64")}`;
}

function decryptSecret(value: string | null | undefined): string {
  if (!value) return "";
  try {
    const [ivHex, tagHex, cipherText] = value.split(".");
    if (!ivHex || !tagHex || !cipherText) return "";
    const decipher = createDecipheriv("aes-256-gcm", encryptionKey(), Buffer.from(ivHex, "hex"));
    decipher.setAuthTag(Buffer.from(tagHex, "hex"));
    return Buffer.concat([decipher.update(Buffer.from(cipherText, "base64")), decipher.final()]).toString("utf8");
  } catch {
    return "";
  }
}

export async function getAgentConfig(): Promise<RuntimeAgentConfig> {
  let row: typeof agentConfig.$inferSelect | undefined;
  try {
    [row] = await db.select().from(agentConfig).where(eq(agentConfig.id, 1)).limit(1);
  } catch (error) {
    console.error("Could not read AI agent settings", error);
  }

  const envOpenRouterKey = process.env.OPENROUTER_API_KEY?.trim() ?? "";
  const storedOpenRouterKey = decryptSecret(row?.openRouterKeyEncrypted);
  const envLocalKey = process.env.LOCAL_LLM_API_KEY?.trim() ?? "";
  const storedLocalKey = decryptSecret(row?.localApiKeyEncrypted);

  return {
    provider: row?.provider === "local" ? "local" : row?.provider === "openrouter" ? "openrouter" : "openrouter",
    model: row?.model?.trim() || process.env.OPENROUTER_MODEL?.trim() || "openrouter/free",
    enabled: row?.enabled ?? false,
    paused: row?.paused ?? true,
    visitorEnabled: row?.visitorEnabled ?? false,
    webResearchEnabled: row?.webResearchEnabled ?? false,
    scheduleEnabled: row?.scheduleEnabled ?? false,
    scheduleHours: row?.scheduleHours ?? 168,
    localBaseUrl: row?.localBaseUrl?.trim() || process.env.LOCAL_LLM_BASE_URL?.trim() || (process.env.NODE_ENV !== "production" ? "http://127.0.0.1:11434/v1" : ""),
    localModel: row?.localModel?.trim() || process.env.LOCAL_LLM_MODEL?.trim() || "qwen3:8b",
    openRouterApiKey: envOpenRouterKey || storedOpenRouterKey,
    localApiKey: envLocalKey || storedLocalKey,
    openRouterKeySource: envOpenRouterKey ? "environment" : storedOpenRouterKey ? "database" : "missing",
    localKeySource: envLocalKey ? "environment" : storedLocalKey ? "database" : "none",
  };
}
