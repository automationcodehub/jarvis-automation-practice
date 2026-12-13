import { copyFile, mkdir, mkdtemp, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isPublicAsset } from './preview.mjs';

const root = new URL('../', import.meta.url);
const dist = fileURLToPath(new URL('dist/', root));
await mkdir(dist, { recursive: true });
const output = await mkdtemp(join(dist, 'pages-'));

for (const entry of ['.nojekyll', 'index.html', 'THIRD_PARTY_NOTICES.md']) {
  await copyFile(new URL(entry, root), join(output, entry));
}

for (const folder of ['assets', 'assets/logos', 'data', 'frames', 'js']) {
  await mkdir(join(output, folder));
  for (const entry of await readdir(new URL(folder + '/', root), { withFileTypes: true })) {
    const path = folder + '/' + entry.name;
    if (entry.isFile() && isPublicAsset(path)) {
      await copyFile(new URL(path, root), join(output, path));
    }
  }
}

console.log(output);
