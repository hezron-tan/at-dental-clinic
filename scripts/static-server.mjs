import { createServer } from 'node:http';
import { existsSync, statSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(fileURLToPath(new URL('..', import.meta.url)), 'dist');
const port = Number(process.env.PORT || 4173);

if (!existsSync(dist)) {
  console.error('dist/ not found. Run: npm run build:site');
  process.exit(1);
}

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.yml': 'text/yaml; charset=utf-8',
  '.yaml': 'text/yaml; charset=utf-8'
};

/**
 * Resolves a URL pathname to a file under dist/ (supports /admin → /admin/index.html).
 * @param {string} pathname
 * @returns {string | null}
 */
function resolveFile(pathname) {
  let path = pathname.split('?')[0];
  if (path.endsWith('/')) path += 'index.html';

  let filePath = join(dist, path);
  if (existsSync(filePath) && statSync(filePath).isFile()) {
    return filePath;
  }

  // /admin → /admin/index.html
  if (!extname(path)) {
    const asIndex = join(dist, path, 'index.html');
    if (existsSync(asIndex) && statSync(asIndex).isFile()) {
      return asIndex;
    }
  }

  return null;
}

const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url || '/', 'http://localhost').pathname);
    const filePath = resolveFile(pathname);
    if (!filePath) {
      res.writeHead(404).end('Not found');
      return;
    }
    const data = await readFile(filePath);
    res.writeHead(200, { 'Content-Type': mime[extname(filePath)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404).end('Not found');
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Static server (dist/) at http://127.0.0.1:${port}`);
  console.log(`CMS admin: http://127.0.0.1:${port}/admin`);
});
