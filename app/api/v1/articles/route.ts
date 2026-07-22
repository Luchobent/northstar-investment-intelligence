import { demoArticles } from "../../../../lib/editorial/demo-content";
import { paginate, parseBoundedLimit, parseOffsetCursor } from "../../../../lib/api/pagination";
import { apiError, publicApiHeaders, requestId } from "../../../../lib/api/response";

const etag = '"northstar-articles-demo-v2"';
const sections = new Set(["US MACRO", "US EQUITIES", "MIAMI REAL ESTATE"]);

export function GET(request: Request) {
  const id=requestId(request);
  if (request.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers: publicApiHeaders(id,{ ETag: etag }) });
  const url = new URL(request.url); const limit = parseBoundedLimit(url.searchParams.get("limit")); const offset = parseOffsetCursor(url.searchParams.get("cursor")); const section = url.searchParams.get("section");
  if (limit === null || offset === null || (section && !sections.has(section))) return apiError("INVALID_QUERY","Use limit 1-50, a numeric cursor and a supported section.",400,id);
  const source = section ? demoArticles.filter((article) => article.section === section) : demoArticles;
  const articles = source.map(({ paragraphs, disclosures, ...article }) => ({
    ...article,
    evidenceCount: article.evidence.length,
    paragraphCount: paragraphs.length,
    hasDisclosures: disclosures.length > 0,
  }));
  const page = paginate(articles, offset, limit);
  return Response.json({ data: page.data, meta: { edition: "US", language: "en", count: page.data.length, total: articles.length, nextCursor: page.nextCursor, mode: "demonstration" } }, {
    headers: publicApiHeaders(id,{ "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600", ETag: etag }),
  });
}
export function OPTIONS(request:Request){const id=requestId(request);return new Response(null,{status:204,headers:publicApiHeaders(id,{"Access-Control-Allow-Methods":"GET, OPTIONS","Access-Control-Allow-Headers":"If-None-Match, X-Request-Id","Access-Control-Max-Age":"86400"})});}
