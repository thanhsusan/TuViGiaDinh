import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const mappings = [
  { pkg: 'sovana-geo-time', target: 'geo-time' },
  { pkg: 'sovana-kernel', target: 'kernel' },
  { pkg: 'sovana-solver', target: 'solver' },
];

for (const { pkg, target } of mappings) {
  const srcDir = path.join(rootDir, 'node_modules', pkg, 'data');
  const destDir = path.join(rootDir, 'public', 'sovana-data', target);

  if (!fs.existsSync(srcDir)) {
    console.warn(`[copy-sovana-data] Missing source directory: ${srcDir}`);
    continue;
  }

  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.isFile()) {
      fs.copyFileSync(path.join(srcDir, entry.name), path.join(destDir, entry.name));
    }
  }
}

console.log('[copy-sovana-data] Synced sovana-data assets into public/sovana-data/');
