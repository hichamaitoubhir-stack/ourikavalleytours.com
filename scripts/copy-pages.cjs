const fs = require('fs');
const path = require('path');

const outDir = 'dist';
const site = 'https://ourikavalleytours.com';

const pages = [
  ['full-day-tours-from-marrakesh', 'Full-Day Tours from Marrakesh', 'Explore full-day tours from Marrakesh to mountains, waterfalls, desert landscapes and the coast. Find your next day trip and plan with us.'],
  ['experiences', 'Morocco Experiences', 'Browse our Morocco tours and experiences, from Atlas Mountain hikes and cooking classes to desert trips and city tours from Marrakech.'],
  ['desert-tours-from-marrakesh', 'Desert Tours from Marrakesh', 'Book private desert tours from Marrakesh to Merzouga or Zagora, with camel rides, desert camps and a private driver. Plan your trip with us.'],

  // Blog pages
  ['blog', 'Morocco Travel Blog', 'Read our Morocco travel guides and tips on the Ourika Valley, Atlas Mountains, Berber culture and desert trips to help you plan your visit.'],
  ['blog/ourika-valley-travel-guide', 'Ourika Valley Travel Guide', 'Plan your visit to the Ourika Valley with our guide to Berber villages, waterfalls, mountain scenery and getting there from Marrakech.'],
  ['blog/berber-culture-morocco', 'Berber Culture in Morocco', 'Discover Berber (Amazigh) culture in Morocco, including its language, traditions, food, crafts and village life in the Atlas Mountains.'],
  ['blog/ait-ben-haddou-morocco-travel-guide', 'Ait Ben Haddou Travel Guide', 'Plan your visit to Ait Ben Haddou with our guide to its history, famous kasbahs, the best time to go and how to get there from Marrakech.'],
  ['blog/atlas-mountains-morocco', 'Atlas Mountains Morocco Travel Guide', 'Discover Morocco’s Atlas Mountains with our travel guide to valleys, Berber villages, hiking, the best seasons and day trips from Marrakech.'],
  ['blog/full-guide-to-atlas-desert-tours-and-experiences', 'Atlas Mountains and Desert Travel Guide', 'Explore our full guide to Atlas Mountains and desert tours, with ideas for day trips, treks and overnight experiences from Marrakech.'],

  // Ourika Valley experiences
  ['experiences/setti-fatma-waterfalls-day-trip-from-marrakech', 'Setti Fatma Waterfalls Day Trip', 'Visit the Setti Fatma waterfalls on a day trip from Marrakech, with Ourika Valley scenery, Berber villages and a mountain walk.'],
  ['experiences/three-valleys-day-trip-from-marrakech', 'Three Valleys Day Trip', 'Discover three valleys on a day trip from Marrakech, with Atlas Mountain views, Berber villages and beautiful countryside along the way.'],
  ['experiences/atlas-mountains-day-hike-from-marrakech', 'Atlas Mountains Day Hike', 'Join an Atlas Mountains day hike from Marrakech and walk through valleys and Berber villages with wide mountain views.'],
  ['experiences/moroccan-cooking-class-ourika-valley', 'Moroccan Cooking Class in Ourika Valley', 'Learn to cook traditional Moroccan dishes in the Ourika Valley, then enjoy your meal surrounded by Atlas Mountain scenery.'],
  ['experiences/2-day-atlas-mountains-trek-from-marrakech', '2-Day Atlas Mountains Trek', 'Take a 2-day Atlas Mountains trek from Marrakech, walking through valleys and Berber villages with an overnight stay in the mountains.'],
  ['experiences/ouzoud-waterfalls-full-day-trip-from-marrakech', 'Ouzoud Waterfalls Day Trip', 'Visit the Ouzoud waterfalls on a full-day trip from Marrakech. Enjoy the viewpoints, riverside paths and Morocco’s countryside.'],
  ['experiences/atlas-mountains-agafay-desert-day-trip-from-marrakech', 'Atlas Mountains and Agafay Desert Day Trip', 'Combine the Atlas Mountains and Agafay Desert in one day trip from Marrakech, with valley scenery, Berber villages and rocky desert views.'],
  ['experiences/atlas-mountains-day-trip-with-cooking-class', 'Atlas Mountains Day Trip with Cooking Class', 'Explore the Atlas Mountains on a day trip and join a traditional Moroccan cooking class, then enjoy the meal you helped prepare.'],

  // Desert experiences
  ['experiences/3-day-merzouga-sahara-desert-tour-from-marrakech', '3-Day Merzouga Sahara Desert Tour', 'Travel from Marrakech to Merzouga on a 3-day Sahara tour across the High Atlas, with kasbahs, sand dunes and a night in the desert.'],
  ['experiences/ouarzazate-ait-ben-haddou-day-trip', 'Ouarzazate and Ait Ben Haddou Day Trip', 'See Ouarzazate and Ait Ben Haddou in one day, crossing the High Atlas to discover historic kasbahs and southern Morocco’s landscapes.'],
  ['experiences/agafay-desert-day-tour-from-marrakech', 'Agafay Desert Day Tour', 'Visit the Agafay Desert on a day tour from Marrakech and enjoy rocky desert landscapes and Atlas Mountain views close to the city.'],
  ['experiences/ait-ben-haddou-day-trip-from-marrakech', 'Ait Ben Haddou Day Trip from Marrakech', 'Discover UNESCO-listed Ait Ben Haddou on a day trip from Marrakech, crossing the High Atlas to explore its historic earthen kasbahs.'],

  // City tours
  ['experiences/essaouira-full-day-coastal-trip-from-marrakech', 'Essaouira Day Trip from Marrakech', 'Take a full-day trip from Marrakech to Essaouira and explore its medina, fishing harbour, sea walls and Atlantic coast.'],
  ['experiences/marrakech-medina-souks-palaces-cultural-tour', 'Marrakech Medina, Souks and Palaces Tour', 'Explore Marrakech on a cultural tour of the medina, lively souks and historic palaces, and discover the city’s history and crafts.'],

  // Contact
  ['contact', 'Contact Us', 'Contact Ourika Valley Tours to plan your private Morocco experience. Send us your travel dates, group size and the places you want to see.'],

  // Imprint terms and privacy
  
  ['imprint', 'Imprint', 'Find the legal notice for Ourika Valley Tours, including company information and contact details for the operator of this website.'],
  ['terms', 'Terms and Conditions', 'Read the terms and conditions for booking tours and experiences with Ourika Valley Tours before you confirm your trip.'],
  ['privacy', 'Privacy Policy', 'Learn how Ourika Valley Tours collects, uses, stores and protects your personal data when you visit our website or contact us.'],

 // Half-day experiences
 [
  'half-day-tours',
  'Half-Day Experiences in Marrakech & Ourika Valley',
  'Discover our half-day experiences near Marrakech, from cycling through the Ourika Valley to camel riding and quad biking in the Agafay Desert. Enjoy memorable adventures and authentic local experiences in a few hours.'
],

[
  'experiences/cycling-experience-ourika-valley',
  'Ourika Valley Cycling Experience',
  'Discover the beautiful Ourika Valley by bike, cycling through mountain landscapes, traditional Berber villages, and scenic countryside with a local guide.'
],
[
  'experiences/marrakech-hot-air-balloon-experience',
  'Marrakech Hot Air Balloon Experience',
  'Enjoy a breathtaking hot air balloon flight near Marrakech, taking in panoramic views of the Atlas Mountains and surrounding countryside from above.'
],
[
  'experiences/agafay-desert-camel-riding-experience',
  'Agafay Desert Camel Riding Experience',
  'Experience the rocky landscapes of the Agafay Desert on a traditional camel ride, enjoying beautiful desert views and an unforgettable escape from Marrakech.'
],
[
  'experiences/agafay-desert-quad-biking-experience',
  'Agafay Desert Quad Biking Experience',
  'Explore the rugged landscapes of the Agafay Desert on an exciting quad biking adventure, riding across rocky trails and enjoying panoramic views near Marrakech.'
],
];

