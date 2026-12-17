import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

import { services } from '../src/content/services.ts';

test('homepage includes the five ordered editorial sections and six services', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  const sections = ['start', 'leistungen', 'tagespflege', 'ueber-uns', 'kontakt'];
  const offsets = sections.map((id) => html.indexOf(`id="${id}"`));

  assert.ok(offsets.every((offset) => offset >= 0));
  assert.deepEqual(
    offsets,
    [...offsets].sort((a, b) => a - b),
  );
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.equal(services.length, 6);

  for (const service of services) {
    assert.ok(html.includes(service.title));
    assert.ok(html.includes(service.flower));
    assert.ok(html.includes(`href="${service.href}"`));
  }

  assert.ok(!html.includes('fonts.googleapis.com'));
  assert.ok(!html.includes('lh3.googleusercontent.com'));
});
