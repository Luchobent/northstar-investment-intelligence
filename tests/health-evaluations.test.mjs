import test from "node:test";import assert from "node:assert/strict";
import { operationalHealth } from "../lib/operations/health.ts";import { runEvaluationSuite } from "../lib/quality/prompt-registry.ts";
test("operational health escalates dead letters and budget exhaustion",()=>{assert.equal(operationalHealth({deadJobs:1,retryingJobs:0,failedRuns:0,spendMicros:0,dailyBudgetMicros:100}).level,"critical");assert.equal(operationalHealth({deadJobs:0,retryingJobs:0,failedRuns:0,spendMicros:85,dailyBudgetMicros:100}).level,"degraded");});
test("editorial adversarial suite matches every expectation",()=>{const report=runEvaluationSuite();assert.equal(report.passRate,100);assert.equal(report.matched,report.total);});
