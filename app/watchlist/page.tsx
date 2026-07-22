import Link from "next/link";
import { requireChatGPTUser } from "../chatgpt-auth";
import { listWatchlist } from "../../lib/editorial/repository";
import { WatchlistClient } from "./WatchlistClient";
import "./watchlist.css";
export const dynamic = "force-dynamic";
export default async function WatchlistPage() { const user = await requireChatGPTUser("/watchlist"); let items: Awaited<ReturnType<typeof listWatchlist>> = []; try { items = await listWatchlist(user.email); } catch { items = []; } return <main className="watchPage"><header><Link href="/">NORTHSTAR</Link><span>PRIVATE WATCHLIST</span><Link href="/brief">Personal brief →</Link></header><section className="watchHero"><span>DECISION DISCIPLINE</span><h1>Watch the thesis,<br/>not only the price.</h1><p>A private workspace for US assets, catalysts and invalidation signals. No automatic trades. No personalized recommendations.</p></section><WatchlistClient initialItems={items}/><footer><Link href="/methodology">Methodology</Link><Link href="/brief">Build daily brief</Link><span>Signed in as {user.email}</span></footer></main>; }
