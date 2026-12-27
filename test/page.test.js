import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');

test('the page has a title and exactly one main heading', () => {
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1);
});

test('the stylesheet it links to exists', () => {
  const href = html.match(/<link rel="stylesheet" href="([^"]+)">/)?.[1];
  assert.ok(href, 'no stylesheet link found');
  assert.ok(existsSync(new URL(href, root)), `${href} is missing`);
});

test('links within the page point to an existing id', () => {
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes(`id="${id}"`), `nothing has id="${id}"`);
  }
});
