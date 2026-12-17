import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';

import { routes } from '../src/config/navigation.ts';
import { company } from '../src/config/company.ts';
import { contact } from '../src/config/contact.ts';

const dist = new URL('../dist/', import.meta.url);

async function readRoute(route) {
  return readFile(new URL(`.${route}index.html`, dist), 'utf8');
}

test('contact and legal pages render central information and no fake form', async () => {
  const page = await readRoute(routes.contact);
  const imprint = await readRoute(routes.imprint);
  const privacy = await readRoute(routes.privacy);

  assert.ok(page.includes('id="kontakt-formular"'));
  assert.ok(!page.includes('<form'));
  assert.ok(!page.includes('<iframe'));
  if (company.legal.registrationNumber) {
    assert.ok(imprint.includes(company.legal.registrationNumber));
  }

  if (company.legal.registerCourt) {
    assert.ok(imprint.includes(company.legal.registerCourt));
  }

  assert.ok(privacy.includes('Entwurf für die Designvorschau'));

  if (contact.email) {
    assert.ok(page.includes(`href="mailto:${contact.email}"`));
  }

  const notFound = await readFile(new URL('404.html', dist), 'utf8');

  assert.ok(notFound.includes('Fehler 404'));
  assert.ok(notFound.includes('href="/"'));
});

test('all generated internal page links and fragment targets exist', async () => {
  const paths = (await readdir(dist, { recursive: true })).filter((path) => path.endsWith('.html'));

  for (const path of paths) {
    const html = await readFile(new URL(path, dist), 'utf8');

    for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const href = match[1];

      if (!href || (!href.startsWith('/') && !href.startsWith('#')) || href.startsWith('//')) {
        continue;
      }

      const [destination, fragment] = href.split('#');
      const target = destination ? await readRoute(destination) : html;

      if (fragment) {
        assert.ok(target.includes(`id="${fragment}"`), `${path}: ${href}`);
      }
    }
  }
});
