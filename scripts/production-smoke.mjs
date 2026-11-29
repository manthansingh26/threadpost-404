import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const origin = new URL(process.env.PRODUCTION_URL ?? 'https://threadpost-404.rajpurohitmanthan5.workers.dev').origin;
const screenshotDirectory = process.env.PRODUCTION_SMOKE_SCREENSHOTS;
const results = [];
const failures = [];
const assets = [];
const consoleErrors = [];
const expectedDocument404Console = [];
const expectedDocument404Responses = [];
const pageErrors = [];
const requestFailures = [];

function record(name, passed, evidence = {}) {
  const result = { name, status: passed ? 'PASS' : 'FAIL', evidence };
  results.push(result);
  if (!passed) failures.push(result);
}

function monitor(page) {
  page.on('response', response => {
    const request = response.request();
    if (request.isNavigationRequest() && response.status() === 404) {
      expectedDocument404Responses.push({ status: response.status(), url: response.url() });
    }
    if (['stylesheet', 'script', 'image', 'font'].includes(request.resourceType())) {
      const asset = { status: response.status(), type: request.resourceType(), url: response.url() };
      assets.push(asset);
      if (asset.status >= 400) record(`Asset ${asset.status} ${asset.url}`, false, asset);
    }
  });
  page.on('console', message => {
    if (message.type() !== 'error') return;
    if (/status of 404|ERR_HTTP_RESPONSE_CODE_FAILURE/i.test(message.text()) && expectedDocument404Responses.length > 0) {
      expectedDocument404Console.push({ text: message.text(), ...expectedDocument404Responses.shift() });
      return;
    }
    consoleErrors.push(message.text());
  });
  page.on('pageerror', error => pageErrors.push(String(error)));
  page.on('requestfailed', request => {
    const failure = { url: request.url(), error: request.failure()?.errorText ?? 'unknown' };
    if (failure.error !== 'net::ERR_ABORTED') requestFailures.push(failure);
  });
}

async function textIfPresent(page, selector) {
  const locator = page.locator(selector);
  return (await locator.count()) > 0 ? locator.innerText({ timeout: 2500 }).catch(() => '') : '';
}

async function visibleIfPresent(page, selector) {
  const locator = page.locator(selector);
  return (await locator.count()) > 0 && locator.isVisible().catch(() => false);
}

async function checkHttp(pathname, expectedStatus, contentType) {
  const response = await fetch(new URL(pathname, origin), { redirect: 'follow' });
  const type = response.headers.get('content-type') ?? '';
  const body = await response.text();
  const evidence = { requestedPath: pathname, status: response.status, finalUrl: response.url, contentType: type };
  record(`HTTP ${expectedStatus} ${pathname}`, response.status === expectedStatus && (!contentType || type.includes(contentType)), evidence);
  return { response, body, evidence };
}

async function capture(page, name) {
  if (!screenshotDirectory) return;
  await mkdir(screenshotDirectory, { recursive: true });
  await page.screenshot({ path: path.join(screenshotDirectory, name), fullPage: true });
}

async function open(page, pathname) {
  try {
    return await page.goto(new URL(pathname, origin).href, { waitUntil: 'networkidle', timeout: 45000 });
  } catch (error) {
    record(`Navigate ${pathname}`, false, { error: String(error) });
    return null;
  }
}

async function verifySuggestion(page, pathname, expectedPath, expectedWords) {
  const response = await open(page, pathname);
  const displayedPath = await textIfPresent(page, '#missing-address');
  const suggestion = await textIfPresent(page, '#suggestion-panel');
  const status = response?.status() ?? null;
  const pathMatches = displayedPath === pathname;
  const destinationMatches = suggestion.includes(expectedPath) && expectedWords.every(word => suggestion.toLowerCase().includes(word.toLowerCase()));
  record(`Recovery suggestion ${pathname}`, status === 404 && pathMatches && destinationMatches, { status, displayedPath, expectedPath, suggestion });
  return response;
}

