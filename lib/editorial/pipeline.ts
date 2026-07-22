export type JobState = "queued" | "running" | "retrying" | "completed" | "dead";

export interface JobRecord {
  id: string;
  idempotencyKey: string;
  attempts: number;
  maxAttempts: number;
  status: JobState;
  runAfter: number;
  lockedUntil?: number;
  lastError?: string;
}

export interface DailyBudget {
  limitMicros: number;
  spentMicros: number;
  reservedMicros: number;
}

export function canReserveBudget(budget: DailyBudget, estimatedCostMicros: number) {
  return estimatedCostMicros >= 0 && budget.spentMicros + budget.reservedMicros + estimatedCostMicros <= budget.limitMicros;
}

export function retryDelayMs(attempt: number, jitter = 0) {
  const cappedAttempt = Math.max(1, Math.min(attempt, 8));
  return Math.min(15 * 60_000, 2 ** (cappedAttempt - 1) * 5_000) + Math.max(0, jitter);
}

export function markFailed(job: JobRecord, error: string, now = Date.now()): JobRecord {
  const attempts = job.attempts + 1;
  if (attempts >= job.maxAttempts) return { ...job, attempts, status: "dead", lastError: error, lockedUntil: undefined };
  return { ...job, attempts, status: "retrying", lastError: error, runAfter: now + retryDelayMs(attempts), lockedUntil: undefined };
}

export function acquireJob(job: JobRecord, now = Date.now(), leaseMs = 120_000): JobRecord | null {
  if (!["queued", "retrying"].includes(job.status) || job.runAfter > now || (job.lockedUntil && job.lockedUntil > now)) return null;
  return { ...job, status: "running", lockedUntil: now + leaseMs };
}

export function validateScenarioProbabilities(probabilities: number[]) {
  return probabilities.length === 3 && probabilities.every((value) => Number.isInteger(value) && value >= 0 && value <= 100) && probabilities.reduce((sum, value) => sum + value, 0) === 100;
}

export function publicationGate(input: { sourceCount: number; officialSourceCount: number; confidence: number; unresolvedClaims: number; humanApproved: boolean }) {
  const reasons: string[] = [];
  if (input.sourceCount < 2) reasons.push("At least two independent sources are required.");
  if (input.officialSourceCount < 1) reasons.push("At least one primary or official source is required.");
  if (input.confidence < 70) reasons.push("Confidence must be 70 or higher.");
  if (input.unresolvedClaims > 0) reasons.push("All material claims must be resolved.");
  if (!input.humanApproved) reasons.push("Human approval is required.");
  return { publishable: reasons.length === 0, reasons };
}
