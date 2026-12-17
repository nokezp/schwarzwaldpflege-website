import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

import { routes } from '../src/config/navigation.ts';
import { services } from '../src/content/services.ts';
import { serviceDetails } from '../src/content/serviceDetails.ts';

async function readRoute(route) {
  return readFile(new URL(`../dist${route}index.html`, import.meta.url), 'utf8');
}

test('services overview links to all six built service destinations', async () => {
  const overview = await readRoute(routes.services);

  assert.equal(services.length, 6);
  assert.equal(serviceDetails.length, 4);
  assert.equal(new Set(services.map((service) => service.href)).size, 6);

  for (const service of services) {
    assert.ok(overview.includes(`href="${service.href}"`));

    const html = await readRoute(service.href);

    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
    assert.ok(html.includes('noindex, nofollow'));
    assert.ok(html.includes('Brotkrumennavigation'));
    assert.ok(!html.includes('lh3.googleusercontent.com'));
  }
});

test('dedicated advice and day-care pages contain their reference sections', async () => {
  const advice = await readRoute(routes.careAdvice);
  const dayCare = await readRoute(routes.dayCare);

  assert.ok(advice.includes('Häufig gestellte Fragen.'));
  assert.ok(advice.includes('Ihr Weg zur passenden Unterstützung.'));
  assert.ok(dayCare.includes('Willkommen in unserem Erzählcafé.'));
  assert.ok(dayCare.includes('Einblicke in unser Erzählcafé.'));
  assert.ok(dayCare.includes('id="kennenlernen"'));
});
