import fs from 'node:fs';
import path from 'node:path';

const target = path.resolve('www', 'three.min.js');
const url = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';

if (fs.existsSync(target) && fs.statSync(target).size > 100_000) {
  console.log('[fetch-three] www/three.min.js already exists, skipping download.');
  process.exit(0);
}

console.log(`[fetch-three] Downloading ${url} ...`);
const res = await fetch(url);
if (!res.ok) {
  throw new Error(`Failed to download Three.js r128: HTTP ${res.status}`);
}
const buf = Buffer.from(await res.arrayBuffer());
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, buf);
console.log(`[fetch-three] Saved ${(buf.length / 1024).toFixed(1)} KB to www/three.min.js`);
