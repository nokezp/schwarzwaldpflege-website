import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

import { routes } from '../../src/config/navigation.ts';
import { jobPath, jobProfiles } from '../../src/content/jobs.ts';

const origin = process.env.QA_ORIGIN ?? 'http://127.0.0.1:4321';
const tools = process.env.QA_TOOLS;

if (!tools) {
  throw new Error('QA_TOOLS must point to the isolated browser tooling directory.');
}

const require = createRequire(resolve(tools, 'package.json'));
const { chromium } = require('playwright');
const axe = require('axe-core');
const output = resolve('test-results/browser');
const paths = [
  ...new Set([
    ...Object.values(routes),
    ...jobProfiles.map((job) => jobPath(job.slug)),
    '/404.html',
  ]),
];
const viewports = [
  { width: 390, height: 844 },
  { width: 1440, height: 1000 },
];
const failures = [];
const results = [];

async function waitForPreview() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(origin);

      if (response.ok) {
        return;
      }
    } catch {
      // Preview startup can take a moment.
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  throw new Error('Astro preview did not start.');
}

function recordFailure(label, error) {
  const message = error instanceof Error ? error.message : String(error);

  failures.push({ label, message });
  console.error(`${label}: ${message}`);
}

function screenshotName(path, width) {
  const name = path
    .replace(/^\/+|\/+$/g, '')
    .replaceAll('/', '--')
    .replace('.html', '');

  return `${name || 'home'}-${width}.png`;
}

async function inspectPage(browser, path, viewport, fullReview) {
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  const externalRequests = [];

  page.on('pageerror', (error) => errors.push(error.message));
  page.on('requestfailed', (request) => errors.push(`Failed request: ${request.url()}`));
  page.on('request', (request) => {
    const url = new URL(request.url());

    if (['http:', 'https:'].includes(url.protocol) && url.origin !== origin) {
      externalRequests.push(request.url());
    }
  });
  page.on('response', (response) => {
    if (response.status() >= 400) {
      errors.push(`${response.status()} ${response.url()}`);
    }
  });

  const label = `${path} at ${viewport.width}px`;

  try {
    const response = await page.goto(new URL(path, origin).href, { waitUntil: 'networkidle' });

    assert.ok(response?.ok(), 'Expected a successful page response');

    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images).map(async (image) => {
          image.loading = 'eager';

          try {
            await image.decode();
          } catch {
            // The broken-image assertion below reports failed assets.
          }
        }),
      );
    });

    const layout = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      headingCount: document.querySelectorAll('h1').length,
      mainCount: document.querySelectorAll('main').length,
      title: document.title,
      lang: document.documentElement.lang,
      robots: document.querySelector('meta[name="robots"]')?.getAttribute('content'),
      brokenImages: Array.from(document.images)
        .filter((image) => !image.complete || image.naturalWidth === 0)
        .map((image) => image.src),
      overflow: Array.from(document.querySelectorAll('body *'))
        .filter((element) => {
          const rect = element.getBoundingClientRect();

          return rect.width > 0 && rect.right > window.innerWidth + 2;
        })
        .slice(0, 8)
        .map((element) => element.className.toString()),
      resources: performance
        .getEntriesByType('resource')
        .reduce((bytes, entry) => bytes + (entry.transferSize ?? 0), 0),
    }));

    const serviceRows = await page.locator('.service-row').evaluateAll((rows) =>
      rows.map((row) => {
        const bounds = (selector) => row.querySelector(selector).getBoundingClientRect();
        const title = bounds('.service-row__title');
        const description = bounds('p');
        const link = bounds('.service-row__link');

        return {
          title: { x: title.x, width: title.width, bottom: title.bottom },
          description: { x: description.x, width: description.width, y: description.y },
          link: { x: link.x },
        };
      }),
    );

    for (const row of serviceRows) {
      assert.ok(row.description.width >= 160, 'Service description is too narrow');
      assert.ok(row.description.y >= row.title.bottom - 1, 'Service text overlaps its heading');

      if (viewport.width >= 1024) {
        assert.ok(Math.abs(row.description.x - row.title.x) <= 1, 'Service text is misaligned');
        assert.ok(
          Math.abs(row.description.width - row.title.width) <= 1,
          'Service description must fill the title column',
        );
        assert.ok(
          row.description.x + row.description.width <= row.link.x + 1,
          'Service description overlaps its link',
        );
      }
    }

    const fonts = await page.evaluate(async () => {
      const body = await document.fonts.load('400 18px "Atkinson Hyperlegible"');
      const heading = await document.fonts.load('500 32px "Crimson Pro"');

      return { body: body.length, heading: heading.length };
    });

    const violations = [];

    if (fullReview) {
      await page.screenshot({
        path: resolve(output, screenshotName(path, viewport.width)),
        fullPage: true,
      });
      await page.addScriptTag({ content: axe.source });

      const accessibility = await page.evaluate(async () => {
        return window.axe.run({
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
        });
      });

      for (const violation of accessibility.violations) {
        violations.push({
          id: violation.id,
          impact: violation.impact,
          targets: violation.nodes.map((node) => node.target),
        });
      }
    }

    results.push({ path, viewport, layout, fonts, violations, externalRequests, errors });
    assert.ok(
      layout.scrollWidth <= layout.width + 1,
      `Horizontal overflow: ${JSON.stringify(layout.overflow)}`,
    );
    assert.equal(layout.headingCount, 1, 'Expected one h1');
    assert.equal(layout.mainCount, 1, 'Expected one main landmark');
    assert.ok(layout.title && layout.lang.startsWith('de'));
    assert.equal(layout.robots, 'noindex, nofollow');
    assert.deepEqual(layout.brokenImages, []);
    assert.ok(fonts.body > 0 && fonts.heading > 0, 'Local fonts failed to load');
    assert.deepEqual(externalRequests, []);
    assert.deepEqual(errors, []);
    assert.deepEqual(violations, [], 'Automated accessibility violations');
    console.log(`PASS ${label}`);
  } catch (error) {
    recordFailure(label, error);
  } finally {
    await context.close();
  }
}

