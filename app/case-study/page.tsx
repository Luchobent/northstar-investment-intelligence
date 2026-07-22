import Link from "next/link";
import "./case-study.css";

const decisions = [
  { n: "01", title: "AI never sits on the reader path", text: "Readers receive approved, cached records. Model latency or failure cannot take the newspaper offline." },
  { n: "02", title: "Evidence is a first-class record", text: "Claims, source items, retrieval context and verification state are retained separately from prose." },
  { n: "03", title: "Retries are safe by construction", text: "Scheduled windows, jobs and deliveries use idempotency keys, bounded attempts and dead-letter states." },
  { n: "04", title: "Human judgment remains attributable", text: "Approval, rejection, publication and correction actions record the actor, timestamp and reason." },
];

export default function CaseStudy() {
  return <main className="casePage">
    <header><Link href="/">NORTHSTAR</Link><span>PORTFOLIO CASE STUDY · 7-DAY BUILD</span></header>
    <section className="caseHero"><span>AI · DATA · AUTOMATION · INVESTING</span><h1>Not an AI article.<br/>An editorial system.</h1><p>A production-minded portfolio project for the US investment-information market, designed to demonstrate product judgment, trustworthy automation and a credible path from prototype to enterprise platform.</p></section>
    <section className="caseStats"><article><b>38</b><span>deterministic tests</span></article><article><b>3</b><span>official-source adapters</span></article><article><b>0</b><span>automatic publish paths</span></article><article><b>2</b><span>language editions</span></article></section>
    <section className="caseProblem"><div><span>THE PROBLEM</span><h2>Information is abundant.<br/>Trust is expensive.</h2></div><div><p>Generative AI makes producing financial prose easy. It does not automatically solve provenance, licensing, numerical accuracy, editorial accountability, cost control or reliable distribution.</p><p>Northstar treats those constraints as the product. The interface is the visible layer of a system built around evidence, explicit uncertainty and graceful failure.</p></div></section>
    <section className="caseDecisions"><span>KEY ENGINEERING DECISIONS</span>{decisions.map((item) => <article key={item.n}><b>{item.n}</b><h3>{item.title}</h3><p>{item.text}</p></article>)}</section>
    <section className="caseFlow"><span>DEMONSTRABLE PRODUCT SURFACES</span><div>{["Official-source ingestion", "Deduplication and queues", "AI quality evaluations", "Human review gate", "Corrections and audit", "Watchlist ownership", "Bilingual distribution", "API, RSS and newsletter", "Operations dashboard"].map((item) => <i key={item}>{item}</i>)}</div></section>
    <section className="caseClose"><h2>Built to start a serious conversation.</h2><p>The public portfolio demo shows how I think about AI systems: product value first, explicit risk controls, measurable quality and architecture that grows through evidence rather than hype. Identity-owned workspaces remain sign-in protected.</p><div><Link href="/methodology">Read methodology</Link><Link href="/pricing">See business model</Link></div></section>
    <footer><Link href="/">Product</Link><Link href="/api/openapi">OpenAPI contract</Link><span>Demonstration values may be illustrative or delayed.</span></footer>
  </main>;
}
