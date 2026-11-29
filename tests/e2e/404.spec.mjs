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

test('the quickest recovery links work before the optional delivery', async ({ page }) => {
  const response = await page.goto('/galery');
  expect(response?.status()).toBe(404);
  await expect(page.locator('#suggestion-panel a')).toBeVisible();
  await expect(page.locator('#suggestion-panel a')).toHaveAttribute('href', '/gallery/');
  await expect(page.getByRole('link', { name: /Take the home route/ })).toHaveAttribute('href', '/');
  await expect(page.locator('#delivery-outcome')).toBeHidden();
  await expect(page.locator('#deliver-button')).toBeEnabled();
});

test('delivery copy and postmark distinguish transit from completion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/galery');
  await page.locator('#deliver-button').click();

  await expect(page.locator('#delivery-status')).toHaveText('Pip is carrying the letter to Stamp Gallery.');
  await expect(page.locator('#outcome-message')).toHaveText('Pip is carrying the letter to Stamp Gallery. The delivery is still in transit.');
  await expect(page.locator('#completion-stamp')).toHaveText('IN TRANSIT');
  await expect(page.locator('#delivery-outcome')).not.toHaveClass(/is-stamped/);

  await expect(page.locator('#outcome-message')).toContainText('Pip reconnected the thread to Stamp Gallery');
  await expect(page.locator('#delivery-status')).toContainText('Delivery complete. Stamp Gallery');
  await expect(page.locator('#completion-stamp')).toHaveText(/^TP-[0-9A-Z]{7}$/u);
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

test('envelope label, expanded state, clue, automatic opening, replay, and reset stay in sync', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/galery');
  const inspect = page.locator('#inspect-envelope');
  const clue = page.locator('#envelope-clue');

  await expect(inspect).toHaveAttribute('aria-expanded', 'false');
  await expect(inspect).toHaveText('Open the envelope');
  await expect(clue).toBeHidden();
  await inspect.click();
  await expect(inspect).toHaveAttribute('aria-expanded', 'true');
  await expect(inspect).toHaveText('Close the envelope');
  await expect(clue).toBeVisible();
  await inspect.click();
  await expect(inspect).toHaveAttribute('aria-expanded', 'false');
  await expect(inspect).toHaveText('Open the envelope');
  await expect(clue).toBeHidden();

  await page.locator('#deliver-button').click();
  await expect(inspect).toHaveAttribute('aria-expanded', 'true');
  await expect(inspect).toHaveText('Close the envelope');
  await expect(clue).toBeVisible();
  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();
  await expect(page.locator('#completion-stamp')).toHaveText(/^TP-[0-9A-Z]{7}$/u);
  await expect(page.locator('#delivery-status')).toContainText('postmark is TP-');

  await inspect.click();
  await expect(inspect).toHaveAttribute('aria-expanded', 'false');
  await page.locator('#replay-delivery').click();
  await expect(inspect).toHaveAttribute('aria-expanded', 'true');
  await expect(inspect).toHaveText('Close the envelope');
  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();

  await page.locator('#reset-delivery').click();
  await expect(inspect).toHaveAttribute('aria-expanded', 'false');
  await expect(inspect).toHaveText('Open the envelope');
  await expect(clue).toBeHidden();
  await expect(page.locator('#delivery-outcome')).toBeHidden();
});

test('changing a delivered destination clears the old result and delivers to each of the six real routes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/random-invented-address');
  const routes = [
    { path: '/', title: 'The Post Office', key: 'home' },
    { path: '/gallery/', title: 'Stamp Gallery', key: 'gallery' },
    { path: '/archive/', title: 'Letter Archive', key: 'archive' },
    { path: '/archive/first-delivery/', title: 'The First Delivery', key: 'first-delivery' },
    { path: '/about/', title: 'About Pip', key: 'about' },
    { path: '/contact/', title: 'Project Notes', key: 'contact' },
  ];

  for (const [index, route] of routes.entries()) {
    if (index > 0) {
      await page.locator(`.destination-option[data-path="${route.path}"]`).click();
      await expect(page.locator('#delivery-outcome')).toBeHidden();
      await expect(page.locator('#delivery-status')).toContainText(`${route.title} selected`);
      await expect(page.locator('#map-scene')).not.toHaveClass(/is-connected/);
      await expect(page.locator('#map-scene')).not.toHaveClass(new RegExp(`destination-${routes[index - 1].key}`));
    } else {
      await page.locator(`.destination-option[data-path="${route.path}"]`).click();
    }

    await page.locator('#deliver-button').click();
    await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();
    await expect(page.locator('#destination-link')).toHaveAttribute('href', route.path);
    await expect(page.locator('#destination-link')).toContainText(`Open ${route.title}`);
    await expect(page.locator('#delivery-status')).toContainText(`Delivery complete. ${route.title}`);
    await expect(page.locator('#map-scene')).toHaveClass(new RegExp(`destination-${route.key}`));
  }
});

