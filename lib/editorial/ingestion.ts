const TRACKING_PARAMETERS = new Set(["fbclid", "gclid", "mc_cid", "mc_eid", "ref", "source"]);

export function canonicalizeUrl(input: string) {
  const url = new URL(input);
  url.hash = "";
  url.hostname = url.hostname.toLowerCase();
  for (const key of [...url.searchParams.keys()]) {
    if (key.startsWith("utm_") || TRACKING_PARAMETERS.has(key)) url.searchParams.delete(key);
  }
  url.searchParams.sort();
  if (url.pathname !== "/") url.pathname = url.pathname.replace(/\/+$/, "");
  return url.toString();
}

export function normalizeText(input: string) {
  return input.normalize("NFKC").replace(/\s+/g, " ").trim();
}

export async function sha256(input: string) {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function contentFingerprint(input: { canonicalUrl: string; headline: string; body: string }) {
  return sha256([canonicalizeUrl(input.canonicalUrl), normalizeText(input.headline).toLowerCase(), normalizeText(input.body)].join("\n"));
}

export function isAllowedUsSource(input: string, allowlist: string[]) {
  const hostname = new URL(input).hostname.toLowerCase();
  return allowlist.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`));
}
