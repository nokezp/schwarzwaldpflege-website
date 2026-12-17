import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

import { previewImages } from '../src/config/previewImages.ts';

function readWebpDimensions(bytes) {
  const format = bytes.toString('ascii', 12, 16);

  if (format === 'VP8 ') {
    assert.equal(bytes.toString('hex', 23, 26), '9d012a');

    return {
      width: bytes.readUInt16LE(26) & 0x3fff,
      height: bytes.readUInt16LE(28) & 0x3fff,
    };
  }

  if (format === 'VP8L') {
    assert.equal(bytes[20], 0x2f);

    const dimensions = bytes.readUInt32LE(21);

    return {
      width: (dimensions & 0x3fff) + 1,
      height: ((dimensions >>> 14) & 0x3fff) + 1,
    };
  }

  if (format === 'VP8X') {
    return {
      width: bytes.readUIntLE(24, 3) + 1,
      height: bytes.readUIntLE(27, 3) + 1,
    };
  }

  throw new Error(`Unsupported WebP header: ${format}`);
}

test('all configured preview images are local WebP assets with the expected resolution', async () => {
  assert.equal(Object.keys(previewImages).length, 14);

  for (const [key, image] of Object.entries(previewImages)) {
    assert.equal(image.src, `/images/preview/${key}.webp`);

    const bytes = await readFile(new URL(`../dist${image.src}`, import.meta.url));

    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    assert.ok(bytes.length > 1000);

    const dimensions = readWebpDimensions(bytes);

    assert.deepEqual(dimensions, { width: image.width, height: image.height }, key);
    // These are the approved original Stitch preview sizes, not production assets.
    assert.ok(Math.max(dimensions.width, dimensions.height) >= 512, key);
  }
});