// Menu added to every page
const nav = `<nav>
<a href="/">Home</a>
<a href="/experiences">Experiences</a>
<a href="/full-day-tours-from-marrakesh">Full Day</a>
<a href="/desert-tours-from-marrakesh">Desert Tours</a>
<a href="/blog">Blog</a>
<a href="/contact">Contact</a>
</nav>`;

const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');

for (const [slug, name, description] of pages) {
  const url = `${site}/${slug}`;
  const title = `${name} | Ourika Valley Tours`;
  const file = `${slug.split('/').pop()}.jpg`;
  const image = fs.existsSync(path.join(outDir, 'share', file)) ? file : 'default.jpg';

  const tags = `<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/share/${image}">
<meta name="twitter:card" content="summary_large_image">
</head>`;

  // Links to child pages (used by /blog and /experiences)
  const children = pages
    .filter(([s]) => s.startsWith(`${slug}/`))
    .map(([s, n]) => `<li><a href="/${s}">${n}</a></li>`)
    .join('\n');

  const list = children ? `<ul>${children}</ul>` : '';

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${title}</title>`)
    .replace(
      /<meta[^>]*name="description"[^>]*>/,
      () => `<meta name="description" content="${description}">`
    )
    .replace('</head>', () => tags)
    .replace(
      /<div id="root">\s*<\/div>/,
      () => `<div id="root">${nav}<h1>${name}</h1><p>${description}</p>${list}</div>`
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