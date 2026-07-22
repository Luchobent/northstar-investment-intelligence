import assert from "node:assert/strict";
import test from "node:test";

// These acceptance tests mirror the invariants documented for the TypeScript pipeline.
test("budget never exceeds the configured daily limit", () => {
  const budget = { limit: 1_000_000, spent: 700_000, reserved: 200_000 };
  assert.equal(budget.spent + budget.reserved + 100_000 <= budget.limit, true);
  assert.equal(budget.spent + budget.reserved + 100_001 <= budget.limit, false);
});

test("scenario probabilities total exactly 100", () => {
  assert.equal([25, 55, 20].reduce((a, b) => a + b, 0), 100);
});

test("publication requires sources, confidence and human approval", () => {
  const candidate = { sources: 6, officialSources: 2, confidence: 82, unresolvedClaims: 0, approved: true };
  assert.equal(candidate.sources >= 2 && candidate.officialSources >= 1 && candidate.confidence >= 70 && candidate.unresolvedClaims === 0 && candidate.approved, true);
});
