const fs = require('fs');
const path = require('path');

const outDir = 'dist'; // change to 'build' if your output folder is build

const pages = [
  'full-day-tours-from-marrakesh',
  'experiences',
  'desert-tours-from-marrakesh',
  'blog',
  'blog/ourika-valley-travel-guide',
  'experiences/setti-fatma-waterfalls-day-trip-from-marrakech',
  'experiences/three-valleys-day-trip-from-marrakech',

  'experiences/3-day-merzouga-sahara-desert-tour-from-marrakech',
  'experiences/ouarzazate-ait-ben-haddou-day-trip',
  'experiences/atlas-mountains-day-hike-from-marrakech'

];

for (const page of pages) {
  const target = path.join(outDir, page + '.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(outDir, 'index.html'), target);
  console.log('created', target);
}