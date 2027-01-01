import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const types = {
  js: 'text/javascript',
  css: 'text/css',
  html: 'text/html',
  woff2: 'font/woff2',
  png: 'image/png',
  svg: 'image/svg+xml'
};
export const staticServer = () => createServer(async (req, res) => {
  const file = req.url.split('?')[0].replace(/^\/$/, '/index.html');
  if (file === "/healthz" && req.method === "GET") {
    res.writeHead(204, { "Cache-Control": "no-store" });
    res.end();
    return;
  }
  try {
    if (!/^\/(index\.html|game\.js|style\.css|(?:src|assets)\/[\w.-]+)$/.test(file)) throw Error();
    const data = await readFile(new URL('..' + file, import.meta.url));
    res.writeHead(200, {
      'Content-Type': types[file.split('.').pop()] || 'text/plain'
    });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('Missing asset');
  }
});
