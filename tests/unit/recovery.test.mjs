import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizePathname, resolveRecovery, ROUTES } from '../../src/recovery.ts';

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
