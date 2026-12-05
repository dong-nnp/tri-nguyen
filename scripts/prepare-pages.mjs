import { copyFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

// Next.js static export can write segment payloads as nested files while the
// browser requests a flat, dot-separated filename. Serve both on GitHub Pages.
async function prepareDirectory(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const child = join(directory, entry.name);
    if (entry.name.startsWith('__next.')) {
      await copySegments(child, directory, entry.name);
    } else if (entry.name !== '_next') {
      await prepareDirectory(child);
    }
  }
}

async function copySegments(directory, destination, prefix) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const source = join(directory, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) {
      await copySegments(source, destination, name);
    } else if (entry.name.endsWith('.txt')) {
      await copyFile(source, join(destination, name));
    }
  }
}

await prepareDirectory('out');
