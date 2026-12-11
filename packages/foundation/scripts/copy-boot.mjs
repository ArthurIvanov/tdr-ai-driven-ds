import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src', 'tdr-theme-boot.js');
const dist = path.join(root, 'dist', 'tdr-theme-boot.js');
fs.mkdirSync(path.dirname(dist), { recursive: true });
fs.copyFileSync(src, dist);
