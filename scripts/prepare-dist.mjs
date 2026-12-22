import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');

const staticPaths = [
  'index.html',
  'admin',
  'assets',
  'css',
  'images',
  'js',
  '.nojekyll'
];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const item of staticPaths) {
  const source = join(root, item);
  if (!existsSync(source)) {
    console.warn('Skipping missing path:', item);
    continue;
  }
  cpSync(source, join(dist, item), { recursive: true });
}

const clinicSource = join(root, 'content', 'clinic.json');
if (!existsSync(clinicSource)) {
  console.error('content/clinic.json is missing.');
  process.exit(1);
}

const clinicJson = readFileSync(clinicSource, 'utf8');
mkdirSync(join(dist, 'data'), { recursive: true });
writeFileSync(join(dist, 'data', 'clinic.json'), clinicJson, 'utf8');

mkdirSync(join(dist, 'images', 'uploads'), { recursive: true });
writeFileSync(join(dist, 'images', 'uploads', '.gitkeep'), '', 'utf8');

console.log('Prepared dist/ for deployment (static site + data/clinic.json)');