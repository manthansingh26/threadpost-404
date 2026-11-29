import assert from 'node:assert/strict';
import test from 'node:test';
import { findRoutes, LOST_LETTERS, makePostmark, normalizePathname, resolveRecovery, ROUTES } from '../../src/recovery.ts';

test('normalizes case, duplicate slashes, trailing slashes, and query strings', () => {
  assert.equal(normalizePathname('///GALERY///?source=letter#stamp'), '/galery');
  assert.equal(normalizePathname('/ABOUTT/'), '/aboutt');
  assert.equal(normalizePathname('/'), '/');
});

test('decodes a valid unicode address and normalizes it to NFC', () => {
  assert.equal(normalizePathname('/%65%CC%81'), '/é');
});

test('the two typo examples point only to their real pages', () => {
  const gallery = resolveRecovery('/galery');
  const about = resolveRecovery('/aboutt');
  assert.equal(gallery.kind, 'suggestions');
  assert.deepEqual(gallery.suggestions.map(({ route }) => route.path), ['/gallery/']);
  assert.ok(gallery.suggestions[0].confidence >= 0.68);
  assert.deepEqual(about.suggestions.map(({ route }) => route.path), ['/about/']);
});

test('the moved letter alias resolves to the real archived story', () => {
  const result = resolveRecovery('/letters/first-delivery');
  assert.equal(result.kind, 'alias');
  assert.equal(result.suggestions[0].route.path, '/archive/first-delivery/');
  assert.match(result.aliasNote, /moved to the archive/i);
});

test('unknown addresses stay unknown and never receive an invented path', () => {
  const result = resolveRecovery('/random-invented-address');
  assert.equal(result.kind, 'unknown');
  assert.deepEqual(result.suggestions, []);
  assert.equal(ROUTES.length, 6);
});

test('route search recognizes every canonical pathname, page title, and declared keyword', () => {
  const queries = [
    ['/', ['/']],
    ['/gallery/', ['/gallery/']],
    ['/archive/', ['/archive/']],
    ['archive/first-delivery', ['/archive/first-delivery/']],
    ['/about/', ['/about/']],
    ['/contact/', ['/contact/']],
    ['The Post Office', ['/']],
    ['Post Office', ['/']],
    ['The First Delivery', ['/archive/first-delivery/']],
    ['privacy', ['/contact/']],
    ['About Pip', ['/about/']],
  ];

  for (const [query, expected] of queries) {
    assert.deepEqual(findRoutes(query).map(({ path }) => path), expected, query);
  }
});

test('route search returns only manifest destinations and keeps unknown searches empty', () => {
  assert.deepEqual(findRoutes('/does-not-exist'), []);
  assert.deepEqual(findRoutes('a made up page with no destination'), []);
  assert.ok(findRoutes('delivery').every((route) => ROUTES.includes(route)));
  assert.equal(findRoutes('').length, ROUTES.length);
});

test('commemorative postmarks are stable, path-derived, and do not expose the address', () => {
  const first = makePostmark('/a-private-looking-path');
  assert.match(first, /^TP-[0-9A-Z]{7}$/u);
  assert.equal(makePostmark('/a-private-looking-path'), first);
  assert.notEqual(makePostmark('/a-different-path'), first);
  assert.equal(first.includes('private'), false);
});

test('suggestions are deterministic and point into the route manifest', () => {
  const first = resolveRecovery('/abou');
  const second = resolveRecovery('/abou');
  assert.deepEqual(first, second);
  assert.ok(first.suggestions.every(({ route }) => ROUTES.some((candidate) => candidate.path === route.path)));
  assert.deepEqual(first.suggestions.map(({ route }) => route.path), ['/about/']);
});

test('malformed, traversal, control, and overlong paths fail closed', () => {
  assert.equal(normalizePathname('/%E0%A4%A'), null);
  assert.equal(normalizePathname('/%2e%2e/gallery/'), null);
  assert.equal(normalizePathname('/../gallery/'), null);
  assert.equal(normalizePathname('/\\gallery/'), null);
  assert.equal(normalizePathname(`/route-${'x'.repeat(4097)}`), null);
  assert.equal(normalizePathname('/safe\u0000path'), null);
  assert.equal(resolveRecovery('/%E0%A4%A').kind, 'invalid');
});

test('HTML-looking input is treated as an unknown address, never as a route', () => {
  const result = resolveRecovery('/%3Cscript%3Ealert(1)%3C%2Fscript%3E');
  assert.equal(result.kind, 'unknown');
  assert.deepEqual(result.suggestions, []);
});

test('lost letter collection provides six original letters deterministically without altering recovery', () => {
  assert.equal(LOST_LETTERS.length, 6);
  const titles = new Set(LOST_LETTERS.map((letter) => letter.title));
  assert.equal(titles.size, 6);
  for (const letter of LOST_LETTERS) {
    assert.ok(letter.edition.length > 0);
    assert.ok(letter.stampLabel.length > 0);
    assert.ok(letter.greeting.length > 0);
    assert.ok(letter.body.length > 20);
    assert.ok(letter.signoff.length > 0);
  }

  const firstVisit = resolveRecovery('/galery');
  const repeatVisit = resolveRecovery('/galery');
  assert.deepEqual(firstVisit.lostLetter, repeatVisit.lostLetter);

  const judgingRoutes = ['/galery', '/letters/first-delivery', '/an-original-invented-missing-address', '/random-invented-address'];
  const distinctIds = new Set(judgingRoutes.map((route) => resolveRecovery(route).lostLetter.id));
  assert.equal(distinctIds.size, 4);
  assert.equal(resolveRecovery('/an-original-invented-missing-address').kind, 'unknown');
  assert.deepEqual(resolveRecovery('/an-original-invented-missing-address').suggestions, []);
});
