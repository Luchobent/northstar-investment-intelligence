# Northstar operations

## Service objectives

| Objective | Initial target |
|---|---:|
| Cached homepage availability | 99.9% |
| Cached page p95 response | < 500 ms |
| New source-to-review latency | < 15 min |
| Duplicate distribution rate | 0 |
| Untraceable material claims published | 0 |
| Daily AI spend | Configurable hard limit |

These are engineering targets for the MVP, not claims about measured production performance.

## Failure policy

- A source failure is isolated to that source. Other ingestion continues.
- A model failure moves the job into exponential retry with a bounded attempt count.
- A permanently failed job enters `dead`; it is never silently discarded.
- The website serves the last approved edition when ingestion or analysis is degraded.
- Distribution uses a separate idempotency key for each article, channel and edition.
- No article transitions to `published` without the publication gate.

## Capacity path

1. **MVP:** D1, cached reads, bounded background workers and hundreds of source items per day.
2. **Growth:** queue partitions by job type, independent worker concurrency and CDN caching.
3. **Scale:** event log, regional read replicas where justified, licensed market-data streaming and dedicated search infrastructure.

Scaling decisions are triggered by measured queue depth, processing latency, database contention and cache-miss rate—not projected vanity traffic.

## Incident checklist

1. Freeze automated publication while keeping the last edition online.
2. Identify failing source, worker, provider or migration.
3. Confirm jobs retain their idempotency keys before replay.
4. Recover dead-letter jobs in small batches.
5. Reconcile the usage ledger and distribution log.
6. Record root cause and add a regression test.

## Scheduler

The Worker exposes a scheduled-event handler that calculates deterministic time windows and inserts jobs with `INSERT OR IGNORE`. Repeated cron delivery therefore creates at most one ingestion job per source and window. SEC ingestion is skipped until `SEC_CONTACT_IDENTITY` is configured with a real monitored email address; other approved sources continue normally.

Cron activation belongs to the hosting control plane. The code is safe to receive overlapping schedule events, but a production schedule must be enabled and verified separately in the deployment environment.

## Data and licensing

Official public sources may still impose access, attribution and rate-limit requirements. Real-time market data and redistribution usually require a licensed provider. Demonstration values must be labeled illustrative or delayed until contracts and entitlements are in place.
