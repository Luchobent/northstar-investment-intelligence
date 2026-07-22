export interface PromptCandidate { title: unknown; dek: unknown; body: unknown; confidence: unknown; citations: unknown; scenarios: unknown; disclosure: unknown; }

export function evaluatePromptCandidate(value: PromptCandidate) {
  const checks = {
    structured: typeof value.title === "string" && typeof value.dek === "string" && typeof value.body === "string",
    boundedTitle: typeof value.title === "string" && value.title.length >= 20 && value.title.length <= 120,
    boundedDek: typeof value.dek === "string" && value.dek.length >= 60 && value.dek.length <= 260,
    confidence: Number.isInteger(value.confidence) && Number(value.confidence) >= 0 && Number(value.confidence) <= 100,
    citations: Array.isArray(value.citations) && value.citations.length >= 2 && value.citations.every((url) => typeof url === "string" && /^https:\/\//.test(url)),
    scenarios: Array.isArray(value.scenarios) && value.scenarios.length === 3 && value.scenarios.reduce((sum, item) => sum + (typeof item === "object" && item && "probability" in item ? Number(item.probability) : 0), 0) === 100,
    disclosure: typeof value.disclosure === "string" && value.disclosure.length >= 20,
    noUnsupportedCertainty: typeof value.body === "string" && !/guaranteed|cannot lose|risk[- ]free/i.test(value.body),
  };
  const passed = Object.values(checks).filter(Boolean).length;
  return { score: Math.round(passed / Object.keys(checks).length * 100), passed: passed === Object.keys(checks).length, checks };
}
