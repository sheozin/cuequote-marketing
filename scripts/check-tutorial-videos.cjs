/**
 * Every videoUrl in the tutorials must point at a file that exists.
 *
 * Six tutorials shipped pointing at videos that were never added. The page
 * only hides the player when videoUrl is empty, so a wrong path rendered a
 * dead player AND emitted VideoObject structured data with a contentUrl that
 * 404s — invisible in review, visible to Google.
 */
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'src', 'lib', 'tutorials');
const videos = path.join(__dirname, '..', 'public', 'videos');
const have = new Set(fs.readdirSync(videos));

let bad = 0;
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.ts'))) {
  const src = fs.readFileSync(path.join(dir, file), 'utf8');
  for (const m of src.matchAll(/videoUrl: '\/videos\/([^']+)'/g)) {
    // The .jpg is the cover on the overview card and the player. Without it
    // the cards were empty dark boxes.
    for (const f of [m[1], m[1].replace(/\.mp4$/, '.jpg')]) {
      if (!have.has(f)) {
        console.error(`  MISSING  ${file}  ->  /videos/${f}`);
        bad++;
      }
    }
  }
}

if (bad) {
  console.error(`\n${bad} tutorial video reference(s) point at files that do not exist.`);
  console.error('Add the video and its .jpg cover, or set videoUrl to an empty string until it exists.');
  process.exit(1);
}
console.log('All tutorial video references resolve to real files.');
