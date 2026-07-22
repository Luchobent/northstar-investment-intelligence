# Distribution design

Northstar separates publication from distribution. A published article is durable product state; email, RSS and social posts are independent delivery records.

## Channels

- **Web:** automatic only after the editorial publication gate succeeds.
- **Email:** queueable after publication, with one delivery key per edition and audience segment.
- **RSS:** generated from published English articles with canonical URLs.
- **LinkedIn:** manual confirmation remains mandatory in the MVP.

## Duplicate protection

Every delivery has a unique key derived from article, article version, channel and recipient group. Provider retries reuse the same key. A correction creates a new article version and therefore a new, traceable delivery.

## Provider boundary

No email or social provider is connected by default. Provider adapters must accept an already-approved delivery record, return an external message identifier and never modify editorial content.

## Suppression and failure

- Unsubscribed or invalid recipients produce `suppressed`, not repeated failure.
- Transient provider errors retry with bounded backoff.
- Permanent failures remain visible to editors.
- Distribution failure never unpublishes the web article.
