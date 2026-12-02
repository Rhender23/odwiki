// Copies static/ (styles, scripts, images) into dist/ unchanged.
import fs from 'node:fs';
import path from 'node:path';

export default function staticAssets(ctx) {
  const src = path.join(ctx.root, 'static');
  if (fs.existsSync(src)) fs.cpSync(src, ctx.dist, { recursive: true });
}
