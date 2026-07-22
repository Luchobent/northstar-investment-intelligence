# Architecture decision records

## ADR-001: asynchronous AI generation

**Decision:** Model calls run in background jobs; the reader path serves approved stored content.  
**Why:** Predictable latency, graceful model-provider failure, bounded cost and reproducible editorial state.  
**Tradeoff:** Briefs are not generated on demand.

## ADR-002: D1 as MVP system of record

**Decision:** Structured editorial, provenance, workflow, cost and ownership records live in D1.  
**Why:** Relational constraints, prepared queries, durable state and a low-operations deployment fit.  
**Trigger to revisit:** measured write contention, search requirements or data volume—not hypothetical traffic.

## ADR-003: human publication gate

**Decision:** No automated path can publish market-sensitive content.  
**Why:** Source correctness, materiality and regulatory context require accountable judgment.  
**Tradeoff:** Editorial latency increases, but unsafe automation cannot silently reach readers.

## ADR-004: idempotent workflow keys

**Decision:** Scheduled ingestion and every distribution destination receive deterministic uniqueness keys.  
**Why:** Cron overlap, retries and network ambiguity must never duplicate articles or messages.

## ADR-005: model-independent quality suite

**Decision:** Evaluate structured outputs and safety invariants independently of a specific model vendor.  
**Why:** Models change; evidence, disclosure and scenario requirements should remain stable and testable.
