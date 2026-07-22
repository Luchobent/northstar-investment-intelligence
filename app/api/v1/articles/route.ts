import { demoArticles } from "../../../../lib/editorial/demo-content";

export function GET() {
  const articles = demoArticles.map(({ paragraphs, disclosures, ...article }) => ({
    ...article,
    evidenceCount: article.evidence.length,
    paragraphCount: paragraphs.length,
    hasDisclosures: disclosures.length > 0,
  }));
  return Response.json({ data: articles, meta: { edition: "US", language: "en", count: articles.length, mode: "demonstration" } }, {
    headers: { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600" },
  });
}
