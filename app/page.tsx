"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import "./product.css";

const stories = [
  { slug: "rates-higher-for-longer", tag: "MACRO", time: "8 min", title: "Rates stay higher for longer. Here is what the market is pricing now.", summary: "The gap between policy guidance and investor expectations is narrowing. We map the assets most exposed to the next two inflation prints.", signal: "Neutral", confidence: 82, sources: 6, tone: "amber" },
  { slug: "ai-infrastructure-second-cycle", tag: "EQUITIES", time: "6 min", title: "AI infrastructure enters its second investment cycle", summary: "Capital is moving from chips toward power, networking and cooling. Five indicators reveal where demand is becoming durable.", signal: "Constructive", confidence: 88, sources: 9, tone: "green" },
  { slug: "miami-inventory-divergence", tag: "MIAMI REAL ESTATE", time: "7 min", title: "Miami inventory is rising—but not evenly", summary: "Condo supply and single-family homes are telling different stories. Our neighborhood lens separates headline risk from local opportunity.", signal: "Selective", confidence: 76, sources: 7, tone: "blue" },
];

const tape = [
  ["S&P 500", "6,284.31", "+0.42%"], ["NASDAQ", "20,884.27", "+0.71%"], ["BTC", "$118,420", "−1.08%"], ["10Y UST", "4.38%", "+3 bps"], ["GOLD", "$3,412", "+0.26%"],
];

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);
  const [briefingMessage, setBriefingMessage] = useState("");
  const visible = useMemo(() => filter === "All" ? stories : stories.filter((story) => story.tag.includes(filter.toUpperCase())), [filter]);
  const selectSection = (section: string) => {
    const mapped = section === "Companies" ? "Equities" : section === "Today" || section === "Markets" ? "All" : section;
    setFilter(mapped);
    requestAnimationFrame(() => document.getElementById("research")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <main>
      <div className="utility"><span>Wednesday, July 22, 2026</span><span>New York · 09:32 ET</span><span className="live"><i /> Markets open</span></div>
      <header className="masthead">
        <button className="menu" aria-label="Open sections" onClick={() => document.getElementById("sections")?.scrollIntoView({ behavior: "smooth" })}>☰</button>
        <a className="brand" href="#top"><b>NORTHSTAR</b><span>INTELLIGENCE FOR DECISIVE INVESTORS</span></a>
        <div className="headerActions"><button className="search" aria-label="Browse research" onClick={() => selectSection("Today")}>⌕</button><button className="subscribe" onClick={() => document.getElementById("newsletter-email")?.focus()}>Start free briefing</button></div>
      </header>
      <nav className="nav" id="sections" aria-label="Sections">{["Today", "Markets", "Companies", "Macro", "Crypto", "Miami"].map((item) => <button className={filter === (item === "Companies" ? "Equities" : item === "Today" || item === "Markets" ? "All" : item) ? "active" : ""} key={item} onClick={() => selectSection(item)}>{item}</button>)}<Link href="/watchlist">Watchlist</Link><Link href="/tools/scenario-lab">Scenario lab</Link></nav>

      <section className="ticker" aria-label="Market ticker">{tape.map(([name, value, move]) => <div key={name}><span>{name}</span><b>{value}</b><em className={move.includes("−") ? "down" : "up"}>{move}</em></div>)}</section>

      <div className="shell" id="top">
        <section className="hero">
          <div className="heroCopy">
            <div className="eyebrow">THE EXECUTIVE BRIEF · JUL 22</div>
            <h1>The signal beneath<br />the market noise.</h1>
            <p className="dek">A five-minute, evidence-led briefing on the forces moving capital today—generated with AI, verified by humans.</p>
            <div className="heroMeta"><span>12 verified sources</span><span>Updated 18 min ago</span><span>5 min read</span></div>
          </div>
          <aside className="briefCard">
            <div className="briefTop"><span>MARKET REGIME</span><b>Risk-on, fragile</b></div>
            <div className="gauge"><span style={{width: "68%"}} /></div>
            <div className="briefGrid"><div><small>RISK APPETITE</small><b>68/100</b></div><div><small>VOLATILITY</small><b>Low ↑</b></div><div><small>LIQUIDITY</small><b>Stable</b></div><div><small>CONVICTION</small><b>Medium</b></div></div>
            <p>Momentum remains positive, but concentrated leadership and rising yields reduce the margin for error.</p>
          </aside>
        </section>

        <section className="pulse">
          <div><span className="number">01</span><p><b>AI capex broadens</b><br/>Networking and power names lead semiconductors.</p></div>
          <div><span className="number">02</span><p><b>Yields test equities</b><br/>The 10-year approaches a key technical level.</p></div>
          <div><span className="number">03</span><p><b>Miami splits</b><br/>Condo inventory diverges from single-family supply.</p></div>
        </section>

        <section className="sectionHead" id="research"><div><span>RESEARCH DESK</span><h2>What matters now</h2></div><div className="filters">{["All", "Equities", "Macro", "Crypto", "Miami"].map((item) => <button className={filter === item ? "active" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div></section>

        <section className="stories" aria-live="polite">{visible.length === 0 ? <div className="emptyStories"><span>{filter.toUpperCase()} DESK</span><h3>No verified briefing is ready yet.</h3><p>Northstar shows an empty state instead of inventing coverage. Add a licensed source and pass the human review gate to publish this section.</p><button onClick={() => setFilter("All")}>View all verified research</button></div> : visible.map((story, index) => <article className="story" key={story.title}>
          <div className={`storyVisual ${story.tone}`}><span>{String(index + 1).padStart(2, "0")}</span><div className="chartLines"><i/><i/><i/><i/></div></div>
          <div className="storyBody"><div className="storyTag"><span>{story.tag}</span><span>{story.time} read</span></div><h3>{story.title}</h3><p>{story.summary}</p>
            <div className="evidence"><span>Signal <b>{story.signal}</b></span><span>Confidence <b>{story.confidence}%</b></span><span>Sources <b>{story.sources}</b></span></div>
            <div className="storyFooter"><Link href={`/article/${story.slug}`}>Read analysis →</Link><button className={saved.includes(story.title) ? "saved" : "bookmark"} onClick={() => setSaved((current) => current.includes(story.title) ? current.filter((x) => x !== story.title) : [...current, story.title])}>{saved.includes(story.title) ? "Saved ✓" : "Save"}</button></div>
          </div>
        </article>)}</section>

        <section className="scenario">
          <div className="scenarioIntro"><span>DECISION ROOM</span><h2>Don’t predict.<br/>Prepare.</h2><p>Every major thesis is tested against three explicit scenarios, catalysts and invalidation signals.</p><Link className="scenarioLink" href="/tools/scenario-lab">Open scenario dashboard</Link></div>
          <div className="scenarioCards">{[["BULL", "25%", "Growth reaccelerates", "+12–16%", "green"], ["BASE", "55%", "Soft landing holds", "+4–7%", "blue"], ["BEAR", "20%", "Inflation returns", "−10–14%", "red"]].map(([label, chance, title, impact, color]) => <div className={`scenarioCard ${color}`} key={label}><div><span>{label} CASE</span><b>{chance}</b></div><h4>{title}</h4><small>12-MONTH EQUITY RANGE</small><strong>{impact}</strong><div className="miniBars"><i/><i/><i/><i/><i/></div></div>)}</div>
        </section>

        <section className="newsletter"><div><span>THE NORTHSTAR BRIEF</span><h2>Clarity before the opening bell.</h2><p>One concise, sourced investment briefing. Weekdays at 7:00 ET.</p></div><form onSubmit={(event) => { event.preventDefault(); setBriefingMessage("Preview confirmed. Email collection stays disabled until consent and delivery infrastructure are connected."); }}><input id="newsletter-email" type="email" required aria-label="Email address" placeholder="you@company.com"/><button>Join the briefing</button><small aria-live="polite">{briefingMessage || "Free for early members. No noise, ever."}</small></form></section>
      </div>
      <footer><a className="brand" href="#top"><b>NORTHSTAR</b></a><p>Independent intelligence. Every claim traceable.</p><div><Link href="/case-study">Case study</Link><Link href="/transparency">AI transparency</Link><Link href="/pricing">Pricing</Link><Link href="/methodology">Methodology</Link><Link href="/methodology#disclosures">Disclosures</Link></div></footer>
    </main>
  );
}
