import { and, asc, desc, eq, gte, isNull, lte, or } from "drizzle-orm";
import { getDb } from "../../db";
import { articleVersions, articles, deliveries, editorActions, ingestionRuns, jobs, usageLedger, watchlistItems } from "../../db/schema";

export interface ArticleDraftInput {
  id: string; slug: string; language: "en" | "es"; section: "markets" | "companies" | "macro" | "crypto" | "miami";
  title: string; dek: string; body: string; signal: "bullish" | "constructive" | "neutral" | "selective" | "cautious" | "bearish";
  confidence: number; horizon: "intraday" | "weeks" | "months" | "years"; model?: string; promptVersion?: string; generationCostMicros?: number;
}

export async function saveArticleDraft(input: ArticleDraftInput, now = new Date()) {
  if (input.confidence < 0 || input.confidence > 100) throw new RangeError("confidence must be between 0 and 100");
  return getDb().insert(articles).values({ ...input, status: "draft", generationCostMicros: input.generationCostMicros ?? 0, createdAt: now, updatedAt: now }).onConflictDoUpdate({
    target: [articles.slug, articles.language],
    set: { title: input.title, dek: input.dek, body: input.body, signal: input.signal, confidence: input.confidence, horizon: input.horizon, model: input.model, promptVersion: input.promptVersion, generationCostMicros: input.generationCostMicros ?? 0, status: "draft", updatedAt: now },
  }).returning();
}

export async function listPublishedArticles(limit = 20) {
  return getDb().select().from(articles).where(eq(articles.status, "published")).orderBy(desc(articles.publishedAt)).limit(Math.min(Math.max(limit, 1), 100));
}

export async function findPublishedArticle(slug: string, language: "en" | "es" = "en") {
  const [article] = await getDb().select().from(articles).where(and(eq(articles.slug, slug), eq(articles.language, language), eq(articles.status, "published"))).limit(1);
  return article ?? null;
}

export async function enqueueJob(input: { id: string; idempotencyKey: string; type: "ingest" | "deduplicate" | "analyze" | "verify" | "translate" | "publish" | "distribute"; payload: unknown; maxAttempts?: number }, now = new Date()) {
  return getDb().insert(jobs).values({ id: input.id, idempotencyKey: input.idempotencyKey, type: input.type, payload: JSON.stringify(input.payload), maxAttempts: input.maxAttempts ?? 5, runAfter: now, createdAt: now, updatedAt: now }).onConflictDoNothing({ target: jobs.idempotencyKey }).returning();
}

export async function listRunnableJobs(now = new Date(), limit = 25) {
  return getDb().select().from(jobs).where(and(or(eq(jobs.status, "queued"), eq(jobs.status, "retrying")), lte(jobs.runAfter, now), or(isNull(jobs.lockedUntil), lte(jobs.lockedUntil, now)))).orderBy(asc(jobs.runAfter)).limit(Math.min(Math.max(limit, 1), 100));
}

export async function recordUsage(input: { id: string; service: string; operation: string; units: number; costMicros: number }, now = new Date()) {
  if (input.costMicros < 0 || input.units < 0) throw new RangeError("usage values cannot be negative");
  return getDb().insert(usageLedger).values({ ...input, occurredAt: now }).returning();
}

export async function dailySpend(since: Date) {
  const rows = await getDb().select({ costMicros: usageLedger.costMicros }).from(usageLedger).where(gte(usageLedger.occurredAt, since));
  return rows.reduce((total, row) => total + row.costMicros, 0);
}

export async function listEditorialQueue(limit = 50) {
  return getDb().select().from(articles).where(or(eq(articles.status, "draft"), eq(articles.status, "review"), eq(articles.status, "approved"))).orderBy(desc(articles.updatedAt)).limit(Math.min(Math.max(limit, 1), 100));
}

export async function getArticleForReview(articleId: string) {
  const [article] = await getDb().select().from(articles).where(eq(articles.id, articleId)).limit(1);
  if (!article) return null;
  const versions = await getDb().select().from(articleVersions).where(eq(articleVersions.articleId, articleId)).orderBy(desc(articleVersions.version)).limit(20);
  const actions = await getDb().select().from(editorActions).where(eq(editorActions.articleId, articleId)).orderBy(desc(editorActions.createdAt)).limit(50);
  return { article, versions, actions };
}

export async function getOperationsSnapshot(now = new Date()) {
  const db = getDb(); const since = new Date(now.getTime() - 24 * 60 * 60_000);
  const [recentJobs, recentRuns, recentUsage, recentDeliveries] = await Promise.all([
    db.select().from(jobs).orderBy(desc(jobs.updatedAt)).limit(200),
    db.select().from(ingestionRuns).where(gte(ingestionRuns.startedAt, since)).orderBy(desc(ingestionRuns.startedAt)).limit(100),
    db.select().from(usageLedger).where(gte(usageLedger.occurredAt, since)).orderBy(desc(usageLedger.occurredAt)).limit(500),
    db.select().from(deliveries).orderBy(desc(deliveries.createdAt)).limit(200),
  ]);
  const jobCounts = Object.fromEntries(["queued","running","retrying","completed","dead"].map((status)=>[status,recentJobs.filter((job)=>job.status===status).length]));
  const spendMicros = recentUsage.reduce((sum,item)=>sum+item.costMicros,0);
  const failedRuns = recentRuns.filter((run)=>run.status==="failed").length;
  const sentDeliveries = recentDeliveries.filter((item)=>item.status==="sent").length;
  return { generatedAt: now, jobCounts, spendMicros, failedRuns, runCount: recentRuns.length, sentDeliveries, deliveryCount: recentDeliveries.length, recentJobs: recentJobs.slice(0,12), recentRuns: recentRuns.slice(0,12) };
}

