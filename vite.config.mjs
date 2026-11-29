import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const pageEntries = {
  home: resolve(root, 'index.html'),
  notFound: resolve(root, '404.html'),
  gallery: resolve(root, 'gallery/index.html'),
  archive: resolve(root, 'archive/index.html'),
  firstDelivery: resolve(root, 'archive/first-delivery/index.html'),
  about: resolve(root, 'about/index.html'),
  contact: resolve(root, 'contact/index.html'),
};

function threadpostMissingPage() {
  return {
    name: 'threadpost-missing-page',
    configureServer(server) {
      return () => {
        server.middlewares.use(async (request, response, next) => {
          if (request.method !== 'GET' && request.method !== 'HEAD') return next();

          let pathname;
          try {
            pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
          } catch {
            pathname = null;
          }

          if (pathname === null || pathname.includes('\\') || pathname.includes('\0')) {
            pathname = null;
          }

          if (pathname !== null) {
            const target = resolve(root, `.${pathname}`);
            const contained = target === root || target.startsWith(`${root}${sep}`);
            const indexTarget = resolve(target, 'index.html');
            const exists = contained && (
              (existsSync(target) && statSync(target).isFile()) ||
              (existsSync(indexTarget) && statSync(indexTarget).isFile())
            );
            if (exists) return next();
          }

          try {
            const source = readFileSync(pageEntries.notFound, 'utf8');
            const html = await server.transformIndexHtml('/404.html', source);
            response.statusCode = 404;
            response.setHeader('Content-Type', 'text/html; charset=utf-8');
            response.setHeader('Cache-Control', 'no-store');
            response.end(request.method === 'HEAD' ? undefined : html);
          } catch (error) {
            next(error);
          }
        });
      };
    },
  };
}

export default defineConfig({
  root,
  base: '/',
  appType: 'mpa',
  plugins: [threadpostMissingPage()],
  server: { host: '127.0.0.1', strictPort: true },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rolldownOptions: { input: pageEntries },
  },
});
