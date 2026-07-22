import assert from "node:assert/strict";
import test from "node:test";
import { dueSourceJobs, nextRetryAt, scheduleWindowKey } from "../lib/operations/scheduler.ts";
import { canDistribute, deliveryIdempotencyKey } from "../lib/operations/distribution.ts";

test("scheduler creates stable five-minute windows", () => { const a = scheduleWindowKey("fed", "five-minutes", new Date("2026-07-22T12:03:01Z")); const b = scheduleWindowKey("fed", "five-minutes", new Date("2026-07-22T12:04:59Z")); assert.equal(a, b); assert.match(a, /12:00:00/); });
test("missing SEC identity skips only SEC", () => { const jobs = dueSourceJobs(new Date("2026-07-22T12:00:00Z")); assert.equal(jobs.find((job) => job.sourceId === "sec-edgar-submissions")?.status, "skipped"); assert.equal(jobs.filter((job) => job.status === "ready").length, 3); });
test("configured SEC job has a stable idempotency key", () => { const jobs = dueSourceJobs(new Date("2026-07-22T12:00:00Z"), { SEC_CONTACT_IDENTITY: "editor@example.com" }); const sec = jobs.find((job) => job.sourceId === "sec-edgar-submissions"); assert.equal(sec?.status, "ready"); assert.match(sec?.idempotencyKey ?? "", /^ingest:sec-edgar-submissions:/); });
test("retry schedule is bounded", () => assert.equal(nextRetryAt(20, new Date(0)).getTime(), 60 * 60_000));
test("delivery keys are stable and channel-specific", () => { const input = { articleId: "A 1", articleVersion: "V1", channel: "email", recipientKey: "List A" }; assert.equal(deliveryIdempotencyKey(input), deliveryIdempotencyKey(input)); assert.notEqual(deliveryIdempotencyKey(input), deliveryIdempotencyKey({ ...input, channel: "rss" })); });
test("distribution gate fails closed and keeps LinkedIn manual", () => { assert.equal(canDistribute({ articleStatus: "published", humanApproved: true, unresolvedClaims: 0, disclosureCount: 1, channel: "email" }).allowed, true); const linkedIn = canDistribute({ articleStatus: "published", humanApproved: true, unresolvedClaims: 0, disclosureCount: 1, channel: "linkedin" }); assert.equal(linkedIn.allowed, false); assert.match(linkedIn.reasons[0], /manual/); });
