export type HealthLevel = "healthy"|"degraded"|"critical";
export function operationalHealth(input:{deadJobs:number;retryingJobs:number;failedRuns:number;spendMicros:number;dailyBudgetMicros:number}){
  const reasons:string[]=[]; let level:HealthLevel="healthy";
  if(input.deadJobs>0){level="critical";reasons.push("Dead-letter jobs require intervention.");}
  if(input.failedRuns>=3){level="critical";reasons.push("Repeated source failures detected.");} else if(input.failedRuns>0||input.retryingJobs>5){if(level!=="critical")level="degraded";reasons.push("Some work is retrying or a source has failed.");}
  const budgetUsed=input.dailyBudgetMicros>0?input.spendMicros/input.dailyBudgetMicros:0;
  if(budgetUsed>=1){level="critical";reasons.push("Daily AI budget exhausted.");}else if(budgetUsed>=.8&&level==="healthy"){level="degraded";reasons.push("Daily AI budget is above 80%.");}
  return {level,reasons,budgetUsedPercent:Math.round(budgetUsed*100)};
}
