import { appendFileSync, createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const port = Number(process.argv[2] || 4322);
const root = resolve("dist");
const logPath = resolve("work", "serve-local.log");

function log(message) {
  const line = `[${new Date().toISOString()}] ${message}`;
  console.log(line);
  try {
    appendFileSync(logPath, `${line}\n`);
  } catch {
    // Logging must never take down the local preview server.
  }
}

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function sendFile(response, filePath) {
  response.writeHead(200, {
    "Content-Type": types[extname(filePath).toLowerCase()] || "application/octet-stream",
    "Cache-Control": "no-store",
  });
  const stream = createReadStream(filePath);
  stream.on("error", (error) => {
    log(`stream error for ${filePath}: ${error.message}`);
    if (!response.headersSent) response.writeHead(500);
    response.end("Server error");
  });
  stream.pipe(response);
}

const server = createServer((request, response) => {
  try {
    const url = new URL(request.url || "/", `http://127.0.0.1:${port}`);
    const safePath = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
    let filePath = resolve(join(root, safePath));

    if (!filePath.startsWith(root)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }

    if (existsSync(filePath) && statSync(filePath).isDirectory()) {
      filePath = join(filePath, "index.html");
    }

    if (!existsSync(filePath)) {
      filePath = join(root, "index.html");
    }

    sendFile(response, filePath);
  } catch (error) {
    log(`request error: ${error instanceof Error ? error.message : String(error)}`);
    response.writeHead(500);
    response.end("Server error");
  }
});

server.on("error", (error) => {
  log(`server error: ${error.message}`);
});

process.on("uncaughtException", (error) => {
  log(`uncaught exception: ${error.message}`);
});

process.on("unhandledRejection", (error) => {
  log(`unhandled rejection: ${error instanceof Error ? error.message : String(error)}`);
});

server.listen(port, "127.0.0.1", () => {
  log(`ProfitLine site running at http://127.0.0.1:${port}/ from ${root}`);
});
