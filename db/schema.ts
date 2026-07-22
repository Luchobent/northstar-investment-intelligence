import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const sources = sqliteTable("sources", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  url: text("url").notNull(),
  domain: text("domain").notNull(),
  sourceType: text("source_type", { enum: ["official", "filing", "company", "news", "market_data"] }).notNull(),
  jurisdiction: text("jurisdiction").notNull().default("US"),
  trustScore: integer("trust_score").notNull().default(50),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
}, (table) => [uniqueIndex("sources_url_unique").on(table.url), index("sources_domain_idx").on(table.domain)]);

export const sourceItems = sqliteTable("source_items", {
  id: text("id").primaryKey(),
  sourceId: text("source_id").notNull().references(() => sources.id),
  canonicalUrl: text("canonical_url").notNull(),
  externalId: text("external_id"),
  headline: text("headline").notNull(),
  rawText: text("raw_text"),
  contentHash: text("content_hash").notNull(),
  publishedAt: integer("published_at", { mode: "timestamp_ms" }),
  ingestedAt: integer("ingested_at", { mode: "timestamp_ms" }).notNull(),
}, (table) => [uniqueIndex("source_items_hash_unique").on(table.contentHash), index("source_items_published_idx").on(table.publishedAt)]);

export const articles = sqliteTable("articles", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull(),
  language: text("language", { enum: ["en", "es"] }).notNull().default("en"),
  section: text("section", { enum: ["markets", "companies", "macro", "crypto", "miami"] }).notNull(),
  title: text("title").notNull(),
  dek: text("dek").notNull(),
  body: text("body").notNull(),
  status: text("status", { enum: ["draft", "review", "approved", "published", "rejected"] }).notNull().default("draft"),
  signal: text("signal", { enum: ["bullish", "constructive", "neutral", "selective", "cautious", "bearish"] }).notNull(),
  confidence: integer("confidence").notNull(),
  horizon: text("horizon", { enum: ["intraday", "weeks", "months", "years"] }).notNull(),
  model: text("model"),
  promptVersion: text("prompt_version"),
  generationCostMicros: integer("generation_cost_micros").notNull().default(0),
  reviewedBy: text("reviewed_by"),
  publishedAt: integer("published_at", { mode: "timestamp_ms" }),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
}, (table) => [uniqueIndex("articles_slug_language_unique").on(table.slug, table.language), index("articles_status_published_idx").on(table.status, table.publishedAt)]);

export const articleEvidence = sqliteTable("article_evidence", {
  id: text("id").primaryKey(),
  articleId: text("article_id").notNull().references(() => articles.id),
  sourceItemId: text("source_item_id").notNull().references(() => sourceItems.id),
  claim: text("claim").notNull(),
  evidenceExcerpt: text("evidence_excerpt").notNull(),
  supportsClaim: integer("supports_claim", { mode: "boolean" }).notNull().default(true),
  verifiedAt: integer("verified_at", { mode: "timestamp_ms" }),
}, (table) => [index("article_evidence_article_idx").on(table.articleId)]);

export const scenarios = sqliteTable("scenarios", {
  id: text("id").primaryKey(),
  articleId: text("article_id").notNull().references(() => articles.id),
  kind: text("kind", { enum: ["bull", "base", "bear"] }).notNull(),
  probability: integer("probability").notNull(),
  thesis: text("thesis").notNull(),
  catalysts: text("catalysts").notNull(),
  invalidationSignals: text("invalidation_signals").notNull(),
}, (table) => [uniqueIndex("scenario_article_kind_unique").on(table.articleId, table.kind)]);

export const jobs = sqliteTable("jobs", {
  id: text("id").primaryKey(),
  idempotencyKey: text("idempotency_key").notNull(),
  type: text("type", { enum: ["ingest", "deduplicate", "analyze", "verify", "translate", "publish", "distribute"] }).notNull(),
  status: text("status", { enum: ["queued", "running", "retrying", "completed", "dead"] }).notNull().default("queued"),
  payload: text("payload").notNull(),
  attempts: integer("attempts").notNull().default(0),
  maxAttempts: integer("max_attempts").notNull().default(5),
  runAfter: integer("run_after", { mode: "timestamp_ms" }).notNull(),
  lockedUntil: integer("locked_until", { mode: "timestamp_ms" }),
  lastError: text("last_error"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
}, (table) => [uniqueIndex("jobs_idempotency_unique").on(table.idempotencyKey), index("jobs_queue_idx").on(table.status, table.runAfter)]);

export const usageLedger = sqliteTable("usage_ledger", {
  id: text("id").primaryKey(),
  service: text("service").notNull(),
  operation: text("operation").notNull(),
  units: integer("units").notNull().default(0),
  costMicros: integer("cost_micros").notNull().default(0),
  occurredAt: integer("occurred_at", { mode: "timestamp_ms" }).notNull(),
}, (table) => [index("usage_ledger_time_idx").on(table.occurredAt)]);
