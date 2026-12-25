const fs = require('fs');
const path = require('path');

const outDir = 'dist';
const site = 'https://ourikavalleytours.com';

const pages = [
  ['full-day-tours-from-marrakesh', 'Full-Day Tours from Marrakesh', 'Explore our full-day tours from Marrakesh.'],
  ['experiences', 'Morocco Experiences', 'Explore our tours and experiences in Morocco.'],
  ['desert-tours-from-marrakesh', 'Desert Tours from Marrakesh', 'Explore our desert tours from Marrakesh.'],

  // Blog pages
  ['blog', 'Morocco Travel Blog', 'Travel guides and tips about Morocco.'],
  ['blog/ourika-valley-travel-guide', 'Ourika Valley Travel Guide', 'Plan your visit to the Ourika Valley.'],
  ['blog/berber-culture-morocco', 'Berber Culture in Morocco', 'An introduction to Berber culture in Morocco.'],
  ['blog/ait-ben-haddou-morocco-travel-guide', 'Ait Ben Haddou Travel Guide', 'Plan your visit to Ait Ben Haddou.'],
  ['blog/atlas-mountains-morocco', 'Atlas Mountains Morocco Travel Guide', 'Discover the Atlas Mountains in Morocco with our travel guide.'],
  ['blog/full-guide-to-atlas-desert-tours-and-experiences', 'Atlas Mountains and desert Travel Guide', 'Discover Desert experienceson our travel guide.'],

  // Ourika Valley experiences
  ['experiences/setti-fatma-waterfalls-day-trip-from-marrakech', 'Setti Fatma Waterfalls Day Trip', 'Visit the Setti Fatma waterfalls on a day trip from Marrakech.'],
  ['experiences/three-valleys-day-trip-from-marrakech', 'Three Valleys Day Trip', 'Discover three valleys on a day trip from Marrakech.'],
  ['experiences/atlas-mountains-day-hike-from-marrakech', 'Atlas Mountains Day Hike', 'Hike in the Atlas Mountains on a day trip from Marrakech.'],
  ['experiences/moroccan-cooking-class-ourika-valley', 'Moroccan Cooking Class in Ourika Valley', 'Learn Moroccan cooking in the Ourika Valley.'],
  ['experiences/2-day-atlas-mountains-trek-from-marrakech', '2-Day Atlas Mountains Trek', 'Trek in the Atlas Mountains for 2 days from Marrakech.'],
  ['experiences/ouzoud-waterfalls-full-day-trip-from-marrakech', 'Ouzoud Waterfalls Day Trip', 'Visit the Ouzoud waterfalls on a full-day trip from Marrakech.'],
  ['experiences/atlas-mountains-agafay-desert-day-trip-from-marrakech', 'Atlas Mountains and Agafay Desert Day Trip', 'Discover the Atlas Mountains and Agafay Desert on a day trip from Marrakech.'],
  ['experiences/atlas-mountains-day-trip-with-cooking-class', 'Atlas Mountains Day Trip with Cooking Class', 'Explore the Atlas Mountains and enjoy a traditional Moroccan cooking class.'],

  // Desert experiences
  ['experiences/3-day-merzouga-sahara-desert-tour-from-marrakech', '3-Day Merzouga Sahara Desert Tour', 'Travel from Marrakech to the Merzouga desert over 3 days.'],
  ['experiences/ouarzazate-ait-ben-haddou-day-trip', 'Ouarzazate and Ait Ben Haddou Day Trip', 'See Ouarzazate and Ait Ben Haddou in one day.'],
  ['experiences/agafay-desert-day-tour-from-marrakech', 'Agafay Desert Day Tour', 'Visit the Agafay Desert on a day tour from Marrakech.'],
  ['experiences/ait-ben-haddou-day-trip-from-marrakech', 'Ait Ben Haddou Day Trip from Marrakech', 'Discover the UNESCO-listed Ait Ben Haddou on a day trip from Marrakech.'],

  // City tours
  ['experiences/essaouira-full-day-coastal-trip-from-marrakech', 'Essaouira Day Trip from Marrakech', 'Visit the coast at Essaouira on a full-day trip.'],
  ['experiences/marrakech-medina-souks-palaces-cultural-tour', 'Marrakech Medina, Souks and Palaces Tour', 'Explore the medina, souks and palaces of Marrakech.'],

  // Contact
  ['contact', 'Contact Ourika Valley Tours', 'Contact Ourika Valley Tours to plan your private Morocco experience.'],
 
  //imprint
      ['imprint', 'Imprint | Ourika Valley Tours', 'Legal notice and company information for Ourika Valley Tours.'],
      ['terms', 'Terms and Conditions | Ourika Valley Tours', 'Read the terms and conditions for booking tours with Ourika Valley Tours.'],
      ['privacy', 'Privacy Policy | Ourika Valley Tours', 'Learn how Ourika Valley Tours collects, uses and protects your personal data.']


];

const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');

for (const [slug, name, description] of pages) {
  const url = `${site}/${slug}`;
  const title = `${name} | Ourika Valley Tours`;
  const file = `${slug.split('/').pop()}.jpg`;
  const image = fs.existsSync(path.join(outDir, 'share', file)) ? file : 'default.jpg';

  const tags = `<link rel="canonical" href="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/share/${image}">
<meta name="twitter:card" content="summary_large_image">
</head>`;

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${title}</title>`)
    .replace(
      /<meta[^>]*name="description"[^>]*>/,
      () => `<meta name="description" content="${description}">`
    )
    .replace('</head>', () => tags)
    .replace(
      /<div id="root">\s*<\/div>/,
      () => `<div id="root"><h1>${name}</h1><p>${description}</p></div>`
    );

  const target = path.join(outDir, `${slug}.html`);

  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);

  console.log('created', target);
}

// Homepage
const homeTitle = 'Ourika Valley Tours | Atlas Mountains & Morocco Experiences';
const homeDescription = 'Authentic Ourika Valley tours 40 min from Marrakech: Berber village visits, cooking classes, Atlas hikes and waterfalls. Book direct with locals.';

const links = pages
  .map(([slug, name]) => `<li><a href="/${slug}">${name}</a></li>`)
  .join('\n');

const homeTags = `<link rel="canonical" href="${site}/">
<meta property="og:type" content="website">
<meta property="og:title" content="${homeTitle}">
<meta property="og:description" content="${homeDescription}">
<meta property="og:url" content="${site}/">
<meta property="og:image" content="${site}/share/default.jpg">
<meta name="twitter:card" content="summary_large_image">
</head>`;

const home = template
  .replace(/<meta[^>]*name="description"[^>]*>/, () => `<meta name="description" content="${homeDescription}">`)
  .replace('</head>', () => homeTags)
  .replace(/<div id="root">\s*<\/div>/, () => `<div id="root">
<h1>Ourika Valley Tours from Marrakech</h1>
<p>${homeDescription}</p>
<h2>Our tours and travel guides</h2>
<ul>${links}</ul>
</div>`);

fs.writeFileSync(path.join(outDir, 'index.html'), home);
console.log('updated homepage');