test('reset during delivery cancels the pending completion and permits a fresh destination', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/galery');
  await page.locator('#deliver-button').click();
  await expect(page.locator('#delivery-status')).toContainText('Pip is carrying the letter to Stamp Gallery');
  await page.locator('#reset-delivery').click();
  await expect(page.locator('#delivery-outcome')).toBeHidden();
  await expect(page.locator('#envelope')).not.toHaveClass(/is-open/);
  await expect(page.locator('#inspect-envelope')).toHaveAttribute('aria-expanded', 'false');
  await page.waitForTimeout(1350);
  await expect(page.locator('#delivery-outcome')).toBeHidden();
  await expect(page.locator('#map-scene')).not.toHaveClass(/is-connected/);
  await expect(page.locator('#delivery-status')).toHaveText('Delivery reset. Choose a destination to begin again.');

  await page.locator('.destination-option[data-path="/contact/"]').click();
  await page.locator('#deliver-button').click();
  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();
  await expect(page.locator('#destination-link')).toHaveAttribute('href', '/contact/');
});

test('rapid start events cannot overlap and completed deliveries can be replayed', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/galery');
  const startState = await page.evaluate(() => {
    for (let index = 0; index < 8; index += 1) {
      document.querySelector('#deliver-button')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      document.querySelector('#replay-delivery')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
    return {
      status: document.querySelector('#delivery-status')?.textContent,
      deliverDisabled: document.querySelector('#deliver-button')?.hasAttribute('disabled'),
      replayDisabled: document.querySelector('#replay-delivery')?.hasAttribute('disabled'),
    };
  });
  expect(startState.status).toContain('Pip is carrying the letter to Stamp Gallery');
  expect(startState.deliverDisabled).toBe(true);
  expect(startState.replayDisabled).toBe(true);
  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();
  await expect(page.locator('#delivery-status')).toContainText('Delivery complete. Stamp Gallery');
  await expect(page.locator('#destination-link')).toHaveAttribute('href', '/gallery/');

  await page.locator('#replay-delivery').click();
  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();
  await expect(page.locator('#destination-link')).toHaveAttribute('href', '/gallery/');
  await expect(page.locator('#map-scene')).toHaveClass(/destination-gallery/);
});

