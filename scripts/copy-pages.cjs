const fs = require('fs');
const { Contact } = require('lucide-react');
const path = require('path');

const outDir = 'dist'; // change to 'build' if your output folder is build

const pages = [

  //desert experiences
  
  'experiences/3-day-merzouga-sahara-desert-tour-from-marrakech',
  'experiences/ouarzazate-ait-ben-haddou-day-trip',
  'experiences/agafay-desert-day-tour-from-marrakech',
  'experiences/ait-ben-haddou-day-trip-from-marrakech',


  'experiences',
  'full-day-tours-from-marrakesh',
  'desert-tours-from-marrakesh',
  

  'experiences/setti-fatma-waterfalls-day-trip-from-marrakech',
  'experiences/three-valleys-day-trip-from-marrakech',
  'experiences/atlas-mountains-day-hike-from-marrakech',
  'experiences/moroccan-cooking-class-ourika-valley',
  'experiences/2-day-atlas-mountains-trek-from-marrakech',
  'experiences/ouzoud-waterfalls-full-day-trip-from-marrakech',
  'experiences/atlas-mountains-agafay-desert-day-trip-from-marrakech',
  'experiences/atlas-mountains-day-trip-with-cooking-class',

  //cities tour
  'experiences/essaouira-full-day-coastal-trip-from-marrakech',
  'experiences/marrakech-medina-souks-palaces-cultural-tour',
  

  //blog
  'blog',
  'blog/ourika-valley-travel-guide',
  'blog/berber-culture-morocco',
  'blog/ait-ben-haddou-morocco-travel-guide',
  'blog/atlas-mountains-morocco',

  //Contact
  'https://ourikavalleytours.com/contact'

];

for (const page of pages) {
  const target = path.join(outDir, page + '.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(outDir, 'index.html'), target);
  console.log('created', target);
}