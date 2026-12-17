import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

import { resolveButtonIcon } from '../src/components/ui/icons.ts';

test('button icons reflect link intent', () => {
  assert.equal(resolveButtonIcon('tel:+49123'), 'phone');
  assert.equal(resolveButtonIcon('mailto:example@example.com'), 'mail');
  assert.equal(resolveButtonIcon('https://www.openstreetmap.org/search?query=Offenburg'), 'pin');
  assert.equal(resolveButtonIcon('/'), 'home');
  assert.equal(resolveButtonIcon('/leistungen/'), 'arrow');
  assert.equal(resolveButtonIcon(), undefined);
});

test('editorial labels and career listing metadata are rendered', async () => {
  const about = await readFile(new URL('../dist/ueber-uns/index.html', import.meta.url), 'utf8');
  const careers = await readFile(new URL('../dist/karriere/index.html', import.meta.url), 'utf8');

  for (const label of ['Unsere Geschichte', 'Unser Pflegeleitbild', 'Unser Team', 'Regionalität']) {
    assert.ok(about.includes(label));
  }

  assert.ok(careers.includes('Stellenangebote (m/w/d)'));
  assert.ok(careers.includes('job-listings__meta'));
  assert.ok(careers.includes('Initiativ bewerben'));
  assert.ok(careers.includes('ui-icon'));
});