test('route search matches canonical paths, titles, and route keywords without inventing results', async ({ page }) => {
  await page.goto('/random-invented-address');
  const search = page.getByLabel('Search THREADPOST pages');
  const cases = [
    ['/', ['/']],
    ['/gallery/', ['/gallery/']],
    ['/archive/', ['/archive/']],
    ['/archive/first-delivery/', ['/archive/first-delivery/']],
    ['/about/', ['/about/']],
    ['/contact/', ['/contact/']],
    ['The Post Office', ['/']],
    ['Stamp Gallery', ['/gallery/']],
    ['Letter Archive', ['/archive/']],
    ['The First Delivery', ['/archive/first-delivery/']],
    ['privacy', ['/contact/']],
    ['About Pip', ['/about/']],
    ['archive', ['/archive/', '/archive/first-delivery/']],
    ['/not-a-real-page', []],
  ];
  for (const [query, expectedPaths] of cases) {
    await search.fill(query);
    const visiblePaths = await page.locator('#route-index li:visible a').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(visiblePaths, query).toEqual(expectedPaths);
    if (expectedPaths.length === 0) await expect(page.locator('#no-results')).toBeVisible();
    else await expect(page.locator('#no-results')).toBeHidden();
  }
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
  await mkdir('test-results/qa-screenshots', { recursive: true });
  await page.screenshot({ path: 'test-results/qa-screenshots/threadpost-404-desktop.png', fullPage: true });

  const mobile = await browser.newPage({ viewport: { width: 360, height: 800 }, deviceScaleFactor: 1 });
  const mobileResponse = await mobile.goto('/galery');
  expect(mobileResponse?.status()).toBe(404);
  expect(await mobile.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await expect(mobile.getByRole('link', { name: /Take the home route/ })).toBeVisible();
  await mobile.screenshot({ path: 'test-results/qa-screenshots/threadpost-404-mobile.png', fullPage: true });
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

test('mobile first screen shows hero forwarding slip and Home without scrolling at 360x800 and 390x844', async ({ browser }) => {
  for (const viewport of [{ width: 360, height: 800 }, { width: 390, height: 844 }]) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();

    await page.goto('/galery');
    const slip = page.locator('#hero-forwarding-slip');
    const slipLink = slip.locator('a.hero-slip-link');
    const homeButton = page.locator('a.home-button');
    await expect(slip).toBeVisible();
    await expect(slip).toContainText('Stamp Gallery');
    await expect(slipLink).toHaveAttribute('href', '/gallery/');
    await expect(homeButton).toBeVisible();

    const slipBox = await slip.boundingBox();
    const linkBox = await slipLink.boundingBox();
    const homeBox = await homeButton.boundingBox();
    expect(slipBox).not.toBeNull();
    expect(linkBox).not.toBeNull();
    expect(homeBox).not.toBeNull();
    expect((linkBox?.y ?? 9999) + (linkBox?.height ?? 0)).toBeLessThanOrEqual(viewport.height);
    expect((homeBox?.y ?? 9999) + (homeBox?.height ?? 0)).toBeLessThanOrEqual(viewport.height);

    await page.goto('/letters/first-delivery');
    await expect(slip).toContainText('moved');
    await expect(slipLink).toHaveAttribute('href', '/archive/first-delivery/');

    await page.goto('/an-original-invented-missing-address');
    await expect(slip).toHaveAttribute('data-kind', 'unknown');
    await expect(slip).toContainText('No matching address');
    await expect(slipLink).toHaveAttribute('href', '#route-book-title');

    await context.close();
  }
});

test('map represents all six destinations cleanly across mobile and desktop widths', async ({ browser }) => {
  for (const width of [360, 390, 430, 768, 1024, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 850 } });
    const page = await context.newPage();
    const response = await page.goto('/galery');
    expect(response?.status()).toBe(404);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator('#map-stops-strip .map-stop-chip')).toHaveCount(6);
    await expect(page.locator('.map-destination-labels text')).toHaveCount(6);
    await expect(page.locator('.map-destination-labels')).toBeVisible();
    await context.close();
  }
});

test('lost letter collection stays consistent per path, varies across paths, and enhances completion postcard safely', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  await page.emulateMedia({ reducedMotion: 'no-preference' });

  await page.goto('/galery');
  await page.locator('#inspect-envelope').click();
  const firstCardTitle = await page.locator('#envelope-clue .lost-letter-title').textContent();
  expect(firstCardTitle?.trim().length).toBeGreaterThan(5);

  await page.reload();
  await page.locator('#inspect-envelope').click();
  await expect(page.locator('#envelope-clue .lost-letter-title')).toHaveText(firstCardTitle ?? '');

  await page.goto('/an-original-invented-missing-address');
  await page.locator('#inspect-envelope').click();
  const secondCardTitle = await page.locator('#envelope-clue .lost-letter-title').textContent();
  expect(secondCardTitle).not.toBe(firstCardTitle);

  await page.locator('.destination-option[data-path="/about/"]').click();
  await page.locator('#deliver-button').click();

  await expect(page.locator('#postcard-keepsake')).toBeHidden();
  await expect(page.locator('#share-postcard')).toBeHidden();
  await expect(page.locator('#postcard-status-pill')).toHaveText('IN TRANSIT');

  await expect(page.locator('#delivery-outcome.is-stamped')).toBeVisible();
  await expect(page.locator('#postcard-status-pill')).toHaveText('DELIVERED · THREAD MENDED');
  await expect(page.locator('#postcard-keepsake')).toBeVisible();
  await expect(page.locator('#postcard-destination-chip')).toContainText('About Pip (/about/)');
  await expect(page.locator('#share-postcard')).toBeVisible();

  await page.locator('#share-postcard').click();
  await expect(page.locator('#share-feedback')).toBeVisible();
  const copiedOrDisplayed = await page.locator('#share-feedback').textContent();
  expect(copiedOrDisplayed).toBeTruthy();

  const clipboardText = await page.evaluate(async () => {
    try {
      return await navigator.clipboard.readText();
    } catch {
      return null;
    }
  });
  if (clipboardText) {
    expect(clipboardText).toContain('About Pip');
    expect(clipboardText).toContain('https://threadpost-404.rajpurohitmanthan5.workers.dev/galery');
    expect(clipboardText).not.toContain('an-original-invented-missing-address');
  }

  await page.locator('.destination-option[data-path="/contact/"]').click();
  await expect(page.locator('#delivery-outcome')).toBeHidden();
  await expect(page.locator('#postcard-keepsake')).toBeHidden();

  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(axe.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
});
