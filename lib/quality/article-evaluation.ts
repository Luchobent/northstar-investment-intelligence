export interface ArticleEvaluationInput { title: string; dek: string; body: string; confidence: number; sources: { type: string; url: string }[]; scenarios: { probability: number }[]; disclosures: string[]; unresolvedClaims: number; }
export function evaluateArticle(input: ArticleEvaluationInput) {
  const checks = {
    titleLength: input.title.length >= 20 && input.title.length <= 120,
    dekLength: input.dek.length >= 60 && input.dek.length <= 260,
    substantiveBody: input.body.trim().length >= 120,
    sourceCount: input.sources.length >= 2,
    primaryEvidence: input.sources.some((source) => ["official", "primary", "filing"].includes(source.type.toLowerCase())),
    secureSources: input.sources.every((source) => { try { return new URL(source.url).protocol === "https:"; } catch { return false; } }),
    confidence: Number.isInteger(input.confidence) && input.confidence >= 70 && input.confidence <= 100,
    scenarios: input.scenarios.length === 3 && input.scenarios.reduce((sum, item) => sum + item.probability, 0) === 100,
    disclosures: input.disclosures.length >= 1,
    claimsResolved: input.unresolvedClaims === 0,
  };
  const passed = Object.values(checks).filter(Boolean).length; const total = Object.keys(checks).length;
  return { score: Math.round((passed / total) * 100), publishable: passed === total, checks };
}
