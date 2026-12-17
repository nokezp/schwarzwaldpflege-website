import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

async function readRoute(route) {
  return readFile(new URL(`../dist${route}index.html`, import.meta.url), 'utf8');
}

test('service and company pages retain their reference identities and editorial structure', async () => {
  const ambulatory = await readRoute('/leistungen/ambulante-pflege/');
  const about = await readRoute('/ueber-uns/');
  const dayCare = await readRoute('/tagespflege/');
  const careers = await readRoute('/karriere/');
  const contact = await readRoute('/kontakt/');

  assert.ok(ambulatory.includes('page-intro__flower'));
  assert.ok(ambulatory.includes('editorial-split--left'));
  assert.ok(ambulatory.includes('image-first-mobile'));
  assert.ok(about.includes('editorial-split--narrow'));
  assert.ok(about.includes('editorial-split--wide'));
  assert.ok(dayCare.includes('day-care-gallery__images'));
  assert.ok(careers.includes('job-listings__meta'));
  assert.ok(contact.includes('contact-channels__phone'));
  assert.ok(contact.includes('contact-channels__details'));
  assert.ok(!contact.includes('contact-channels__panel'));
});
