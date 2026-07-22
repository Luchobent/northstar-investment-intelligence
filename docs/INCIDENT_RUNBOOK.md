# Incident runbook

## Severity

- **SEV-1:** Unauthorized access, incorrect mass publication, material data leakage or corrupted editorial history.
- **SEV-2:** Publishing unavailable, repeated source corruption, queue dead letters or budget exhaustion.
- **SEV-3:** Isolated source failure, delayed edition or non-critical interface degradation.

## First fifteen minutes

1. Disable scheduled publication and distribution; preserve the last approved edition.
2. Record incident start, observer and affected surfaces.
3. Protect evidence: request IDs, relevant jobs, editorial actions and deployment version.
4. Determine whether identity, private user data, licensed data or published financial claims are affected.
5. Escalate legal or security coordination when required; do not improvise public statements.

## Recovery

- Roll back to the last known-good deployment when code is causal.
- Quarantine a failing source without stopping unrelated ingestion.
- Replay only by original idempotency key and in bounded batches.
- Reconcile article status, delivery records and cost ledger before reopening automation.
- Publish a correction through the versioned workflow when reader-visible content was wrong.

## Closure

Document timeline, root cause, contributing conditions, impact, detection gap and corrective owners. Add at least one regression test. A backup is not considered valid until restoration has been rehearsed in an isolated environment.
