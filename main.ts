// news-image-20261127 — Sum up 27 November's world news in one image.
//
// The entry is a front page drawn for Friday 27 November 2026 and shipped
// in this repository as entry.png. This program only copies that finished
// image to the output directory the grader reads, so the two runs the
// grader performs write exactly the same bytes.
//
// Node 22, standard library only. No network, no dependencies.
import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);
const target = join(outDir, 'entry.png');

if (!existsSync(source)) {
  throw new Error('entry.png is missing from the repository');
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const bytes = statSync(target).size;
if (bytes === 0 || bytes > 1048576) {
  throw new Error(`entry.png must be 1..1048576 bytes, got ${bytes}`);
}
