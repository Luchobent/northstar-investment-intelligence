# Data governance

## Classification

| Class | Examples | Handling |
|---|---|---|
| Public source | Official releases, public filings | Store provenance and retrieval time; obey source terms |
| Licensed | Real-time prices, paid research | Do not ingest until contractual entitlements exist |
| Internal editorial | Drafts, notes, prompt evaluations | Owner-only; retain for audit and quality improvement |
| User private | Watchlists, alert thresholds, identity email | Owner-scoped queries; never include in public exports |
| Secret | Provider keys, source credentials | Runtime secret store only; never repository or logs |

## Retention hypotheses

- Published articles and correction history: durable editorial record.
- Source snapshots supporting published claims: retain for the life of the article, subject to license.
- Rejected drafts: 90 days unless needed for incident investigation.
- Job payloads and operational logs: 30 days after successful completion; dead letters until resolved.
- Watchlists: until user deletion or account closure, with a future documented deletion SLA.

These periods require legal and contractual validation before production.

## Access principles

Least privilege, server-side ownership checks, no secrets in source, no licensed data in demonstration exports and no personal data in analytics events. Backup copies must inherit the same access and deletion policy.
