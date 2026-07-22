# Threat model

## Protected assets

- Editorial decisions and unpublished drafts.
- User-owned watchlists and identity headers.
- Source provenance, correction history and cost ledger.
- Source-provider credentials and future licensed data.

## Principal threats and controls

| Threat | Current control |
|---|---|
| Unauthorized editorial write | Server-side SIWC identity check and owner-only deployment |
| Cross-site write | Same-origin validation on mutations |
| Spreadsheet formula injection | CSV cells are neutralized and quoted |
| Prompt injection from sources | Source text is data; publication requires deterministic checks and human review |
| Duplicate jobs or delivery | Unique idempotency keys and bounded retries |
| Upstream outage | Timeouts, exponential backoff, circuit-state policy and last-approved content |
| Cost exhaustion | Usage ledger and fail-closed daily budget gate |
| Oversized payload | Explicit request and field limits |
| Audit erasure | Immutable correction snapshots and append-only editorial actions |

## Known pre-publication gaps

External authorization, legal identity, production secrets, licensed-data entitlements, abuse quotas, backup restoration tests and a monitored vulnerability channel must be completed before public operation.
