import { getChatGPTUser } from "../../../../../chatgpt-auth";
import { correctArticle } from "../../../../../../lib/editorial/repository";
import { isSameOriginWrite, sanitizeEditorialNote } from "../../../../../../lib/security/request";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!isSameOriginWrite(request.url, request.headers.get("origin"))) return Response.json({ error: "Invalid origin" }, { status: 403 });
  if (Number(request.headers.get("content-length") ?? 0) > 120_000) return Response.json({ error: "Correction payload is too large" }, { status: 413 });
  const body = await request.json().catch(() => null) as { title?: string; dek?: string; body?: string; reason?: string } | null;
  const reason = sanitizeEditorialNote(body?.reason);
  if (!body?.title || body.title.length > 120 || !body.dek || body.dek.length > 260 || !body.body || body.body.length > 100_000 || !reason) return Response.json({ error: "Valid title, dek, body and correction reason are required" }, { status: 400 });
  try {
    await correctArticle({ articleId: (await params).id, actorEmail: user.email, versionId: crypto.randomUUID(), actionId: crypto.randomUUID(), title: body.title, dek: body.dek, body: body.body, reason });
    return Response.json({ data: { ok: true, status: "review" } }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Correction failed";
    return Response.json({ error: message }, { status: message === "Article not found" ? 404 : 409 });
  }
}
