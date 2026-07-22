# Read-only article API

`GET /api/v1/articles` returns the US demonstration edition. Supported query parameters:

- `limit`: 1–50, default 20.
- `cursor`: numeric cursor returned as `meta.nextCursor`.
- `section`: `US MACRO`, `US EQUITIES` or `MIAMI REAL ESTATE` (URL-encoded).

Responses include shared-cache policy, an ETag, content-type hardening and permissive CORS for read-only portfolio integrations. Invalid parameters fail with HTTP 400. Article detail is available at `GET /api/v1/articles/:slug`.

The current dataset is explicitly marked `demonstration`. A production API should add contractual data entitlements, consumer keys, quotas and versioned deprecation policy before live licensed data is exposed.
