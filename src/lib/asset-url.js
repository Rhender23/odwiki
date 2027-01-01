// Adds a content hash to a style or script address, so browsers that cached an
// older copy fetch the new one as soon as the file changes.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const cache = new Map();

export function assetUrl(root, url) {
  if (!cache.has(url)) {
    const hash = createHash('sha256').update(fs.readFileSync(path.join(root, 'static', url))).digest('hex').slice(0, 10);
    cache.set(url, `${url}?v=${hash}`);
  }
  return cache.get(url);
}
