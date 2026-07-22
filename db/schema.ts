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

export const ingestionRuns = sqliteTable("ingestion_runs", {
  id: text("id").primaryKey(),
  sourceId: text("source_id").notNull(),
  windowKey: text("window_key").notNull(),
  status: text("status", { enum: ["running", "completed", "partial", "failed", "skipped"] }).notNull(),
  itemsSeen: integer("items_seen").notNull().default(0),
  itemsCreated: integer("items_created").notNull().default(0),
  durationMs: integer("duration_ms"),
  errorCode: text("error_code"),
  errorMessage: text("error_message"),
  startedAt: integer("started_at", { mode: "timestamp_ms" }).notNull(),
  finishedAt: integer("finished_at", { mode: "timestamp_ms" }),
}, (table) => [uniqueIndex("ingestion_runs_source_window_unique").on(table.sourceId, table.windowKey), index("ingestion_runs_status_idx").on(table.status, table.startedAt)]);

export const editorActions = sqliteTable("editor_actions", {
  id: text("id").primaryKey(),
  articleId: text("article_id").notNull().references(() => articles.id),
  actorEmail: text("actor_email").notNull(),
  action: text("action", { enum: ["request_review", "approve", "reject", "publish", "correct"] }).notNull(),
  note: text("note"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
}, (table) => [index("editor_actions_article_idx").on(table.articleId, table.createdAt)]);

export const deliveries = sqliteTable("deliveries", {
  id: text("id").primaryKey(),
  articleId: text("article_id").notNull().references(() => articles.id),
  channel: text("channel", { enum: ["web", "email", "linkedin", "rss"] }).notNull(),
  recipientKey: text("recipient_key").notNull(),
  idempotencyKey: text("idempotency_key").notNull(),
  status: text("status", { enum: ["queued", "sending", "sent", "failed", "suppressed"] }).notNull().default("queued"),
  providerMessageId: text("provider_message_id"),
  attempts: integer("attempts").notNull().default(0),
  lastError: text("last_error"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  sentAt: integer("sent_at", { mode: "timestamp_ms" }),
}, (table) => [uniqueIndex("deliveries_idempotency_unique").on(table.idempotencyKey), index("deliveries_status_idx").on(table.status, table.createdAt)]);

export const watchlistItems = sqliteTable("watchlist_items", {
  id: text("id").primaryKey(),
  ownerEmail: text("owner_email").notNull(),
  symbol: text("symbol").notNull(),
  assetType: text("asset_type", { enum: ["equity", "etf", "crypto", "rate", "real_estate"] }).notNull(),
  thesis: text("thesis"),
  alertAbove: integer("alert_above_micros"),
  alertBelow: integer("alert_below_micros"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
}, (table) => [uniqueIndex("watchlist_owner_symbol_unique").on(table.ownerEmail, table.symbol), index("watchlist_owner_idx").on(table.ownerEmail, table.active)]);

export const articleVersions = sqliteTable("article_versions", {
  id: text("id").primaryKey(),
  articleId: text("article_id").notNull().references(() => articles.id),
  version: integer("version").notNull(),
  title: text("title").notNull(),
  dek: text("dek").notNull(),
  body: text("body").notNull(),
  reason: text("reason").notNull(),
  actorEmail: text("actor_email").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
}, (table) => [uniqueIndex("article_versions_article_version_unique").on(table.articleId, table.version), index("article_versions_article_idx").on(table.articleId, table.createdAt)]);
