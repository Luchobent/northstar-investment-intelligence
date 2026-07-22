# Official US source connectors

Northstar begins with sources that can prove facts, not maximize headline volume.

## SEC EDGAR

- Endpoint: `data.sec.gov/submissions/CIK##########.json`
- Purpose: recent company filings and filing metadata.
- Identity: every request sends a descriptive product and contact email in `User-Agent`.
- Rate policy: Northstar targets no more than 8 requests per second, below the SEC's published ceiling of 10 requests per second.
- Cache: submission payloads are cached and refreshed conditionally; filings are immutable once content-hashed.

## Bureau of Labor Statistics

- Endpoint: Public Data API v2.
- Purpose: CPI, labor-market, wage and other approved BLS series.
- Batching: up to 50 series per registered request; Northstar batches series to reduce traffic.
- Validation: uppercase series IDs only, bounded year ranges and numeric observation parsing.
- Credentials: the registration key is optional for the initial connector and is never committed.

## Federal Reserve

- Endpoints: official press-release and monetary-policy RSS feeds.
- Purpose: FOMC communication, policy releases and Board announcements.
- Polling: at most once per minute per feed, with conditional requests planned through ETag and Last-Modified metadata.

## Shared reliability policy

- Abort slow requests using a per-source timeout.
- Retry only transient statuses with exponential backoff and `Retry-After` support.
- Fail fast on permanent 4xx errors.
- Convert content to a canonical URL and stable SHA-256 fingerprint before enqueueing analysis.
- Keep source fetching outside public page requests.
- Record status, latency and retrieval time for every run.

Official documentation checked on July 22, 2026:

- SEC Developer Resources: https://www.sec.gov/about/developer-resources
- BLS API v2 signatures: https://www.bls.gov/developers/api_signature_v2.htm
- Federal Reserve RSS feeds: https://www.federalreserve.gov/feeds/feeds.htm
