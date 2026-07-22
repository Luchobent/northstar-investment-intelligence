import assert from "node:assert/strict";
import test from "node:test";
import { acquireJob, canReserveBudget, markFailed, publicationGate, validateScenarioProbabilities } from "../lib/editorial/pipeline.ts";
import { canonicalizeUrl, contentFingerprint, isAllowedUsSource, normalizeText } from "../lib/editorial/ingestion.ts";

test("canonical URLs remove tracking and normalize query order", () => {
  assert.equal(canonicalizeUrl("https://WWW.SEC.GOV/edgar/search/?utm_source=x&b=2&a=1#top"), "https://www.sec.gov/edgar/search?a=1&b=2");
});

test("source allowlist accepts subdomains but rejects lookalikes", () => {
  assert.equal(isAllowedUsSource("https://data.bls.gov/timeseries", ["bls.gov"]), true);
  assert.equal(isAllowedUsSource("https://bls.gov.example.com/fake", ["bls.gov"]), false);
});

test("equivalent content produces the same fingerprint", async () => {
  const a = await contentFingerprint({ canonicalUrl: "https://sec.gov/item?utm_campaign=x", headline: "  Filing released ", body: "Cash   flow\nrose." });
  const b = await contentFingerprint({ canonicalUrl: "https://sec.gov/item", headline: "FILING RELEASED", body: "Cash flow rose." });
  assert.equal(a, b);
  assert.equal(a.length, 64);
});

test("normalization produces stable editorial text", () => assert.equal(normalizeText("  A\n\tB  "), "A B"));

test("jobs cannot be acquired before schedule and receive a lease", () => {
  const base = { id: "job-1", idempotencyKey: "ingest:1", attempts: 0, maxAttempts: 3, status: "queued", runAfter: 2_000 };
  assert.equal(acquireJob(base, 1_999), null);
  assert.equal(acquireJob(base, 2_000)?.lockedUntil, 122_000);
});

test("failed jobs retry before entering the dead-letter state", () => {
  const base = { id: "job-1", idempotencyKey: "ingest:1", attempts: 1, maxAttempts: 3, status: "running", runAfter: 0 };
  assert.equal(markFailed(base, "temporary", 10_000).status, "retrying");
  assert.equal(markFailed({ ...base, attempts: 2 }, "permanent", 10_000).status, "dead");
});

test("budget and editorial gates fail closed", () => {
  assert.equal(canReserveBudget({ limitMicros: 100, spentMicros: 80, reservedMicros: 10 }, 11), false);
  assert.equal(validateScenarioProbabilities([25, 55, 20]), true);
  assert.equal(validateScenarioProbabilities([30, 30, 30]), false);
  const gate = publicationGate({ sourceCount: 1, officialSourceCount: 0, confidence: 69, unresolvedClaims: 1, humanApproved: false });
  assert.equal(gate.publishable, false);
  assert.equal(gate.reasons.length, 5);
});
