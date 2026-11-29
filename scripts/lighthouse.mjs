import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import lighthouse from 'lighthouse';
import { launch as launchChrome } from 'chrome-launcher';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const port = Number(process.env.PORT ?? 4173);
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ['scripts/preview.mjs'], {
  cwd: root,
  env: { ...process.env, HOST: '127.0.0.1', PORT: String(port) },
  stdio: ['ignore', 'pipe', 'pipe'],
});

let chrome;
let exitCode = 0;

try {
  const started = Date.now();
  while (Date.now() - started < 12_000) {
    if (server.exitCode !== null) throw new Error('Preview server exited before it became ready. Run npm run build first.');
    try {
      await fetch(`${origin}/`);
      break;
    } catch {
      await new Promise((resolvePromise) => setTimeout(resolvePromise, 120));
    }
  }

  const ready = await fetch(`${origin}/`);
  if (!ready.ok) throw new Error(`Preview server returned ${ready.status} for the homepage.`);
  chrome = await launchChrome({
    chromePath: chromium.executablePath(),
    chromeFlags: ['--headless', '--no-sandbox', '--disable-dev-shm-usage'],
  });

  const { lhr } = await lighthouse(`${origin}/galery`, {
    port: chrome.port,
    output: 'json',
    logLevel: 'error',
    ignoreStatusCode: true,
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    formFactor: 'mobile',
    screenEmulation: { mobile: true, width: 360, height: 800, deviceScaleFactor: 1, disabled: false },
  });

  const scores = Object.fromEntries(Object.entries(lhr.categories).map(([key, category]) => [key, Math.round((category.score ?? 0) * 100)]));
  const failedAudits = Object.values(lhr.audits)
    .filter((audit) => audit.scoreDisplayMode !== 'notApplicable' && audit.scoreDisplayMode !== 'manual' && audit.score !== 1 && audit.score !== null)
    .map((audit) => ({ id: audit.id, title: audit.title, score: audit.score, displayValue: audit.displayValue ?? '' }));
  const report = {
    url: `${origin}/galery`,
    status: '404 expected',
    formFactor: 'mobile 360 × 800',
    generatedAt: new Date().toISOString(),
    scores,
    runtimeError: lhr.runtimeError ?? null,
    categoryModes: Object.fromEntries(Object.entries(lhr.categories).map(([key, category]) => [key, category.scoreDisplayMode ?? null])),
    auditCount: Object.keys(lhr.audits).length,
    failedAudits,
  };

  await mkdir(resolve(root, 'artifacts'), { recursive: true });
  await writeFile(resolve(root, 'artifacts/lighthouse-404.json'), `${JSON.stringify(report, null, 2)}\n`);
  process.stdout.write(`Lighthouse scores: ${Object.entries(scores).map(([key, value]) => `${key} ${value}`).join(' · ')}\n`);
  if (lhr.runtimeError) process.stdout.write(`Lighthouse runtime error: ${lhr.runtimeError.code} ${lhr.runtimeError.message}\n`);
  process.stdout.write(`Categories: ${Object.keys(lhr.categories).join(', ') || 'none'} · audits: ${Object.keys(lhr.audits).length}\n`);
  process.stdout.write(`Report: artifacts/lighthouse-404.json (${failedAudits.length} non-passing audits)\n`);
} catch (error) {
  exitCode = 1;
  process.stderr.write(`${error instanceof Error ? error.stack : String(error)}\n`);
} finally {
  await chrome?.kill();
  if (server.exitCode === null) {
    server.kill('SIGTERM');
    await new Promise((resolvePromise) => server.once('exit', resolvePromise));
  }
}

process.exitCode = exitCode;
