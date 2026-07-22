import { publicApiHeaders, requestId } from "../../../lib/api/response";
export function GET(request:Request) { const id=requestId(request);
  return Response.json({ status: "ok", service: "northstar-web", version: "0.4.0", timestamp:new Date().toISOString(), checks: { web: "ok", editorialMode: "demonstration", autopublish:"disabled" } }, {
    headers: publicApiHeaders(id,{ "Cache-Control": "no-store" }),
  });
}