async function inspectNavigation(browser) {
  const context = await browser.newContext({ viewport: viewports[0], reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(origin);
    await page.keyboard.press('Tab');
    assert.equal(
      await page.evaluate(() => document.activeElement?.textContent?.trim()),
      'Zum Inhalt springen',
    );
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'main-content');

    const menu = page.locator('.mobile-menu');
    const toggle = menu.locator('summary');

    assert.equal(await menu.getAttribute('open'), null);
    await toggle.focus();
    await page.keyboard.press('Enter');
    assert.notEqual(await menu.getAttribute('open'), null);
    await page.keyboard.press('Enter');
    assert.equal(await menu.getAttribute('open'), null);
    await page.keyboard.press('Enter');
    await menu.getByRole('link', { name: 'Leistungen', exact: true }).click();
    await page.waitForURL(new URL(routes.services, origin).href);
    assert.equal(await menu.getAttribute('open'), null);
    await page.goto(new URL(routes.careAdvice, origin).href);

    const question = page.locator('.advice-faq summary').first();
    const disclosure = page.locator('.advice-faq details').first();

    await question.focus();
    await page.keyboard.press('Enter');
    assert.notEqual(await disclosure.getAttribute('open'), null);
    await page.keyboard.press('Enter');
    assert.equal(await disclosure.getAttribute('open'), null);
    console.log('PASS mobile navigation, skip link and FAQ keyboard interaction');
  } catch (error) {
    recordFailure('Keyboard navigation', error);
  } finally {
    await context.close();
  }
}

await mkdir(output, { recursive: true });
await waitForPreview();

const browser = await chromium.launch({ headless: true });

try {
  for (const viewport of viewports) {
    for (const path of paths) {
      await inspectPage(browser, path, viewport, true);
    }
  }

  for (const width of [320, 768, 1024, 1280]) {
    for (const path of [routes.home, routes.contact, routes.services, routes.careers]) {
      await inspectPage(browser, path, { width, height: 900 }, false);
    }
  }

  await inspectNavigation(browser);
} finally {
  await browser.close();
  await writeFile(resolve(output, 'report.json'), JSON.stringify({ results, failures }, null, 2));
}

assert.equal(failures.length, 0, JSON.stringify(failures, null, 2));
console.log(`Browser review complete: ${results.length} page checks.`);
