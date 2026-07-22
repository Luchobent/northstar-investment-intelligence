import assert from "node:assert/strict";
import test from "node:test";
import { evaluateArticle } from "../lib/quality/article-evaluation.ts";
import { boundedBatch, estimateCapacity } from "../lib/operations/capacity.ts";
import { isSameOriginWrite, safeCsvCell, sanitizeEditorialNote } from "../lib/security/request.ts";

const valid = { title: "A sufficiently descriptive market headline", dek: "A concise but sufficiently detailed explanation of the evidence and why it matters to US investors today.", body: "A".repeat(140), confidence: 82, sources: [{ type: "official", url: "https://sec.gov/a" }, { type: "filing", url: "https://sec.gov/b" }], scenarios: [{ probability: 25 }, { probability: 55 }, { probability: 20 }], disclosures: ["Educational only"], unresolvedClaims: 0 };
test("quality gate produces a perfect score only for complete evidence", () => { assert.deepEqual(evaluateArticle(valid).score, 100); assert.equal(evaluateArticle(valid).publishable, true); assert.equal(evaluateArticle({ ...valid, unresolvedClaims: 1 }).publishable, false); });
test("capacity model exposes insufficient concurrency", () => { assert.deepEqual(estimateCapacity({ requestsPerSecond: 100, averageLatencyMs: 200, concurrency: 5, cacheHitRate: .9 }), { originRps: 9.999999999999998, requiredConcurrency: 2, headroom: 3, healthy: true }); assert.equal(estimateCapacity({ requestsPerSecond: 100, averageLatencyMs: 500, concurrency: 2, cacheHitRate: 0 }).healthy, false); });
test("bounded batches preserve every item", () => assert.deepEqual(boundedBatch([1,2,3,4,5], 2), [[1,2],[3,4],[5]]));
test("write origin validation rejects lookalikes and malformed values", () => { assert.equal(isSameOriginWrite("https://northstar.test/api", "https://northstar.test"), true); assert.equal(isSameOriginWrite("https://northstar.test/api", "https://northstar.test.evil"), false); assert.equal(isSameOriginWrite("https://northstar.test/api", "bad"), false); });
test("editorial notes remove controls and CSV cells neutralize formulas", () => { assert.equal(sanitizeEditorialNote("  hello\u0000 world "), "hello world"); assert.equal(safeCsvCell("=HYPERLINK(\"bad\")"), "'=HYPERLINK(\"bad\")"); });
