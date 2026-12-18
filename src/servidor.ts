
import { createServer } from "node:http";
import { analyze, DEMO } from "./core.ts";
import { paginaHtml } from "./pagina.ts";
export function createAppServer() {
  return createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const json = (code: number, body: unknown) => {
      res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(body));
    };
    try {
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(paginaHtml());
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(200, { ok: true, agente: "ara1741", porta: 17410 });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        json(200, analyze(DEMO as never));
      } else if (req.method === "POST" && url.pathname === "/api/analyze") {
        let body = ""; for await (const chunk of req) body += chunk;
        json(200, analyze(JSON.parse(body)));
      } else json(404, { error: "not found" });
    } catch (e) { json(400, { error: String((e as Error).message ?? e) }); }
  });
}
export function serve(): void {
  createAppServer().listen(17410, "127.0.0.1", () =>
    console.log("ARA 1741 Squash Rally Notebook at http://127.0.0.1:17410"));
}
