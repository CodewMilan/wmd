import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { buildSnapshot } from "./snapshot.ts";

const here = dirname(fileURLToPath(import.meta.url));
const indexHtmlPath = join(here, "public", "index.html");

/**
 * A tiny read-only dashboard server. It never mutates run state; it only reads
 * the same disk files (cursor, progress, queue, run log) the crew writes, so it
 * is safe to run alongside a live overnight run.
 */
export function startDashboard(port: number): Promise<{ port: number; close: () => void }> {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://localhost");
      if (url.pathname === "/api/state") {
        const snapshot = await buildSnapshot();
        res.writeHead(200, {
          "content-type": "application/json",
          "cache-control": "no-store",
        });
        res.end(JSON.stringify(snapshot));
        return;
      }
      if (url.pathname === "/" || url.pathname === "/index.html") {
        const html = await readFile(indexHtmlPath, "utf8");
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        res.end(html);
        return;
      }
      res.writeHead(404, { "content-type": "text/plain" });
      res.end("not found");
    } catch (error) {
      res.writeHead(500, { "content-type": "text/plain" });
      res.end(`dashboard error: ${error instanceof Error ? error.message : String(error)}`);
    }
  });

  return new Promise((resolve) => {
    server.listen(port, () => {
      const addr = server.address();
      const actual = typeof addr === "object" && addr ? addr.port : port;
      resolve({ port: actual, close: () => server.close() });
    });
  });
}
