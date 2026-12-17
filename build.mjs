import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');

const ALLOWED_EXTENSIONS = new Set([
  '.html',
  '.css',
  '.js',
  '.svg',
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.gif',
  '.ico',
  '.txt',
  '.xml',
  '.webmanifest'
]);

const EXCLUDED_FILES = new Set([
  'server.js',
  'build.mjs',
  'package.json',
  'package-lock.json',
  'vercel.json',
  'metadata.json'
]);

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

let copiedCount = 0;
for (const entry of fs.readdirSync(__dirname, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  if (entry.name.startsWith('.')) continue;
  if (EXCLUDED_FILES.has(entry.name)) continue;

  const ext = path.extname(entry.name).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) continue;

  fs.copyFileSync(path.join(__dirname, entry.name), path.join(distDir, entry.name));
  copiedCount++;
}

console.log(`Built static dist/ with ${copiedCount} site files.`);
