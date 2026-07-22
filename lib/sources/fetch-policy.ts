export interface FetchPolicy {
  timeoutMs: number;
  maxRetries: number;
  retryBaseMs?: number;
  headers?: Record<string, string>;
}

export class UpstreamError extends Error {
  readonly status: number;
  readonly retryable: boolean;
  constructor(status: number, message: string, retryable: boolean) { super(message); this.name = "UpstreamError"; this.status = status; this.retryable = retryable; }
}

const retryableStatus = (status: number) => status === 408 || status === 425 || status === 429 || status >= 500;

export async function fetchWithPolicy(url: string, init: RequestInit, policy: FetchPolicy, fetcher: typeof fetch = fetch, wait: (ms: number) => Promise<void> = (ms) => new Promise((resolve) => setTimeout(resolve, ms))) {
  let lastError: unknown;
  for (let attempt = 0; attempt <= policy.maxRetries; attempt++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), policy.timeoutMs);
    try {
      const response = await fetcher(url, { ...init, headers: { Accept: "application/json, application/xml, text/xml;q=0.9", ...policy.headers, ...init.headers }, signal: controller.signal });
      if (response.ok) return response;
      const error = new UpstreamError(response.status, `Upstream returned ${response.status}`, retryableStatus(response.status));
      if (!error.retryable || attempt === policy.maxRetries) throw error;
      lastError = error;
      const retryAfter = Number(response.headers.get("retry-after"));
      await wait(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1_000 : (policy.retryBaseMs ?? 500) * 2 ** attempt);
    } catch (error) {
      if (error instanceof UpstreamError && !error.retryable) throw error;
      lastError = error;
      if (attempt === policy.maxRetries) break;
      await wait((policy.retryBaseMs ?? 500) * 2 ** attempt);
    } finally { clearTimeout(timeout); }
  }
  throw lastError instanceof Error ? lastError : new Error("Upstream request failed");
}
