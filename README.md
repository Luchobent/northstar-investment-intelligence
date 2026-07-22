# Northstar Investment Intelligence

Northstar is an evidence-led investment newspaper for the United States. It turns primary sources, company filings and market data into concise executive briefings while keeping every material claim traceable.

![Northstar Investment Intelligence product preview](public/og.png)

> Status: public portfolio MVP with protected identity-aware workspaces. Commercial production remains intentionally blocked until legal identity, licensed data and operational prerequisites are supplied.

[Live portfolio demo](https://northstar-investment-brief.luchobent.chatgpt.site) · [GitHub repository](https://github.com/Luchobent/northstar-investment-intelligence)

## Product principles

1. Evidence before opinion: material claims link to their source and retrieval time.
2. Deterministic numbers: language models explain calculations; they do not invent them.
3. Human publication gate: AI drafts, a human approves.
4. Graceful degradation: the last verified edition remains available when upstream services fail.
5. Bounded cost: every external operation is metered against a daily budget.
6. Idempotent workflows: retries never create duplicate articles or distributions.

## Initial coverage

- US equities and SEC filings
- Federal Reserve, Treasury, BLS and BEA macroeconomic releases
- US rates, dollar, commodities and major crypto assets
- Miami and Florida real estate as a specialist vertical
- English-first publishing, with an optional Spanish edition for US Hispanic investors

## Architecture

```text
Official sources / filings / licensed feeds
                │
                ▼
        Ingestion + hashing
                │
                ▼
       Deduplication + queue
                │
       ┌────────┼────────┐
       ▼        ▼        ▼
    Analyze   Verify   Translate
       └────────┼────────┘
                ▼
        Human review gate
                │
                ▼
     Publish → cache → distribute
```

The website never waits for a live AI request. Published articles are served from durable storage and cache. Background jobs use leases, idempotency keys, exponential backoff and a dead-letter state.

## Data model

- `sources`: provenance and trust policy for each publisher or official agency.
- `source_items`: immutable ingested material, deduplicated by content hash.
- `articles`: multilingual editorial output, model provenance and cost.
- `article_evidence`: claim-to-source traceability.
- `scenarios`: bull, base and bear cases with explicit probabilities.
- `jobs`: resumable background workflow state.
- `usage_ledger`: cost and capacity accounting.
- `article_versions`: immutable correction snapshots with actor, reason and timestamp.
- `watchlist_items`: identity-owned investor monitoring preferences.

The product also exposes authenticated safe CSV export, a bilingual edition, RSS and read-only article APIs. Formula-like CSV values are neutralized before spreadsheet download.

## Publication policy

An article cannot be published unless it has at least two independent sources, at least one primary or official source, confidence of 70 or higher, zero unresolved material claims and explicit human approval.

Northstar provides educational information, not individualized investment advice. Market prices shown in the demonstration may be delayed or illustrative until a licensed data provider is connected.

## Local development

Requires Node.js 22.13 or later.

```bash
npm install
npm run dev
```

The protected editorial control room is available at `/editor` through Sign in with ChatGPT. Public article APIs are under `/api/v1/articles`; editorial write endpoints always verify identity server-side.

The review workspace supports attributed state transitions and corrections with immutable prior versions. API pagination and filtering are documented in `docs/API.md`. A sanitized example payload is available in `sample-data/articles.json`.

Copy `.env.example` to a local `.env` only when testing source connectors. Replace the placeholder SEC identity with a real monitored contact address before enabling EDGAR ingestion.

Generate database migrations after schema changes:

```bash
npm run db:generate
```

## Sprint outcome

- Day 1: product direction, premium editorial interface and private deployment.
- Day 2: durable schema, evidence model, queue invariants and article pages.
- Day 3: source ingestion and deterministic deduplication.
- Day 4: AI analysis, claim verification and editorial review room.
- Day 5: watchlists, scenario engine, bilingual output and alerts.
- Day 6: scheduled briefing, newsletter and operational dashboard.
- Day 7: production hardening, demonstration video, GitHub and LinkedIn launch.

Launch materials are in `docs/DEMO_SCRIPT.md`, `docs/LINKEDIN_DRAFT.md` and `docs/LAUNCH_PLAN.md`. The `/pricing` route contains a commercial hypothesis only; no checkout or promise of availability is active.

The exact owner-only steps for GitHub, identity, providers and public launch are kept in `docs/OWNER_CHECKLIST.md`. The repository intentionally uses a no-license notice: the code is visible for portfolio evaluation, but reuse is not granted automatically.

For a recruiter or technical interviewer, start with `/case-study`, then open the protected `/evaluations` and `/operations` surfaces. Architectural decisions, threat analysis and concise interview answers are documented in `docs/ARCHITECTURE_DECISIONS.md`, `docs/THREAT_MODEL.md` and `docs/INTERVIEW_BRIEF.md`.
