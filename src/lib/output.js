// Single place that writes to dist/. Generators call write(); nothing else touches the disk.
import fs from 'node:fs';
import path from 'node:path';

export function makeWriter(dist) {
  const written = [];
  const write = (urlPath, contents) => {
    let rel = urlPath.replace(/^\//, '');
    if (rel === '' || rel.endsWith('/')) rel += 'index.html';
    const full = path.join(dist, rel);
    if (!full.startsWith(dist)) throw new Error(`Refusing to write outside dist: ${urlPath}`);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, contents);
    written.push(rel);
  };
  return { write, written };
}

export function resetDist(dist) {
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });
}