export async function recentIngestionRuns(limit = 20) {
  return getDb().select().from(ingestionRuns).orderBy(desc(ingestionRuns.startedAt)).limit(Math.min(Math.max(limit, 1), 100));
}

export async function transitionArticle(input: { articleId: string; actorEmail: string; actionId: string; action: "request_review" | "approve" | "reject" | "publish" | "correct"; note?: string }, now = new Date()) {
  const [current] = await getDb().select({ status: articles.status }).from(articles).where(eq(articles.id, input.articleId)).limit(1);
  if (!current) throw new Error("Article not found");
  const nextStatus = ({ request_review: "review", approve: "approved", reject: "rejected", publish: "published", correct: "review" } as const)[input.action];
  const allowed: Record<string, string[]> = { draft: ["review", "rejected"], review: ["approved", "rejected"], approved: ["published", "review"], published: ["review"], rejected: ["review"] };
  if (!allowed[current.status]?.includes(nextStatus)) throw new Error(`Invalid article transition: ${current.status} -> ${nextStatus}`);
  const db = getDb();
  return db.batch([
    db.update(articles).set({ status: nextStatus, reviewedBy: input.actorEmail, updatedAt: now, publishedAt: nextStatus === "published" ? now : undefined }).where(eq(articles.id, input.articleId)),
    db.insert(editorActions).values({ id: input.actionId, articleId: input.articleId, actorEmail: input.actorEmail, action: input.action, note: input.note, createdAt: now }),
  ]);
}

export async function listWatchlist(ownerEmail: string) {
  return getDb().select().from(watchlistItems).where(and(eq(watchlistItems.ownerEmail, ownerEmail), eq(watchlistItems.active, true))).orderBy(asc(watchlistItems.symbol));
}

export async function upsertWatchlistItem(input: { id: string; ownerEmail: string; symbol: string; assetType: "equity" | "etf" | "crypto" | "rate" | "real_estate"; thesis?: string; alertAbove?: number; alertBelow?: number }, now = new Date()) {
  const symbol = input.symbol.trim().toUpperCase();
  if (!/^[A-Z0-9.:-]{1,20}$/.test(symbol)) throw new Error("Invalid symbol");
  if (input.alertAbove !== undefined && input.alertBelow !== undefined && input.alertAbove <= input.alertBelow) throw new Error("Upper alert must exceed lower alert");
  return getDb().insert(watchlistItems).values({ ...input, symbol, thesis: input.thesis?.slice(0, 500), alertAbove: input.alertAbove, alertBelow: input.alertBelow, createdAt: now, updatedAt: now }).onConflictDoUpdate({ target: [watchlistItems.ownerEmail, watchlistItems.symbol], set: { assetType: input.assetType, thesis: input.thesis?.slice(0, 500), alertAbove: input.alertAbove, alertBelow: input.alertBelow, active: true, updatedAt: now } }).returning();
}

export async function removeWatchlistItem(id: string, ownerEmail: string, now = new Date()) {
  return getDb().update(watchlistItems).set({ active: false, updatedAt: now }).where(and(eq(watchlistItems.id, id), eq(watchlistItems.ownerEmail, ownerEmail))).returning();
}

export async function listArticlesForExport(limit = 5_000) {
  return getDb().select().from(articles).orderBy(desc(articles.updatedAt)).limit(Math.min(Math.max(limit, 1), 5_000));
}

export async function correctArticle(input: { articleId: string; actorEmail: string; versionId: string; actionId: string; title: string; dek: string; body: string; reason: string }, now = new Date()) {
  const db = getDb();
  const [current] = await db.select().from(articles).where(eq(articles.id, input.articleId)).limit(1);
  if (!current) throw new Error("Article not found");
  const versions = await db.select({ version: articleVersions.version }).from(articleVersions).where(eq(articleVersions.articleId, input.articleId)).orderBy(desc(articleVersions.version)).limit(1);
  const version = (versions[0]?.version ?? 0) + 1;
  return db.batch([
    db.insert(articleVersions).values({ id: input.versionId, articleId: input.articleId, version, title: current.title, dek: current.dek, body: current.body, reason: input.reason.slice(0, 2_000), actorEmail: input.actorEmail, createdAt: now }),
    db.update(articles).set({ title: input.title.slice(0, 120), dek: input.dek.slice(0, 260), body: input.body, status: "review", reviewedBy: input.actorEmail, updatedAt: now }).where(eq(articles.id, input.articleId)),
    db.insert(editorActions).values({ id: input.actionId, articleId: input.articleId, actorEmail: input.actorEmail, action: "correct", note: input.reason.slice(0, 2_000), createdAt: now }),
  ]);
}
