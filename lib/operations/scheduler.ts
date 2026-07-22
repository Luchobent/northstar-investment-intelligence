import { sourceRegistry, type SourceDefinition } from "../sources/registry.ts";

export type ScheduleCadence = "five-minutes" | "hourly" | "daily";
export interface ScheduledSource { source: SourceDefinition; cadence: ScheduleCadence; requiresConfiguration?: string; }

export const scheduledSources: ScheduledSource[] = [
  { source: sourceRegistry.fedMonetary, cadence: "five-minutes" },
  { source: sourceRegistry.fedAll, cadence: "hourly" },
  { source: sourceRegistry.bls, cadence: "daily" },
  { source: sourceRegistry.sec, cadence: "five-minutes", requiresConfiguration: "SEC_CONTACT_IDENTITY" },
];

const windowSize = { "five-minutes": 5 * 60_000, hourly: 60 * 60_000, daily: 24 * 60 * 60_000 } as const;

export function scheduleWindowKey(sourceId: string, cadence: ScheduleCadence, now = new Date()) {
  const start = Math.floor(now.getTime() / windowSize[cadence]) * windowSize[cadence];
  return `${sourceId}:${new Date(start).toISOString()}`;
}

export function dueSourceJobs(now = new Date(), configuration: Record<string, string | undefined> = {}) {
  return scheduledSources.map(({ source, cadence, requiresConfiguration }) => {
    const windowKey = scheduleWindowKey(source.id, cadence, now);
    if (requiresConfiguration && !configuration[requiresConfiguration]) return { sourceId: source.id, cadence, windowKey, status: "skipped" as const, reason: `Missing ${requiresConfiguration}` };
    return { sourceId: source.id, cadence, windowKey, status: "ready" as const, idempotencyKey: `ingest:${windowKey}` };
  });
}

export function nextRetryAt(attempt: number, now = new Date()) {
  const minutes = Math.min(60, 2 ** Math.max(0, attempt));
  return new Date(now.getTime() + minutes * 60_000);
}
