import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createPreviewServer } from '../scripts/preview.mjs';

let root;
let server;
let baseUrl;

before(async () => {
  root = await mkdtemp(join(tmpdir(), 'threadpost-preview-'));
  await mkdir(join(root, 'gallery'), { recursive: true });
  await writeFile(join(root, 'index.html'), '<main>home</main>');
  await writeFile(join(root, '404.html'), '<main>the custom 404 letter</main>');
  await writeFile(join(root, 'gallery', 'index.html'), '<main>gallery</main>');
  await writeFile(join(root, 'site.css'), 'body { color: brown; }');
  await mkdir(join(root, 'assets'), { recursive: true });
  await writeFile(join(root, 'assets', 'app-a1b2c3.js'), 'console.log("route ready");');
  server = createPreviewServer({ root, port: 0, host: '127.0.0.1' });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  if (server?.listening) await new Promise((resolve) => server.close(resolve));
  if (root) await rm(root, { recursive: true, force: true });
});

test('known pages and assets return 200', async () => {
  for (const [path, content] of [['/', 'home'], ['/gallery/', 'gallery'], ['/site.css', 'color: brown'], ['/assets/app-a1b2c3.js', 'route ready']]) {
    const response = await fetch(`${baseUrl}${path}`);
    assert.equal(response.status, 200, path);
    assert.match(await response.text(), new RegExp(content));
    if (path.endsWith('.js')) assert.match(response.headers.get('cache-control') ?? '', /max-age=31536000, immutable/);
  }
});

test('missing and nested routes return the custom document with HTTP 404', async () => {
  for (const path of ['/galery', '/random-invented-address', '/deeply/nested/missing/address']) {
    const response = await fetch(`${baseUrl}${path}`);
    assert.equal(response.status, 404, path);
    assert.match(await response.text(), /the custom 404 letter/);
    assert.match(response.headers.get('content-type') ?? '', /text\/html/);
  }
});

test('HEAD keeps the 404 status and sends no body', async () => {
  const response = await fetch(`${baseUrl}/not-here`, { method: 'HEAD' });
  assert.equal(response.status, 404);
  assert.equal(await response.text(), '');
});

test('non-GET methods are rejected explicitly', async () => {
  const response = await fetch(`${baseUrl}/not-here`, { method: 'POST' });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'GET, HEAD');
});