async function main() {
  for (const route of ['/', '/gallery/', '/archive/', '/archive/first-delivery/', '/about/', '/contact/']) {
    await checkHttp(route, 200, 'text/html');
  }

  const robots = await checkHttp('/robots.txt', 200, 'text/plain');
  record('robots.txt content', /^\s*User-agent:\s*\*/im.test(robots.body) && /^\s*Allow:\s*\//im.test(robots.body), { body: robots.body });

  const headerResponse = await fetch(new URL('/', origin));
  const requiredHeaders = ['content-security-policy', 'x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy'];
  const missingHeaders = requiredHeaders.filter(name => !headerResponse.headers.has(name));
  record('Required security headers', missingHeaders.length === 0, { missingHeaders });

  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
    monitor(page);

    const typoResponse = await open(page, '/galery');
    record('HTTP 404 /galery', typoResponse?.status() === 404, { status: typoResponse?.status() ?? null, finalUrl: page.url() });
    const required404Headers = ['content-security-policy', 'x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy'];
    const missing404Headers = required404Headers.filter(name => !typoResponse?.headers()[name]);
    record('Security headers on 404 response', missing404Headers.length === 0, { missingHeaders: missing404Headers });
    const typoAddress = await textIfPresent(page, '#missing-address');
    record('Missing address displayed', typoAddress === '/galery', { displayedPath: typoAddress });
    const typoSuggestion = await textIfPresent(page, '#suggestion-panel');
    record('Gallery typo suggests /gallery/', typoSuggestion.includes('/gallery/'), { suggestion: typoSuggestion });
    await capture(page, 'desktop-1440-before.png');

    if (await visibleIfPresent(page, '#inspect-envelope')) {
      await page.locator('#inspect-envelope').click();
      record('Envelope inspection', await visibleIfPresent(page, '#envelope-clue'), { clue: await textIfPresent(page, '#envelope-clue') });
    } else record('Envelope inspection', false, { reason: 'Recovery controls are absent from the served page.' });
    if (await visibleIfPresent(page, '#route-query')) {
      await page.locator('#route-query').fill('stamps');
      const searchMatches = await page.locator('#route-index li:not([hidden]) a').evaluateAll(links => links.map(link => link.getAttribute('href')));
      record('Route search', searchMatches.length === 1 && searchMatches[0] === '/gallery/', { search: 'stamps', matches: searchMatches });
      await page.locator('#route-query').fill('');
    } else record('Route search', false, { reason: 'Recovery controls are absent from the served page.' });

    if (await visibleIfPresent(page, '#destination-options [data-path="/gallery/"]') && await visibleIfPresent(page, '#deliver-button')) {
      await page.locator('#destination-options [data-path="/gallery/"]').click();
      await page.locator('#deliver-button').click();
      await page.waitForTimeout(250);
      await capture(page, 'desktop-1440-during-delivery.png');
      await page.locator('#delivery-outcome.is-stamped').waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
      const delivered = await visibleIfPresent(page, '#delivery-outcome');
      const destination = await page.locator('#destination-link').getAttribute('href').catch(() => null);
      record('Delivery and thread reconnection', delivered && destination === '/gallery/', { delivered, destination, mapClass: await page.locator('#map-scene').getAttribute('class').catch(() => '') });
      await capture(page, 'desktop-1440-after-delivery.png');
      await page.locator('#reset-delivery').click();
      record('Reset delivery', await page.locator('#delivery-outcome').isHidden().catch(() => false), {});
      await page.locator('[data-path="/gallery/"]').click();
      await page.locator('#deliver-button').click();
      await page.locator('#delivery-outcome.is-stamped').waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
      const [galleryResponse] = await Promise.all([
        page.waitForResponse(response => response.request().isNavigationRequest() && new URL(response.url()).pathname === '/gallery/', { timeout: 10000 }).catch(() => null),
        page.locator('#destination-link').click(),
      ]);
      record('Delivered destination navigation', new URL(page.url()).pathname === '/gallery/' && galleryResponse?.status() === 200, { finalUrl: page.url(), status: galleryResponse?.status() ?? null });
    } else {
      record('Delivery and thread reconnection', false, { reason: 'Recovery controls are absent from the served page.' });
      record('Reset delivery', false, { reason: 'Recovery controls are absent from the served page.' });
      record('Delivered destination navigation', false, { reason: 'Recovery controls are absent from the served page.' });
    }
    await context.close();

    const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const mobile = await mobileContext.newPage();
    monitor(mobile);
    const mobileResponse = await open(mobile, '/galery');
    record('Mobile typo route HTTP 404', mobileResponse?.status() === 404, { status: mobileResponse?.status() ?? null, width: 390 });
    await capture(mobile, 'mobile-390-before.png');
    if (await visibleIfPresent(mobile, '[data-path="/gallery/"]') && await visibleIfPresent(mobile, '#deliver-button')) {
      await mobile.locator('[data-path="/gallery/"]').click();
      await mobile.locator('#deliver-button').click();
      await mobile.waitForTimeout(250);
      await capture(mobile, 'mobile-390-during-delivery.png');
      await mobile.locator('#delivery-outcome.is-stamped').waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
      record('Mobile delivery', await visibleIfPresent(mobile, '#delivery-outcome'), { width: 390, destination: await mobile.locator('#destination-link').getAttribute('href').catch(() => null) });
      await capture(mobile, 'mobile-390-after-delivery.png');
    } else record('Mobile delivery', false, { width: 390, reason: 'Recovery controls are absent from the served page.' });
    await mobileContext.close();

    const responsiveContext = await browser.newContext({ viewport: { width: 360, height: 850 } });
    const responsive = await responsiveContext.newPage();
    monitor(responsive);
    for (const width of [360, 390, 430, 1024, 1440]) {
      await responsive.setViewportSize({ width, height: width <= 430 ? 850 : 1000 });
      const response = await open(responsive, '/galery');
      const dimensions = await responsive.evaluate(() => ({ viewport: innerWidth, documentWidth: document.documentElement.scrollWidth, bodyWidth: document.body.scrollWidth }));
      const noOverflow = Math.max(dimensions.documentWidth, dimensions.bodyWidth) <= width;
      record(`Responsive ${width}px`, response?.status() === 404 && noOverflow, { status: response?.status() ?? null, ...dimensions, noOverflow });
    }
    await responsiveContext.close();

    const secondary = await browser.newPage();
    monitor(secondary);
    await verifySuggestion(secondary, '/aboutt', '/about/', ['/about/']);
    await verifySuggestion(secondary, '/letters/first-delivery', '/archive/first-delivery/', ['/archive/first-delivery/']);
    const unknownResponse = await open(secondary, '/random-invented-address');
    const unknownStatus = await textIfPresent(secondary, '#route-status');
    const suggestionExists = (await secondary.locator('#suggestion-panel').count()) > 0;
    const suggestionHidden = suggestionExists && await secondary.locator('#suggestion-panel').isHidden().catch(() => false);
    record('Unknown address is honest', unknownResponse?.status() === 404 && /no matching address/i.test(unknownStatus) && suggestionHidden, { status: unknownResponse?.status() ?? null, statusText: unknownStatus, suggestionHidden });
    const homeLink = secondary.locator('a.home-button');
    if ((await homeLink.count()) > 0) {
      const [homeResponse] = await Promise.all([
        secondary.waitForNavigation({ waitUntil: 'domcontentloaded' }),
        homeLink.click(),
      ]);
      record('Home recovery link', new URL(secondary.url()).pathname === '/' && homeResponse?.status() === 200, { finalUrl: secondary.url(), status: homeResponse?.status() ?? null });
    } else record('Home recovery link', false, { reason: 'Recovery controls are absent from the served page.' });

    const deepPath = '/deeply/nested/missing/address';
    const deepResponse = await open(secondary, deepPath);
    const deepAddress = await textIfPresent(secondary, '#missing-address');
    const reloadResponse = await secondary.reload({ waitUntil: 'networkidle', timeout: 45000 }).catch(() => null);
    record('Deep route navigation and reload', deepResponse?.status() === 404 && reloadResponse?.status() === 404 && deepAddress === deepPath, { initialStatus: deepResponse?.status() ?? null, reloadStatus: reloadResponse?.status() ?? null, displayedPath: deepAddress });
    await secondary.close();

    const noJsContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const noJs = await noJsContext.newPage();
    monitor(noJs);
    const noJsResponse = await open(noJs, '/random-invented-address');
    const noJsHome = noJs.locator('a.home-button');
    const noJsHomeCount = await noJsHome.count();
    const noJsHomeHref = noJsHomeCount > 0 ? await noJsHome.getAttribute('href').catch(() => null) : null;
    let noJsHomeResponse = null;
    if (noJsHomeCount > 0) {
      [noJsHomeResponse] = await Promise.all([
        noJs.waitForNavigation({ waitUntil: 'domcontentloaded' }),
        noJsHome.click(),
      ]);
    }
    record('JavaScript-disabled Home recovery', noJsResponse?.status() === 404 && noJsHomeHref === '/' && noJsHomeResponse?.status() === 200 && new URL(noJs.url()).pathname === '/', { missingStatus: noJsResponse?.status() ?? null, homeHref: noJsHomeHref, homeStatus: noJsHomeResponse?.status() ?? null, finalUrl: noJs.url() });
    await noJsContext.close();
  } finally {
    await browser.close();
  }

  record('CSS, JavaScript, and image assets', assets.length > 0 && assets.every(asset => asset.status < 400) && ['stylesheet', 'script', 'image'].every(type => assets.some(asset => asset.type === type)), { count: assets.length, failures: assets.filter(asset => asset.status >= 400) });
  record('No unexpected browser errors', consoleErrors.length === 0 && pageErrors.length === 0 && requestFailures.length === 0, { consoleErrors, pageErrors, requestFailures });
  console.log(JSON.stringify({ origin, pass: results.filter(result => result.status === 'PASS').length, fail: failures.length, expectedDocument404Responses, expectedDocument404Console, results, assets }, null, 2));
  if (failures.length > 0) process.exitCode = 1;
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
