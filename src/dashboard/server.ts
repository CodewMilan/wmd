import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { buildSnapshot } from "./snapshot.ts";

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = join(here, "public");
const modulesDir = join(here, "..", "..", "node_modules");

interface StaticFile {
  path: string;
  type: string;
}

const HTML = "text/html; charset=utf-8";
const JS = "text/javascript; charset=utf-8";
const CSS = "text/css; charset=utf-8";
const WOFF2 = "font/woff2";

const gsapFile = (name: string): StaticFile => ({ path: join(modulesDir, "gsap", "dist", name), type: JS });

/**
 * Every URL the dashboard serves, mapped to one fixed file. Requests never touch
 * the filesystem with a path built from the URL, so there is no traversal surface.
 */
const ROUTES: Record<string, StaticFile> = {
  "/": { path: join(publicDir, "landing.html"), type: HTML },
  "/dashboard": { path: join(publicDir, "dashboard.html"), type: HTML },
  "/assets/app.css": { path: join(publicDir, "assets", "app.css"), type: CSS },
  "/assets/ui.js": { path: join(publicDir, "assets", "ui.js"), type: JS },
  "/assets/pipeline.js": { path: join(publicDir, "assets", "pipeline.js"), type: JS },
  "/assets/landing.js": { path: join(publicDir, "assets", "landing.js"), type: JS },
  "/assets/dashboard.js": { path: join(publicDir, "assets", "dashboard.js"), type: JS },
  "/vendor/gsap.js": gsapFile("gsap.min.js"),
  "/vendor/ScrollTrigger.js": gsapFile("ScrollTrigger.min.js"),
  "/vendor/SplitText.js": gsapFile("SplitText.min.js"),
  "/vendor/DrawSVGPlugin.js": gsapFile("DrawSVGPlugin.min.js"),
  "/vendor/MotionPathPlugin.js": gsapFile("MotionPathPlugin.min.js"),
  "/vendor/ScrambleTextPlugin.js": gsapFile("ScrambleTextPlugin.min.js"),
  "/fonts/geist.woff2": {
    path: join(modulesDir, "@fontsource-variable", "geist", "files", "geist-latin-wght-normal.woff2"),
    type: WOFF2,
  },
  "/fonts/geist-mono.woff2": {
    path: join(modulesDir, "@fontsource-variable", "geist-mono", "files", "geist-mono-latin-wght-normal.woff2"),
    type: WOFF2,
  },
  "/fonts/tiny5.woff2": {
    path: join(modulesDir, "@fontsource", "tiny5", "files", "tiny5-latin-400-normal.woff2"),
    type: WOFF2,
  },
};

const ALIASES: Record<string, string> = {
  "/index.html": "/",
  "/dashboard/": "/dashboard",
  "/dashboard.html": "/dashboard",
};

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
      const file = ROUTES[ALIASES[url.pathname] ?? url.pathname];
      if (file) {
        const body = await readFile(file.path);
        res.writeHead(200, {
          "content-type": file.type,
          "cache-control": "no-cache",
          "x-content-type-options": "nosniff",
        });
        res.end(body);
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
