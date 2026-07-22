export function GET() {
  return Response.json({ status: "ok", service: "northstar-web", version: "0.2.0", checks: { web: "ok", editorialMode: "demonstration" } }, {
    headers: { "Cache-Control": "no-store" },
  });
}
