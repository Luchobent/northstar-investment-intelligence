# Interview brief

## Thirty-second explanation

Northstar is a scalable AI-assisted investment newspaper for the US market. The visible product is a premium bilingual briefing, but the portfolio value is the system behind it: official-source ingestion, provenance, deterministic quality checks, versioned prompts, human approval, safe retries, cost controls, corrections, observability and multiple distribution formats.

## Questions this project answers

- **Why not let AI publish directly?** Financial prose can sound credible while being unsupported. The architecture makes human approval an invariant.
- **How does it scale?** Cached reads do not invoke AI; background batches are bounded; retries are idempotent; integrations have timeouts and circuit behavior.
- **How is quality measured?** A model-independent adversarial suite checks structure, citations, scenario totals, disclosures and prohibited certainty.
- **What would production require?** Legal identity, licensed data, public authorization, billing, consent records, backups, observability provider and real pilot metrics.
- **What did you deliberately avoid?** Live trading, personalized recommendations, unlicensed real-time data, public email collection and fake checkout flows.

## Strong demo order

Homepage → sourced article → watchlist → editor → review action → AI evaluations → operations → case study → pricing.
