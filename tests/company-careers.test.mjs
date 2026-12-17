import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

import { routes } from '../src/config/navigation.ts';
import { jobPath, jobProfiles } from '../src/content/jobs.ts';

async function readRoute(route) {
  return readFile(new URL(`../dist${route}index.html`, import.meta.url), 'utf8');
}

test('company and career pages use the shared layout and reference sections', async () => {
  const about = await readRoute(routes.about);
  const careers = await readRoute(routes.careers);

  assert.ok(about.includes('Menschen, die für Menschen da sind.'));
  assert.ok(about.includes('id="team"'));
  assert.ok(careers.includes('Deine Arbeit macht einen Unterschied.'));
  assert.ok(careers.includes('id="offene-stellen"'));
  assert.ok(careers.includes('id="bewerbung"'));

  for (const html of [about, careers]) {
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
    assert.ok(html.includes('noindex, nofollow'));
  }
});

test('each advertised profile has a static page and an availability caveat', async () => {
  const careers = await readRoute(routes.careers);

  assert.equal(new Set(jobProfiles.map((job) => job.slug)).size, jobProfiles.length);

  for (const job of jobProfiles) {
    const path = jobPath(job.slug);
    const html = await readRoute(path);

    assert.ok(careers.includes(`href="${path}"`));
    assert.ok(html.includes('Deine Aufgaben'));
    assert.ok(html.includes('Aktuelle Verfügbarkeit'));
    assert.ok(html.includes('noindex, nofollow'));
    assert.ok(!html.includes('application/ld+json'));
  }
});
