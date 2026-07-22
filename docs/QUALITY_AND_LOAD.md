# Quality, security and load verification

## Article evaluation

The deterministic quality gate checks title and summary bounds, substantive body, independent source count, primary evidence, HTTPS provenance, confidence, scenario probabilities, disclosures and unresolved claims. A draft must pass every check to be considered publishable.

## Security checks

- Editorial APIs verify server-side identity.
- State-changing requests reject foreign origins.
- Editorial notes are normalized, stripped of control characters and length-limited.
- CSV exports must neutralize formula-leading characters.
- Watchlist deletion is scoped to the authenticated owner.

## Capacity model

The capacity helper converts public request rate and cache hit rate into expected origin traffic and required concurrency. It is a planning check, not a substitute for measurement.

## Smoke load script

`node scripts/load-smoke.mjs BASE_URL 100 10` sends bounded concurrent requests to the health endpoint and reports failures plus p50, p95 and maximum latency. Run it only against an environment you own and within its access policy.

### Local baseline — July 22, 2026

The development build completed 200 health requests at concurrency 20 with zero failures, p50 70 ms, p95 127 ms and maximum 145 ms. This is a local smoke baseline, not a production service-level claim; hosted performance must be measured separately under the applicable access policy.
