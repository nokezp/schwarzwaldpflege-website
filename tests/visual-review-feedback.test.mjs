import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

async function readRoute(route) {
  return readFile(new URL(`../dist${route}index.html`, import.meta.url), 'utf8');
}

test('shared contact sections put the telephone outside the compact details card', async () => {
  for (const route of [
    '/tagespflege/',
    '/ueber-uns/',
    '/karriere/',
    '/leistungen/pflegeberatung/',
  ]) {
    const html = await readRoute(route);

    assert.ok(html.includes('class="contact-phone'));
    assert.ok(html.includes('class="contact-details-card'));
    assert.ok(html.includes('07 81 – 7 34 64'));
  }

  const dayCare = await readRoute('/tagespflege/');

  assert.ok(dayCare.includes('Persönliche Einladung'));
});

test('overview and standard service detail retain their editorial labels', async () => {
  const overview = await readRoute('/leistungen/');
  const detail = await readRoute('/leistungen/ambulante-pflege/');

  assert.ok(overview.includes('Unsere Leistungen'));
  assert.ok(detail.includes('Persönliche Betreuung'));
  assert.ok(detail.includes('Unsere Unterstützung'));
  assert.ok(detail.includes('Persönliche Beratung'));
});
