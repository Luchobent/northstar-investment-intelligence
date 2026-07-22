import Link from "next/link";
import "./readiness.css";

const pillars = [
  { name: "Product", score: 94, done: ["Premium briefing", "Evidence and scenarios", "Bilingual edition", "Public recruiter demo", "Watchlist and personal brief"], blocked: ["Pilot retention data"] },
  { name: "Trust", score: 90, done: ["Human publish gate", "Correction history", "AI evaluations", "Protected personal workspaces", "Threat model"], blocked: ["External legal review"] },
  { name: "Platform", score: 92, done: ["Durable workflow", "Idempotent automation", "Operations center", "OpenAPI and preflight", "Passing GitHub CI"], blocked: ["Backup restoration drill"] },
  { name: "Commercial", score: 66, done: ["Pricing hypothesis", "Enterprise path", "Public launch narrative"], blocked: ["Identity and company details", "Billing and customer interviews"] },
];

export default function ReadinessPage() {
  const overall = Math.round(pillars.reduce((sum, item) => sum + item.score, 0) / pillars.length);
  return <main className="readyPage">
    <header><Link href="/case-study">NORTHSTAR</Link><span>LAUNCH READINESS · HONEST SCORECARD</span></header>
    <section className="readyHero">
      <div><span>PUBLIC PORTFOLIO MVP</span><h1>Ready to demonstrate.<br/>Not pretending to be commercial.</h1><p>The recruiter-facing product is public while identity-owned workspaces remain protected. Engineering completeness and commercial readiness are measured separately.</p></div>
      <aside><b>{overall}%</b><span>portfolio readiness</span><small>Not a production certification</small></aside>
    </section>
    <section className="pillarGrid">{pillars.map((pillar) => <article key={pillar.name}>
      <header><h2>{pillar.name}</h2><b>{pillar.score}%</b></header>
      <div className="readyBar"><i style={{ width: `${pillar.score}%` }}/></div>
      <span>COMPLETED</span>{pillar.done.map((item) => <p className="done" key={item}>{item}</p>)}
      <span>REMAINING</span>{pillar.blocked.map((item) => <p className="blocked" key={item}>{item}</p>)}
    </article>)}</section>
    <section className="readyRule"><h2>Commercial go-live rule</h2><p>The portfolio is public. Paid or production financial service remains disabled until legal identity, data rights, production policies and operational ownership are complete.</p></section>
    <footer><Link href="/case-study">Case study</Link><Link href="/transparency">AI transparency</Link><Link href="/pricing">Commercial model</Link></footer>
  </main>;
}
