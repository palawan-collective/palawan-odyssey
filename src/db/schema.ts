import { boolean, doublePrecision, index, integer, jsonb, pgTable, serial, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/pg-core";

/**
 * Private travel enquiries. Every enquiry submitted through the concierge form
 * is stored here so it can genuinely be received and followed up on.
 */
export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 24 }).notNull().unique(),
  kind: varchar("kind", { length: 24 }).notNull().default("journey"),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  travelDates: varchar("travel_dates", { length: 120 }),
  guests: varchar("guests", { length: 40 }).notNull(),
  destinations: text("destinations").array(),
  retreats: text("retreats").array(),
  transfers: jsonb("transfers").$type<
    {
      leg_name: string;
      mode: "private_van" | "seaplane_charter";
      passenger_count: string;
      preferred_flight_window: string;
    }[]
  >(),
  message: text("message"),
  ipAddress: varchar("ip_address", { length: 64 }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type ResearchCitation = {
  title: string;
  url: string;
  publisher: string;
  sourceType: "web-search" | "editor-provided" | "model-suggested";
};

export type ResearchFact = {
  label: string;
  value: string;
  sourceUrl: string | null;
  confidence: "source-backed" | "needs-check";
};

export type ResearchStory = {
  title: string;
  detail: string;
  sourceUrl: string | null;
  sourceLabel: string | null;
  confidence: "source-backed" | "oral-history" | "needs-check";
};

export type ResearchPlace = {
  name: string;
  barangay: string | null;
  whyItMatters: string;
  sourceUrl: string | null;
  confidence: "source-backed" | "needs-check";
};

export type EditorialResearchContent = {
  headline: string;
  overview: string;
  historyNotes: ResearchStory[];
  communityNotes: ResearchStory[];
  places: ResearchPlace[];
  retreatFacts: ResearchFact[];
  visitorNotes: string[];
  openQuestions: string[];
  citations: ResearchCitation[];
  rawResponse?: string;
};

/**
 * AI-assisted editorial research. Drafts are not public until a human reviewer
 * explicitly publishes them. Published notes are shown with their citations.
 */
export const siteContent = pgTable("site_content", {
  key: varchar("key", { length: 80 }).primaryKey(),
  content: jsonb("content").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedBy: varchar("updated_by", { length: 120 }).notNull().default("editorial-admin"),
});

export const agentConfig = pgTable("agent_config", {
  id: integer("id").primaryKey().default(1),
  provider: varchar("provider", { length: 24 }).notNull().default("openrouter"),
  model: varchar("model", { length: 180 }).notNull().default("openrouter/free"),
  enabled: boolean("enabled").notNull().default(false),
  paused: boolean("paused").notNull().default(true),
  visitorEnabled: boolean("visitor_enabled").notNull().default(false),
  webResearchEnabled: boolean("web_research_enabled").notNull().default(false),
  scheduleEnabled: boolean("schedule_enabled").notNull().default(false),
  scheduleHours: integer("schedule_hours").notNull().default(168),
  localBaseUrl: text("local_base_url"),
  localModel: varchar("local_model", { length: 180 }).notNull().default("qwen3:8b"),
  openRouterKeyEncrypted: text("openrouter_key_encrypted"),
  localApiKeyEncrypted: text("local_api_key_encrypted"),
  connectionStatus: varchar("connection_status", { length: 24 }).notNull().default("untested"),
  connectionMessage: text("connection_message"),
  lastTestedAt: timestamp("last_tested_at", { withTimezone: true }),
  lastScheduledAt: timestamp("last_scheduled_at", { withTimezone: true }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const agentRuns = pgTable("agent_runs", {
  id: serial("id").primaryKey(),
  runType: varchar("run_type", { length: 32 }).notNull(),
  targetKind: varchar("target_kind", { length: 24 }),
  targetSlug: varchar("target_slug", { length: 140 }),
  provider: varchar("provider", { length: 24 }).notNull(),
  model: varchar("model", { length: 180 }).notNull(),
  status: varchar("status", { length: 24 }).notNull(),
  promptTokens: integer("prompt_tokens"),
  completionTokens: integer("completion_tokens"),
  estimatedCostUsd: doublePrecision("estimated_cost_usd"),
  durationMs: integer("duration_ms"),
  webSearch: boolean("web_search").notNull().default(false),
  error: text("error"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const editorialResearch = pgTable(
  "editorial_research",
  {
    id: serial("id").primaryKey(),
    reference: varchar("reference", { length: 28 }).notNull().unique(),
    targetKind: varchar("target_kind", { length: 24 }).notNull(),
    targetSlug: varchar("target_slug", { length: 140 }).notNull(),
    targetName: varchar("target_name", { length: 180 }).notNull(),
    focus: varchar("focus", { length: 500 }).notNull(),
    editorBrief: text("editor_brief"),
    sourceUrls: text("source_urls").array(),
    provider: varchar("provider", { length: 24 }).notNull(),
    model: varchar("model", { length: 180 }).notNull(),
    webSearch: boolean("web_search").notNull().default(false),
    status: varchar("status", { length: 24 }).notNull().default("pending"),
    content: jsonb("content").$type<EditorialResearchContent>().notNull(),
    reviewerNote: text("reviewer_note"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
  },
  (table) => ({
    targetStatusIdx: index("editorial_research_target_status_idx").on(
      table.targetKind,
      table.targetSlug,
      table.status,
    ),
    createdAtIdx: index("editorial_research_created_at_idx").on(table.createdAt),
  }),
);

/**
 * Persistent collection-wide research queue. One row per target; the studio
 * runner claims rows in priority order, so interrupted work resumes where it
 * stopped and no target is researched twice.
 */
export const researchQueue = pgTable(
  "research_queue",
  {
    id: serial("id").primaryKey(),
    targetKind: varchar("target_kind", { length: 24 }).notNull(),
    targetSlug: varchar("target_slug", { length: 140 }).notNull(),
    targetName: varchar("target_name", { length: 180 }).notNull(),
    priority: integer("priority").notNull().default(2),
    status: varchar("status", { length: 24 }).notNull().default("queued"),
    attempts: integer("attempts").notNull().default(0),
    draftId: integer("draft_id"),
    lastError: text("last_error"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    targetIdx: uniqueIndex("research_queue_target_idx").on(table.targetKind, table.targetSlug),
  }),
);
