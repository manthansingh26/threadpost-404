import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, resolve, sep, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MIME_TYPES = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.ico', 'image/x-icon'],
  ['.webmanifest', 'application/manifest+json'],
  ['.woff2', 'font/woff2'],
]);

function safeRequestPath(requestUrl) {
  try {
    const encodedPath = new URL(requestUrl ?? '/', 'http://127.0.0.1').pathname;
    const decodedPath = decodeURIComponent(encodedPath);
    if (decodedPath.includes('\\') || decodedPath.includes('\0')) return null;
    if (decodedPath.split('/').some((segment) => segment === '.' || segment === '..')) return null;
    return decodedPath.startsWith('/') ? decodedPath : `/${decodedPath}`;
  } catch {
    return null;
  }
}

function applyHeaders(response) {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('X-Frame-Options', 'DENY');
  response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'");
}

export function createPreviewServer({
  root = resolve(projectRoot, 'dist'),
  host = process.env.HOST ?? '127.0.0.1',
  port = Number(process.env.PORT ?? 4173),
} = {}) {
  const buildRoot = resolve(root);
  const notFoundFile = resolve(buildRoot, '404.html');

  if (!existsSync(notFoundFile) || !statSync(notFoundFile).isFile()) {
    throw new Error(`Production 404 document was not found at ${notFoundFile}. Run npm run build first.`);
  }

  return createServer((request, response) => {
    applyHeaders(response);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.statusCode = 405;
      response.setHeader('Allow', 'GET, HEAD');
      response.setHeader('Content-Type', 'text/plain; charset=utf-8');
      response.end(request.method === 'HEAD' ? undefined : 'Method not allowed');
      return;
    }

    const pathname = safeRequestPath(request.url);
    const requestedPath = pathname === null ? null : resolve(buildRoot, `.${pathname}`);
    const contained = requestedPath !== null && (requestedPath === buildRoot || requestedPath.startsWith(`${buildRoot}${sep}`));
    let assetPath = contained ? requestedPath : null;

    if (assetPath && existsSync(assetPath) && statSync(assetPath).isDirectory()) {
      assetPath = resolve(assetPath, 'index.html');
    }

    if (!assetPath || !contained || !existsSync(assetPath) || !statSync(assetPath).isFile()) {
      assetPath = notFoundFile;
      response.statusCode = 404;
    } else {
      response.statusCode = 200;
    }

    response.setHeader('Content-Type', MIME_TYPES.get(extname(assetPath).toLocaleLowerCase('en-US')) ?? 'application/octet-stream');
    const relativePath = assetPath.slice(buildRoot.length).split(sep).join('/');
    const cacheControl = assetPath === notFoundFile
      ? 'no-store'
      : relativePath.startsWith('/assets/')
        ? 'public, max-age=31536000, immutable'
        : relativePath.startsWith('/images/')
        ? 'public, max-age=31536000, immutable'
          : extname(assetPath).toLocaleLowerCase('en-US') === '.html'
            ? 'public, max-age=0, must-revalidate'
            : 'public, max-age=300';
    response.setHeader('Cache-Control', cacheControl);
    response.setHeader('Content-Length', String(statSync(assetPath).size));
    if (request.method === 'HEAD') {
      response.end();
      return;
    }

    const stream = createReadStream(assetPath);
    stream.on('error', () => {
      if (!response.headersSent) {
        response.statusCode = 500;
        response.setHeader('Content-Type', 'text/plain; charset=utf-8');
      }
      response.end('Unable to read the requested document.');
    });
    stream.pipe(response);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const server = createPreviewServer();
  const port = Number(process.env.PORT ?? 4173);
  const host = process.env.HOST ?? '127.0.0.1';
  server.listen(port, host, () => {
    process.stdout.write(`THREADPOST preview listening at http://${host}:${port}\n`);
  });
}
