import { demoArticles } from "../../../../lib/editorial/demo-content";
import { paginate, parseBoundedLimit, parseOffsetCursor } from "../../../../lib/api/pagination";

const etag = '"northstar-articles-demo-v2"';
const sections = new Set(["US MACRO", "US EQUITIES", "MIAMI REAL ESTATE"]);

export function GET(request: Request) {
  if (request.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers: { ETag: etag } });
  const url = new URL(request.url); const limit = parseBoundedLimit(url.searchParams.get("limit")); const offset = parseOffsetCursor(url.searchParams.get("cursor")); const section = url.searchParams.get("section");
  if (limit === null || offset === null || (section && !sections.has(section))) return Response.json({ error: { code: "INVALID_QUERY", message: "Use limit 1-50, a numeric cursor and a supported section." } }, { status: 400 });
  const source = section ? demoArticles.filter((article) => article.section === section) : demoArticles;
  const articles = source.map(({ paragraphs, disclosures, ...article }) => ({
    ...article,
    evidenceCount: article.evidence.length,
    paragraphCount: paragraphs.length,
    hasDisclosures: disclosures.length > 0,
  }));
  const page = paginate(articles, offset, limit);
  return Response.json({ data: page.data, meta: { edition: "US", language: "en", count: page.data.length, total: articles.length, nextCursor: page.nextCursor, mode: "demonstration" } }, {
    headers: { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600", ETag: etag, "X-Content-Type-Options": "nosniff", "Access-Control-Allow-Origin": "*" },
  });
}
