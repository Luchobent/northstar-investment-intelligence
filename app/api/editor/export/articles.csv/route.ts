import { getChatGPTUser } from "../../../../chatgpt-auth";
import { listArticlesForExport } from "../../../../../lib/editorial/repository";
import { rowsToCsv } from "../../../../../lib/security/csv";

export async function GET() {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const articles = await listArticlesForExport();
  const csv = rowsToCsv(["id", "slug", "language", "section", "title", "status", "signal", "confidence", "updated_at"], articles.map((item) => [item.id, item.slug, item.language, item.section, item.title, item.status, item.signal, item.confidence, item.updatedAt.toISOString()]));
  return new Response(`\uFEFF${csv}`, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="northstar-articles.csv"', "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
}
