import { getDemoArticle } from "../../../../../lib/editorial/demo-content";
import { apiError, publicApiHeaders, requestId } from "../../../../../lib/api/response";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const id=requestId(request);
  const article = getDemoArticle((await params).slug);
  if (!article) return apiError("ARTICLE_NOT_FOUND","The requested article does not exist.",404,id);
  return Response.json({ data: article, meta: { edition: "US", mode: "demonstration" } }, {
    headers: publicApiHeaders(id,{ "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600" }),
  });
}
