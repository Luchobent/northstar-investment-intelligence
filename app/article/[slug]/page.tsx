import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDemoArticle } from "../../../lib/editorial/demo-content";
import "./article.css";

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const article=getDemoArticle((await params).slug);if(!article)return {title:"Article not found · Northstar"};return {title:`${article.title} · Northstar`,description:article.dek,alternates:{canonical:`/article/${article.slug}`},openGraph:{title:article.title,description:article.dek,type:"article"}};}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = getDemoArticle((await params).slug);
  if (!article) notFound();
  const structuredData={"@context":"https://schema.org","@type":"NewsArticle",headline:article.title,description:article.dek,inLanguage:"en-US",isAccessibleForFree:true,publisher:{"@type":"Organization",name:"Northstar Investment Intelligence"},citation:article.evidence.map((source)=>source.url),about:[article.section,"Investment research"],dateModified:"2026-07-22T00:00:00Z"};
  return <main className="articlePage"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}}/>
    <header className="articleHeader"><Link href="/" className="articleBrand">NORTHSTAR</Link><nav><Link href="/">Today</Link><a href="#evidence">Evidence</a><a href="#scenarios">Scenarios</a></nav><span>US EDITION</span></header>
    <article>
      <div className="articleKicker">{article.section} · NORTHSTAR RESEARCH</div><h1>{article.title}</h1><p className="articleDek">{article.dek}</p>
      <div className="articleMeta"><span>{article.updated}</span><span>{article.readTime} read</span><span>Human review required</span></div>
      <section className="thesis"><span>CORE THESIS</span><p>{article.thesis}</p><div><small>SIGNAL</small><b>{article.signal}</b><small>CONFIDENCE</small><b>{article.confidence}%</b></div></section>
      <div className="articleGrid"><div className="articleBody">{article.paragraphs.map((paragraph, index) => <p key={paragraph}>{index === 0 && <strong className="dropcap">{paragraph[0]}</strong>}{index === 0 ? paragraph.slice(1) : paragraph}</p>)}</div><aside><div className="prototype"><b>Prototype disclosure</b><p>This edition demonstrates the editorial structure. Values and conclusions must be refreshed through the production pipeline before external publication.</p></div><h3>Editorial standard</h3><ul><li>Primary sources retained</li><li>Material claims traceable</li><li>Calculations deterministic</li><li>Human approval required</li></ul></aside></div>
      <section className="evidenceSection" id="evidence"><div className="sectionLabel">EVIDENCE LEDGER</div><h2>Every material claim should be traceable.</h2><p>The production record stores retrieval time, content hash and the exact claim supported by each source.</p><div className="sourceList">{article.evidence.map((source, index) => <a href={source.url} target="_blank" rel="noreferrer" key={source.url}><span>{String(index + 1).padStart(2, "0")}</span><div><b>{source.name}</b><small>{source.organization} · Retrieved {source.retrieved}</small></div><em>{source.type} ↗</em></a>)}</div></section>
      <section className="articleScenarios" id="scenarios"><div className="sectionLabel">SCENARIO MAP</div><h2>Prepare for outcomes, not predictions.</h2><div className="scenarioRow">{article.scenarios.map((scenario) => <div key={scenario.kind}><header><span>{scenario.kind} case</span><b>{scenario.probability}%</b></header><h3>{scenario.thesis}</h3><small>CONFIRMATION TRIGGER</small><p>{scenario.trigger}</p></div>)}</div></section>
      <section className="disclosures"><h3>Disclosures and limitations</h3>{article.disclosures.map((item) => <p key={item}>{item}</p>)}</section>
    </article><footer className="articleFooter"><Link href="/">← Back to today’s briefing</Link><span>Independent intelligence. Every claim traceable.</span></footer>
  </main>;
}
