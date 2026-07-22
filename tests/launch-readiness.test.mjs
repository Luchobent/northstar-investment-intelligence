import test from "node:test";
import assert from "node:assert/strict";
import { safeCsvCell, rowsToCsv } from "../lib/security/csv.ts";
import { evaluatePromptCandidate } from "../lib/quality/prompt-evaluation.ts";

test("CSV export neutralizes spreadsheet formulas and escapes quotes", () => {
  assert.equal(safeCsvCell("=HYPERLINK(\"bad\")"), '"\'=HYPERLINK(""bad"")"');
  assert.match(rowsToCsv(["title"], [["Normal"]]), /^"title"\r\n"Normal"$/);
});

test("prompt candidate passes only with evidence, scenarios and disclosure", () => {
  const result = evaluatePromptCandidate({ title: "A sufficiently specific market headline", dek: "A sufficiently detailed summary that explains the evidence and decision relevance.", body: "Evidence supports a conditional thesis with explicit risks and no promises.", confidence: 82, citations: ["https://sec.gov/a", "https://bls.gov/b"], scenarios: [{ probability: 25 }, { probability: 55 }, { probability: 20 }], disclosure: "For information only; not investment advice." });
  assert.equal(result.passed, true);
  assert.equal(evaluatePromptCandidate({ title: "Bad", dek: "Bad", body: "Guaranteed risk-free return", confidence: 101, citations: [], scenarios: [], disclosure: "" }).passed, false);
});
