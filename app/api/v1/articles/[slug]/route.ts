import { getDemoArticle } from "../../../../../lib/editorial/demo-content";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const article = getDemoArticle((await params).slug);
  if (!article) return Response.json({ error: { code: "ARTICLE_NOT_FOUND", message: "The requested article does not exist." } }, { status: 404 });
  return Response.json({ data: article, meta: { edition: "US", mode: "demonstration" } }, {
    headers: { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600", "X-Content-Type-Options": "nosniff", "Access-Control-Allow-Origin": "*" },
  });
}
