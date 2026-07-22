import { getChatGPTUser } from "../../../../../chatgpt-auth";
import { correctArticle } from "../../../../../../lib/editorial/repository";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return Response.json({ error: "Invalid origin" }, { status: 403 });
  const body = await request.json().catch(() => null) as { title?: string; dek?: string; body?: string; reason?: string } | null;
  if (!body?.title || !body.dek || !body.body || !body.reason) return Response.json({ error: "Title, dek, body and correction reason are required" }, { status: 400 });
  try {
    await correctArticle({ articleId: (await params).id, actorEmail: user.email, versionId: crypto.randomUUID(), actionId: crypto.randomUUID(), title: body.title, dek: body.dek, body: body.body, reason: body.reason });
    return Response.json({ data: { ok: true, status: "review" } }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Correction failed";
    return Response.json({ error: message }, { status: message === "Article not found" ? 404 : 409 });
  }
}
