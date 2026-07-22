import { getChatGPTUser } from "../../../../../chatgpt-auth";
import { transitionArticle } from "../../../../../../lib/editorial/repository";
import { isSameOriginWrite, sanitizeEditorialNote } from "../../../../../../lib/security/request";

const actions = new Set(["request_review", "approve", "reject", "publish", "correct"]);

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: { code: "UNAUTHORIZED", message: "Sign in is required." } }, { status: 401 });
  if (!isSameOriginWrite(request.url, request.headers.get("origin"))) return Response.json({ error: { code: "INVALID_ORIGIN", message: "Cross-origin writes are not allowed." } }, { status: 403 });
  if (Number(request.headers.get("content-length") ?? 0) > 10_000) return Response.json({ error: { code: "PAYLOAD_TOO_LARGE", message: "Editorial action payload is too large." } }, { status: 413 });
  const body = await request.json().catch(() => null) as { action?: string; note?: string } | null;
  if (!body?.action || !actions.has(body.action)) return Response.json({ error: { code: "INVALID_ACTION", message: "A supported editorial action is required." } }, { status: 400 });
  try {
    await transitionArticle({ articleId: (await params).id, actorEmail: user.email, actionId: crypto.randomUUID(), action: body.action as "request_review" | "approve" | "reject" | "publish" | "correct", note: sanitizeEditorialNote(body.note) });
    return Response.json({ data: { ok: true, action: body.action, actor: user.email } }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Editorial transition failed";
    return Response.json({ error: { code: "TRANSITION_REJECTED", message } }, { status: message === "Article not found" ? 404 : 409 });
  }
}
