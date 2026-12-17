import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

import { company } from '../src/config/company.ts';
import { contact } from '../src/config/contact.ts';
import { navigation } from '../src/config/navigation.ts';
import {
  isActiveSection,
  isCurrentPage,
} from '../src/components/layout/NavigationLinks/NavigationLinks.ts';

test('navigation distinguishes the current page from its parent section', () => {
  assert.equal(isCurrentPage('/leistungen', '/leistungen/'), true);
  assert.equal(isCurrentPage('/leistungen/ambulante-pflege/', '/leistungen/'), false);
  assert.equal(isActiveSection('/leistungen/ambulante-pflege/', '/leistungen/'), true);
  assert.equal(isActiveSection('/leistungen-extra/', '/leistungen/'), false);
  assert.equal(isActiveSection('/leistungen/', '/'), false);
  assert.equal(isCurrentPage('/', '/'), true);
});

test('static preview has shared landmarks and central contact/navigation values', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');

  assert.ok(html.includes('<header'));
  assert.ok(html.includes('<footer'));
  assert.ok(html.includes('id="main-content"'));
  assert.ok(html.includes('href="#main-content"'));
  assert.ok(html.includes('<details'));
  assert.ok(html.includes('<summary'));
  assert.ok(html.includes('aria-current="page"'));
  assert.ok(html.includes('noindex, nofollow'));
  assert.ok(html.includes(company.name));

  if (contact.phone) {
    assert.ok(html.includes(`href="tel:${contact.phone.international}"`));
  }

  if (contact.email) {
    assert.ok(html.includes(`href="mailto:${contact.email}"`));
  }

  for (const item of navigation) {
    assert.ok(html.includes(`href="${item.href}"`));
  }
});
