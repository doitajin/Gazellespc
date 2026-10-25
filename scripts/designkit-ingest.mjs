/**
 * Ingests Designkit artifacts into public/images at exact target dimensions.
 *
 * Usage: node scripts/designkit-ingest.mjs <manifest.json>
 *
 * Manifest shape:
 *   [{ "title": "branding-designs.jpg", "url": "https://…", "target": "services/branding-designs.jpg" }, …]
 *
 * Designkit returns slightly-off pixel sizes (e.g. 1040x1376 for a 3:4 ask),
 * so every image is cover-cropped to the slot the site actually renders.
 */
import sharp from 'sharp';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = 'D:/gazelle/website/Gazelle';

/** Exact slot dimensions the components render. */
const SLOTS = {
  'services/': [1040, 1384],
  'industries/': [616, 462],
  'home/automation.jpg': [600, 300],
  'home/': [652, 434],
  'about/qualities/': [800, 600],
  'about/': [616, 462],
};

function slotFor(target) {
  if (SLOTS[target]) return SLOTS[target];
  for (const [prefix, size] of Object.entries(SLOTS)) {
    if (target.startsWith(prefix)) return size;
  }
  return [616, 462];
}

const manifestPath = process.argv[2];
if (!manifestPath) {
  console.error('usage: node scripts/designkit-ingest.mjs <manifest.json>');
  process.exit(1);
}

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
let done = 0;

for (const entry of manifest) {
  const target = entry.target;
  const [w, h] = entry.width && entry.height ? [entry.width, entry.height] : slotFor(target);
  const out = path.join(ROOT, 'public/images', target);
  await mkdir(path.dirname(out), { recursive: true });

  const res = await fetch(entry.url);
  if (!res.ok) {
    console.error(`FAIL ${target} — HTTP ${res.status}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());

  await sharp(buf)
    .resize(w, h, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true })
    .toFile(out);

  done++;
  console.log(`ok ${done}/${manifest.length} ${target} -> ${w}x${h}`);
}

console.log(`\n${done}/${manifest.length} written`);
