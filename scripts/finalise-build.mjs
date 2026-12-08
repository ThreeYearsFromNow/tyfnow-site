// Runs after `astro build`. On any build that may not be indexed (previews,
// pre-launch), adds an X-Robots-Tag header to every response as a second lock
// next to the robots meta tag and robots.txt.
import { appendFileSync, readFileSync } from 'node:fs';
import { isIndexable } from '../src/lib/indexing.mjs';

const file = new URL('../dist/_headers', import.meta.url);
const headers = readFileSync(file, 'utf8');
if (!isIndexable() && !headers.includes('X-Robots-Tag')) {
  appendFileSync(file, '\n# Added at build: this build is not indexable.\n/*\n  X-Robots-Tag: noindex, nofollow\n');
  console.log('finalise-build: noindex header added');
} else {
  console.log('finalise-build: indexable build');
}
