import fs from 'node:fs';
import path from 'node:path';

const androidRes = path.resolve('android', 'app', 'src', 'main', 'res');
const srcRes = path.resolve('resources', 'android');

if (!fs.existsSync(androidRes) || !fs.existsSync(srcRes)) {
  console.log('[icons] android/ or resources/android/ not found, skipping icon copy.');
  process.exit(0);
}

for (const entry of fs.readdirSync(srcRes, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const fromDir = path.join(srcRes, entry.name);
  const toDir = path.join(androidRes, entry.name);
  fs.mkdirSync(toDir, { recursive: true });
  for (const file of fs.readdirSync(fromDir)) {
    fs.copyFileSync(path.join(fromDir, file), path.join(toDir, file));
  }
}

const bgXml = path.join(androidRes, 'values', 'ic_launcher_background.xml');
fs.mkdirSync(path.dirname(bgXml), { recursive: true });
fs.writeFileSync(
  bgXml,
  `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#18191D</color>\n</resources>\n`,
  'utf8'
);
console.log('[icons] LookLab 3D launcher icons applied to android/app/src/main/res.');
