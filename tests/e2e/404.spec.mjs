import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';

test('every real route resolves as a complete page', async ({ request }) => {
  const routes = ['/', '/gallery/', '/archive/', '/archive/first-delivery/', '/about/', '/contact/'];
  for (const route of routes) {
    const response = await request.get(route);
    expect(response.status(), route).toBe(200);
    expect(await response.text(), route).toContain('<main');
  }
});

test('a typo returns an actual 404 and Pip delivers to the suggested real route', async ({ page }) => {
  const errors = [];
  const failedRequests = [];
  const badAssetResponses = [];
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource: the server responded with a status of 404')) errors.push(message.text());
  });
  page.on('requestfailed', (request) => failedRequests.push(`${request.url()}: ${request.failure()?.errorText}`));
  page.on('response', (response) => {
    if (response.status() >= 400 && response.request().resourceType() !== 'document') badAssetResponses.push(`${response.status()} ${response.url()}`);
  });
  const response = await page.goto('/galery');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'A page missed the post.' })).toBeVisible();
  await expect(page.locator('#missing-address')).toHaveText('/galery');
  await expect(page.locator('#route-status')).toContainText('nearby address');
  await expect(page.locator('#suggestion-panel')).toContainText('/gallery/');
  await expect(page.locator('#deliver-button')).toBeEnabled();
  await page.getByRole('button', { name: /Reconnect the thread/ }).click();
  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();
  await expect(page.locator('#destination-link')).toHaveAttribute('href', '/gallery/');
  await expect(page.locator('#map-scene')).toHaveClass(/is-connected/);
  expect(errors).toEqual([]);
  expect(failedRequests).toEqual([]);
  expect(badAssetResponses).toEqual([]);
});

test('the moved-address alias shows its real archive destination', async ({ page }) => {
  const response = await page.goto('/letters/first-delivery');
  expect(response?.status()).toBe(404);
  await expect(page.locator('#route-status')).toContainText('has moved');
  await expect(page.locator('#suggestion-panel')).toContainText('/archive/first-delivery/');
  await page.getByRole('button', { name: /Reconnect the thread/ }).click();
  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();
  await expect(page.locator('#destination-link')).toHaveAttribute('href', '/archive/first-delivery/');
});

test('unknown paths stay honest and offer search, directory, and home', async ({ page }) => {
  const response = await page.goto('/random-invented-address');
  expect(response?.status()).toBe(404);
  await expect(page.locator('#route-status')).toContainText('no matching address');
  await expect(page.locator('#suggestion-panel')).toBeHidden();
  await expect(page.getByRole('link', { name: /Take the home route/ })).toHaveAttribute('href', '/');
  await expect(page.locator('#route-index li')).toHaveCount(6);
  await page.getByLabel('Search THREADPOST pages').fill('stamps');
  await expect(page.locator('#route-index li:visible')).toHaveCount(1);
  await expect(page.locator('#route-index li:visible a')).toHaveAttribute('href', '/gallery/');
  await page.getByLabel('Search THREADPOST pages').fill('nothing matches');
  await expect(page.locator('#no-results')).toBeVisible();
  await page.getByRole('button', { name: /Project Notes/ }).click();
  await page.getByRole('button', { name: /Reconnect the thread/ }).click();
  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();
  await expect(page.locator('#outcome-message')).toContainText('no matching address');
});

test('deep missing paths survive a direct reload and load root-relative assets', async ({ page }) => {
  const assetResponses = [];
  page.on('response', (response) => {
    if (response.url().includes('/assets/')) assetResponses.push(response.status());
  });
  const path = '/deeply/nested/missing/address';
  const first = await page.goto(path);
  expect(first?.status()).toBe(404);
  await expect(page.locator('#missing-address')).toHaveText(path);
  const reloaded = await page.reload();
  expect(reloaded?.status()).toBe(404);
  await expect(page.getByRole('link', { name: /Take the home route/ })).toBeVisible();
  expect(assetResponses.length).toBeGreaterThan(0);
  expect(assetResponses.every((status) => status === 200)).toBe(true);
});

test('untrusted path text cannot execute markup and malformed encoding does not crash', async ({ page }) => {
  const response = await page.goto('/%3Cscript%3Ewindow.threadpostXss%3D1%3C%2Fscript%3E');
  expect(response?.status()).toBe(404);
  await expect(page.locator('#missing-address')).toContainText('%3Cscript%3E');
  expect(await page.evaluate(() => window.threadpostXss ?? null)).toBeNull();
  const malformed = await page.goto('/%E0%A4%A');
  expect(malformed?.status()).toBe(404);
  await expect(page.locator('#route-status')).toContainText('could not be read safely');
});

test('keyboard controls work, the letter clue opens, and delivery resets', async ({ page }) => {
  await page.goto('/aboutt');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.getByRole('button', { name: /Open the envelope/ }).click();
  await expect(page.locator('#envelope-clue')).toBeVisible();
  await expect(page.locator('#envelope-clue')).toContainText('/about/');
  const aboutStop = page.locator('.destination-option[data-path="/about/"]');
  await aboutStop.focus();
  await page.keyboard.press('Enter');
  await expect(aboutStop).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: /Reconnect the thread/ }).click();
  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();
  await page.getByRole('button', { name: 'Replay the delivery' }).click();
  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.locator('#delivery-outcome')).toBeHidden();
  await expect(aboutStop).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#envelope-clue')).toBeHidden();
});

test('reduced-motion mode keeps delivery usable without a long animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/galery');
  const transition = await page.locator('#pip-figure').evaluate((element) => getComputedStyle(element).transitionDuration.split(',')[0]);
  expect(Number.parseFloat(transition)).toBeLessThan(0.001);
  await page.getByRole('button', { name: /Reconnect the thread/ }).click();
  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible({ timeout: 1000 });
});

test('the page is keyboard-legible, passes automated accessibility checks, and fits a 360px screen', async ({ page, browser }) => {
  const response = await page.goto('/galery');
  expect(response?.status()).toBe(404);
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(axe.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);

  const desktopWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(desktopWidth).toBeLessThanOrEqual(1440);
  await mkdir('artifacts/screenshots', { recursive: true });
  await page.screenshot({ path: 'artifacts/screenshots/threadpost-404-desktop.png', fullPage: true });

  const mobile = await browser.newPage({ viewport: { width: 360, height: 800 }, deviceScaleFactor: 1 });
  const mobileResponse = await mobile.goto('/galery');
  expect(mobileResponse?.status()).toBe(404);
  expect(await mobile.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await expect(mobile.getByRole('link', { name: /Take the home route/ })).toBeVisible();
  await mobile.screenshot({ path: 'artifacts/screenshots/threadpost-404-mobile.png', fullPage: true });
  await mobile.close();
});

test('the home route works when JavaScript is disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const response = await page.goto('/random-invented-address');
  expect(response?.status()).toBe(404);
  const homeLink = page.getByRole('link', { name: /Take the home route/ });
  await expect(homeLink).toBeVisible();
  expect(await homeLink.getAttribute('href')).toBe('/');
  const [homeResponse] = await Promise.all([page.waitForNavigation(), homeLink.click()]);
  await expect(page).toHaveURL('http://127.0.0.1:4173/');
  expect(homeResponse?.status()).toBe(200);
  await context.close();
});
