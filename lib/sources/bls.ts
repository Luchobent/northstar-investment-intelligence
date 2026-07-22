import { fetchWithPolicy } from "./fetch-policy.ts";
import { sourceRegistry } from "./registry.ts";

export interface BlsObservation { seriesId: string; year: number; period: string; periodName: string; value: number; preliminary: boolean; }

export async function fetchBlsSeries(seriesIds: string[], options: { startYear?: number; endYear?: number; registrationKey?: string; fetcher?: typeof fetch } = {}) {
  if (seriesIds.length < 1 || seriesIds.length > 50) throw new RangeError("BLS requests support 1 to 50 series IDs");
  if (seriesIds.some((id) => !/^[A-Z0-9_#-]+$/.test(id))) throw new TypeError("BLS series IDs must use uppercase letters, numbers, underscore, dash or hash");
  const body: Record<string, unknown> = { seriesid: seriesIds };
  if (options.startYear !== undefined || options.endYear !== undefined) {
    if (!options.startYear || !options.endYear || options.endYear < options.startYear || options.endYear - options.startYear > 19) throw new RangeError("BLS year range must be complete and no longer than 20 years");
    body.startyear = String(options.startYear); body.endyear = String(options.endYear);
  }
  if (options.registrationKey) body.registrationkey = options.registrationKey;
  const source = sourceRegistry.bls;
  const response = await fetchWithPolicy(source.baseUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }, source, options.fetcher);
  const payload = await response.json() as { status: string; message?: string[]; Results?: { series?: Array<{ seriesID: string; data: Array<{ year: string; period: string; periodName: string; value: string; footnotes?: Array<{ code?: string }> }> }> } };
  if (payload.status !== "REQUEST_SUCCEEDED") throw new Error(`BLS request failed: ${(payload.message ?? []).join("; ") || payload.status}`);
  return (payload.Results?.series ?? []).flatMap((series) => series.data.map((item) => ({ seriesId: series.seriesID, year: Number(item.year), period: item.period, periodName: item.periodName, value: Number(item.value), preliminary: (item.footnotes ?? []).some((note) => note.code === "P") } satisfies BlsObservation)));
}
