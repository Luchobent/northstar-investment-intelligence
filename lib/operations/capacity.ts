export function estimateCapacity(input: { requestsPerSecond: number; averageLatencyMs: number; concurrency: number; cacheHitRate: number }) {
  if (input.requestsPerSecond < 0 || input.averageLatencyMs <= 0 || input.concurrency < 1 || input.cacheHitRate < 0 || input.cacheHitRate > 1) throw new RangeError("Invalid capacity input");
  const originRps = input.requestsPerSecond * (1 - input.cacheHitRate);
  const requiredConcurrency = Math.ceil(originRps * input.averageLatencyMs / 1_000);
  return { originRps, requiredConcurrency, headroom: input.concurrency - requiredConcurrency, healthy: requiredConcurrency <= input.concurrency };
}

export function boundedBatch<T>(items: T[], size: number) { if (!Number.isInteger(size) || size < 1 || size > 1_000) throw new RangeError("Batch size must be between 1 and 1000"); const batches: T[][] = []; for (let index = 0; index < items.length; index += size) batches.push(items.slice(index, index + size)); return batches; }
