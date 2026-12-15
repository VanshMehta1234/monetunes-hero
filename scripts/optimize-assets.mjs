import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

// Run once after placing original reference PNGs in public/brand.
// Originals are retained for provenance; only the WebP variants are rendered.
const brand = path.resolve('public/brand');
let originalBytes = 0;
let optimizedBytes = 0;
for (const file of await readdir(brand)) {
  if (!file.endsWith('.png')) continue;
  const input = await readFile(path.join(brand, file));
  const header = file.startsWith('monetunes-logo');
  const icon = file.startsWith('favicon') || file.startsWith('monetunes-icon');
  const result = await sharp(input)
    .resize({ width: header ? 320 : 160, height: header ? 64 : icon ? 160 : 112, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 88, alphaQuality: 100 })
    .toBuffer();
  await writeFile(path.join(brand, file.replace(/\.png$/, '.webp')), result);
  originalBytes += input.length;
  optimizedBytes += result.length;
}
console.log(JSON.stringify({ originalBytes, optimizedBytes }));
