import { demoArticles } from "../../lib/editorial/demo-content";
import { renderRssFeed } from "../../lib/publishing/rss";

export function GET(request: Request) {
  const baseUrl = new URL(request.url).origin;
  return new Response(renderRssFeed({ baseUrl, title: "Northstar Investment Intelligence", description: "Evidence-led investment intelligence for the United States.", articles: demoArticles }), { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=900, stale-while-revalidate=3600" } });
}
