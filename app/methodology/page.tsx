import Link from "next/link";
import "./methodology.css";

const stages = [
  ["01", "Ingest", "Collect approved US primary sources and licensed feeds. Normalize URLs and retain immutable source records."],
  ["02", "Deduplicate", "Hash canonical content and cluster related coverage before any model call is made."],
  ["03", "Analyze", "Produce structured drafts with explicit claims, scenarios, uncertainty and model provenance."],
  ["04", "Verify", "Map material claims to evidence. Fail closed when sources, confidence or calculations are insufficient."],
  ["05", "Review", "Require a human editor to approve investment conclusions and disclosures."],
  ["06", "Distribute", "Publish once using channel-specific idempotency keys, cached reads and a durable delivery record."],
];

export default function MethodologyPage() {
  return <main className="methodPage">
    <header><Link href="/">NORTHSTAR</Link><span>METHODOLOGY · US EDITION</span><Link href="/">Return to briefing →</Link></header>
    <section className="methodHero"><div><span>HOW NORTHSTAR WORKS</span><h1>Trust is a system,<br/>not a disclaimer.</h1></div><p>Northstar is designed so that automation increases editorial capacity without weakening provenance, review or operational resilience.</p></section>
    <section className="principles"><div><b>0</b><span>Untraceable material claims allowed</span></div><div><b>100%</b><span>Scenario probability required</span></div><div><b>1+</b><span>Primary or official source per article</span></div><div><b>Human</b><span>Final publication authority</span></div></section>
    <section className="methodSection" id="architecture"><div className="methodTitle"><span>EDITORIAL PIPELINE</span><h2>Built to fail safely.</h2><p>The public website never waits for a live AI request. Each stage is resumable and the latest verified edition remains online during upstream failures.</p></div><div className="stages">{stages.map(([number, title, body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="controlRoom"><div><span>OPERATIONAL CONTROLS</span><h2>Scale without losing control.</h2></div><div className="controls"><article><b>Idempotency</b><p>Retries cannot create duplicate articles, alerts or newsletters.</p></article><article><b>Cost ceiling</b><p>Every model operation reserves budget before execution and records actual usage.</p></article><article><b>Backpressure</b><p>Concurrency limits protect the database and providers when source volume spikes.</p></article><article><b>Dead-letter recovery</b><p>Permanent failures remain visible and replayable instead of disappearing.</p></article><article><b>Cache-first delivery</b><p>Readers receive approved content even when ingestion or AI providers are unavailable.</p></article><article><b>Measured scaling</b><p>Queue depth, latency and cache misses trigger capacity changes—not vanity traffic forecasts.</p></article></div></section>
    <section className="sourcePolicy"><div className="methodTitle"><span>SOURCE HIERARCHY</span><h2>Primary evidence first.</h2></div><ol><li><b>Tier 1</b><span>Federal Reserve, SEC, Treasury, BLS, BEA, Census, FEMA and other US public agencies.</span></li><li><b>Tier 2</b><span>Company filings, investor relations releases and official transcripts.</span></li><li><b>Tier 3</b><span>Licensed market data and reputable reporting used as context, not sole proof.</span></li></ol></section>
    <section className="disclosureBlock" id="disclosures"><span>DISCLOSURES</span><h2>What this prototype is—and is not.</h2><p>Northstar is an engineering and editorial demonstration. Market values may be illustrative or delayed until licensed data is connected. It does not provide individualized investment, legal, tax or appraisal advice. AI may prepare drafts, but it cannot publish material investment conclusions without human approval.</p></section>
    <footer><Link href="/">← Today’s briefing</Link><span>Evidence before opinion.</span></footer>
  </main>;
}
