import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

import { previewImages } from '../src/config/previewImages.ts';

test('all configured preview images are local WebP assets', async () => {
  assert.equal(Object.keys(previewImages).length, 14);

  for (const [key, image] of Object.entries(previewImages)) {
    assert.equal(image.src, `/images/preview/${key}.webp`);

    const bytes = await readFile(new URL(`../dist${image.src}`, import.meta.url));

    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    assert.ok(bytes.length > 1000);
  }
});
