import Link from "next/link";
import { requireChatGPTUser } from "../chatgpt-auth";
import { demoArticles } from "../../lib/editorial/demo-content";
import { dueSourceJobs } from "../../lib/operations/scheduler";
import { listEditorialQueue, recentIngestionRuns } from "../../lib/editorial/repository";
import "./editor.css";
import "./review-link.css";

export const dynamic = "force-dynamic";

export default async function EditorPage() {
  const user = await requireChatGPTUser("/editor");
  let queue: Awaited<ReturnType<typeof listEditorialQueue>> = []; let runs: Awaited<ReturnType<typeof recentIngestionRuns>> = []; let database = "connected";
  try { [queue, runs] = await Promise.all([listEditorialQueue(), recentIngestionRuns()]); } catch { database = "awaiting migration"; }
  const scheduled = dueSourceJobs(new Date());
  const displayQueue = queue.length ? queue.map((article) => ({ id: article.id, section: article.section, title: article.title, status: article.status, confidence: article.confidence, updated: article.updatedAt.toISOString() })) : demoArticles.map((article) => ({ id: article.slug, section: article.section, title: article.title, status: "demonstration", confidence: article.confidence, updated: article.updated }));
  return <main className="editorPage"><header><Link href="/">NORTHSTAR</Link><span>EDITORIAL CONTROL ROOM</span><div><small>{user.displayName}</small><a href="/signout-with-chatgpt?return_to=/">Sign out</a></div></header>
    <section className="editorHero"><div><span>OPERATIONS · US EDITION</span><h1>Good morning,<br/>{user.displayName.split(" ")[0]}.</h1><p>The system prepares evidence. You decide what earns publication.</p></div><aside><div><small>SYSTEM</small><b className="healthy">Operational</b></div><div><small>DATABASE</small><b>{database}</b></div><div><small>AUTOPUBLISH</small><b>Disabled</b></div></aside></section>
    <section className="metricRow"><div><b>{displayQueue.length}</b><span>Items in editorial view</span></div><div><b>{scheduled.filter((job) => job.status === "ready").length}</b><span>Sources ready</span></div><div><b>{runs.filter((run) => run.status === "failed").length}</b><span>Recent source failures</span></div><div><b>$0.00</b><span>AI spend today</span></div></section>
    <section className="editorGrid"><div className="queue"><div className="editorTitle"><span>REVIEW QUEUE</span><h2>Stories requiring judgment</h2></div>{displayQueue.map((article) => <article key={article.id}><div><span>{article.section}</span><em>{article.status}</em></div><h3>{article.title}</h3><footer><span>Confidence <b>{article.confidence}%</b></span><span>{article.updated}</span>{article.status === "demonstration" ? <button disabled>Demo preview</button> : <Link className="reviewLink" href={`/editor/articles/${article.id}`}>Open review</Link>}</footer></article>)}</div>
      <aside className="sourceRail"><div className="editorTitle"><span>SOURCE RUNS</span><h2>Ingestion readiness</h2></div>{scheduled.map((job) => <div className="sourceStatus" key={job.sourceId}><i className={job.status}/><div><b>{job.sourceId}</b><small>{job.status === "ready" ? "Ready for next window" : job.reason}</small></div><span>{job.cadence}</span></div>)}<div className="safety"><b>Safety state</b><p>Source jobs may ingest and prepare drafts. Publishing and LinkedIn distribution remain human-controlled.</p></div></aside>
    </section><footer className="editorFooter"><Link href="/operations">Operations</Link><Link href="/evaluations">AI evaluations</Link><Link href="/methodology">Methodology</Link><a href="/api/editor/export/articles.csv">Export safe CSV</a><span>Every action is attributable and durable.</span></footer></main>;
}
