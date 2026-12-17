import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test('button icons are opt-in and match the rendered call actions', async () => {
  const home = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  const buttons = [...home.matchAll(/<a\b[^>]*class="button\b[^>]*>([\s\S]*?)<\/a>/g)];
  const consultation = buttons.filter((match) => match[1].includes('Beratung vereinbaren'));
  const phone = buttons.find((match) => match[1].includes('Jetzt anrufen'));

  assert.ok(consultation.length > 0);
  assert.ok(consultation.every((match) => !match[1].includes('<svg')));
  assert.ok(phone?.[1].includes('<svg'));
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
