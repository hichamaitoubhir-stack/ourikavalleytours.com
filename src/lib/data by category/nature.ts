
import type { Experience } from '../data';

export const cyclingExperiences: Experience[] = [
  // Ourika Valley Cycling Experience
  {
  id: 'ourika-valley-cycling',
  slug: 'cycling-experience-ourika-valley',

  title: {
    en: 'Ourika Valley Cycling Experience',
    fr: 'Expérience à vélo dans la vallée de l’Ourika',
    es: 'Experiencia en bicicleta por el Valle de Ourika',
  },

  shortDesc: {
    en: 'Discover Berber villages, mountain roads and beautiful landscapes on a guided cycling adventure.',
    fr: 'Découvrez les villages berbères, les routes de montagne et de magnifiques paysages lors d’une balade guidée à vélo.',
    es: 'Descubre pueblos bereberes, caminos de montaña y paisajes increíbles en una aventura guiada en bicicleta.',
  },

  longDesc: {
    en: 'Explore the beautiful Ourika Valley on two wheels. Ride through traditional Berber villages, follow peaceful mountain roads, pass terraced fields and enjoy spectacular views of the Atlas Mountains. Along the way, discover local life, meet welcoming villagers and experience the valley at your own pace. Whether you are an occasional cyclist or an outdoor enthusiast, this experience offers a memorable way to discover the natural beauty of the Atlas Mountains.',
    fr: 'Explorez la magnifique vallée de l’Ourika à vélo. Traversez des villages berbères traditionnels, empruntez des routes de montagne paisibles, longez des champs en terrasses et admirez les superbes panoramas sur les montagnes de l’Atlas. En chemin, découvrez la vie locale, rencontrez les habitants et profitez de la vallée à votre rythme. Une expérience idéale pour découvrir la beauté naturelle de l’Atlas.',
    es: 'Explora el hermoso Valle de Ourika sobre dos ruedas. Pedalea por pueblos bereberes tradicionales, recorre tranquilas carreteras de montaña, atraviesa campos en terrazas y disfruta de impresionantes vistas del Atlas. Durante el recorrido descubrirás la vida local, conocerás a sus habitantes y disfrutarás del valle a tu propio ritmo. Una experiencia inolvidable para descubrir la naturaleza del Atlas.',
  },

  category: 'nature',
  duration: '3-4 hours',
  price: 35,
  difficulty: 'Moderate',
  groupSize: '2-8 guests',

  image: '/images/agafay/cycling.webp',

  gallery: [
    '/images/ourika-cycling.jpg',
    '/images/cycling-atlas.jpg',
    '/images/ourika-valley.jpg',
    '/images/berber-village.jpg',
    '/images/atlas-mountains.jpg',
    '/images/ourika-river.jpg',
  ],

  highlights: {
    en: [
      'Guided cycling through the Ourika Valley',
      'Discover traditional Berber villages',
      'Spectacular Atlas Mountain views',
      'Ride through beautiful countryside and terraced fields',
      'Discover local culture and everyday village life',
      'Photo stops at beautiful viewpoints',
    ],
    fr: [
      'Balade guidée à vélo dans la vallée de l’Ourika',
      'Découverte des villages berbères traditionnels',
      'Magnifiques panoramas sur les montagnes de l’Atlas',
      'Parcours à travers la campagne et les champs en terrasses',
      'Découverte de la culture locale et de la vie quotidienne',
      'Arrêts photos aux plus beaux points de vue',
    ],
    es: [
      'Ruta guiada en bicicleta por el Valle de Ourika',
      'Descubre pueblos bereberes tradicionales',
      'Impresionantes vistas de las montañas del Atlas',
      'Pedalea entre paisajes rurales y campos en terrazas',
      'Descubre la cultura local y la vida cotidiana de los pueblos',
      'Paradas para hacer fotografías en lugares panorámicos',
    ],
  },

  itinerary: [
    {
      time: '09:00',
      title: {
        en: 'Welcome & Cycling Preparation',
        fr: 'Accueil et préparation du vélo',
        es: 'Bienvenida y preparación',
      },
      desc: {
        en: 'Meet your local guide, get your bicycle and helmet, and receive a short introduction to the route and safety instructions.',
        fr: 'Rencontrez votre guide local, récupérez votre vélo et votre casque, puis découvrez le parcours et les consignes de sécurité.',
        es: 'Conoce a tu guía local, recoge tu bicicleta y casco, y recibe una breve explicación de la ruta y las instrucciones de seguridad.',
      },
    },
    {
      time: '09:30',
      title: {
        en: 'Cycling Through Berber Villages',
        fr: 'À vélo à travers les villages berbères',
        es: 'Pedaleando por pueblos bereberes',
      },
      desc: {
        en: 'Begin your cycling adventure through traditional villages and beautiful mountain landscapes. Discover local architecture, terraced fields and the peaceful atmosphere of the valley.',
        fr: 'Commencez votre aventure à vélo à travers les villages traditionnels et les magnifiques paysages de montagne. Découvrez l’architecture locale, les champs en terrasses et l’atmosphère paisible de la vallée.',
        es: 'Comienza tu aventura en bicicleta atravesando pueblos tradicionales y hermosos paisajes de montaña. Descubre la arquitectura local, los campos en terrazas y la tranquilidad del valle.',
      },
    },
    {
      time: '11:00',
      title: {
        en: 'Local Stops & Panoramic Views',
        fr: 'Arrêts locaux et panoramas',
        es: 'Paradas locales y vistas panorámicas',
      },
      desc: {
        en: 'Take a break at beautiful viewpoints, enjoy the fresh mountain air and discover more about Amazigh traditions and local life.',
        fr: 'Faites une pause aux plus beaux points de vue, profitez de l’air frais de la montagne et découvrez les traditions amazighes et la vie locale.',
        es: 'Haz una pausa en los mejores miradores, disfruta del aire fresco de la montaña y descubre las tradiciones amazigh y la vida local.',
      },
    },
    {
      time: '12:00',
      title: {
        en: 'Return & Relax',
        fr: 'Retour et détente',
        es: 'Regreso y descanso',
      },
      desc: {
        en: 'Complete your cycling route and return to the starting point. Enjoy some free time to relax and take in the beautiful surroundings.',
        fr: 'Terminez votre parcours à vélo et retournez au point de départ. Profitez d’un moment libre pour vous détendre et admirer les environs.',
        es: 'Termina la ruta en bicicleta y regresa al punto de partida. Disfruta de un rato libre para relajarte y contemplar el entorno.',
      },
    },
  ],

  included: {
    en: [
      'Bicycle rental',
      'Helmet',
      'Local cycling guide',
      'Basic safety briefing',
    ],
    fr: [
      'Location de vélo',
      'Casque',
      'Guide cycliste local',
      'Briefing de sécurité',
    ],
    es: [
      'Alquiler de bicicleta',
      'Casco',
      'Guía ciclista local',
      'Instrucciones básicas de seguridad',
    ],
  },

  notIncluded: {
    en: [
      'Transport from Marrakech',
      'Food and drinks',
      'Personal expenses',
    ],
    fr: [
      'Transport depuis Marrakech',
      'Repas et boissons',
      'Dépenses personnelles',
    ],
    es: [
      'Transporte desde Marrakech',
      'Comida y bebidas',
      'Gastos personales',
    ],
  },

  rating: 4.95,
  reviewsCount: 0,
  featured: false,
},
];

export const motoExperiences: Experience[] = [
  // Ourika Valley Cycling Experience
  {
  id: 'ourika-valley-expidition',
  slug: 'cycling-experience-ourika-valley',

  title: {
    en: 'Ourika Valley expidition Experience',
    fr: 'Expérience à moto dans la vallée de l’Ourika',
    es: 'Experiencia en moto por el Valle de Ourika',
  },

  shortDesc: {
    en: 'Discover Berber villages, mountain roads and beautiful landscapes on a guided cycling adventure.',
    fr: 'Découvrez les villages berbères, les routes de montagne et de magnifiques paysages lors d’une balade guidée à vélo.',
    es: 'Descubre pueblos bereberes, caminos de montaña y paisajes increíbles en una aventura guiada en bicicleta.',
  },

  longDesc: {
    en: 'Explore the beautiful Ourika Valley on two wheels. Ride through traditional Berber villages, follow peaceful mountain roads, pass terraced fields and enjoy spectacular views of the Atlas Mountains. Along the way, discover local life, meet welcoming villagers and experience the valley at your own pace. Whether you are an occasional cyclist or an outdoor enthusiast, this experience offers a memorable way to discover the natural beauty of the Atlas Mountains.',
    fr: 'Explorez la magnifique vallée de l’Ourika à vélo. Traversez des villages berbères traditionnels, empruntez des routes de montagne paisibles, longez des champs en terrasses et admirez les superbes panoramas sur les montagnes de l’Atlas. En chemin, découvrez la vie locale, rencontrez les habitants et profitez de la vallée à votre rythme. Une expérience idéale pour découvrir la beauté naturelle de l’Atlas.',
    es: 'Explora el hermoso Valle de Ourika sobre dos ruedas. Pedalea por pueblos bereberes tradicionales, recorre tranquilas carreteras de montaña, atraviesa campos en terrazas y disfruta de impresionantes vistas del Atlas. Durante el recorrido descubrirás la vida local, conocerás a sus habitantes y disfrutarás del valle a tu propio ritmo. Una experiencia inolvidable para descubrir la naturaleza del Atlas.',
  },

  category: 'nature',
  duration: '3-4 hours',
  price: 35,
  difficulty: 'Moderate',
  groupSize: '2-8 guests',

  image: '/images/agafay/cycling.webp',

  gallery: [
    '/images/ourika-cycling.jpg',
    '/images/cycling-atlas.jpg',
    '/images/ourika-valley.jpg',
    '/images/berber-village.jpg',
    '/images/atlas-mountains.jpg',
    '/images/ourika-river.jpg',
  ],

  highlights: {
    en: [
      'Guided cycling through the Ourika Valley',
      'Discover traditional Berber villages',
      'Spectacular Atlas Mountain views',
      'Ride through beautiful countryside and terraced fields',
      'Discover local culture and everyday village life',
      'Photo stops at beautiful viewpoints',
    ],
    fr: [
      'Balade guidée à vélo dans la vallée de l’Ourika',
      'Découverte des villages berbères traditionnels',
      'Magnifiques panoramas sur les montagnes de l’Atlas',
      'Parcours à travers la campagne et les champs en terrasses',
      'Découverte de la culture locale et de la vie quotidienne',
      'Arrêts photos aux plus beaux points de vue',
    ],
    es: [
      'Ruta guiada en bicicleta por el Valle de Ourika',
      'Descubre pueblos bereberes tradicionales',
      'Impresionantes vistas de las montañas del Atlas',
      'Pedalea entre paisajes rurales y campos en terrazas',
      'Descubre la cultura local y la vida cotidiana de los pueblos',
      'Paradas para hacer fotografías en lugares panorámicos',
    ],
  },

  itinerary: [
    {
      time: '09:00',
      title: {
        en: 'Welcome & Cycling Preparation',
        fr: 'Accueil et préparation du vélo',
        es: 'Bienvenida y preparación',
      },
      desc: {
        en: 'Meet your local guide, get your bicycle and helmet, and receive a short introduction to the route and safety instructions.',
        fr: 'Rencontrez votre guide local, récupérez votre vélo et votre casque, puis découvrez le parcours et les consignes de sécurité.',
        es: 'Conoce a tu guía local, recoge tu bicicleta y casco, y recibe una breve explicación de la ruta y las instrucciones de seguridad.',
      },
    },
    {
      time: '09:30',
      title: {
        en: 'Cycling Through Berber Villages',
        fr: 'À vélo à travers les villages berbères',
        es: 'Pedaleando por pueblos bereberes',
      },
      desc: {
        en: 'Begin your cycling adventure through traditional villages and beautiful mountain landscapes. Discover local architecture, terraced fields and the peaceful atmosphere of the valley.',
        fr: 'Commencez votre aventure à vélo à travers les villages traditionnels et les magnifiques paysages de montagne. Découvrez l’architecture locale, les champs en terrasses et l’atmosphère paisible de la vallée.',
        es: 'Comienza tu aventura en bicicleta atravesando pueblos tradicionales y hermosos paisajes de montaña. Descubre la arquitectura local, los campos en terrazas y la tranquilidad del valle.',
      },
    },
    {
      time: '11:00',
      title: {
        en: 'Local Stops & Panoramic Views',
        fr: 'Arrêts locaux et panoramas',
        es: 'Paradas locales y vistas panorámicas',
      },
      desc: {
        en: 'Take a break at beautiful viewpoints, enjoy the fresh mountain air and discover more about Amazigh traditions and local life.',
        fr: 'Faites une pause aux plus beaux points de vue, profitez de l’air frais de la montagne et découvrez les traditions amazighes et la vie locale.',
        es: 'Haz una pausa en los mejores miradores, disfruta del aire fresco de la montaña y descubre las tradiciones amazigh y la vida local.',
      },
    },
    {
      time: '12:00',
      title: {
        en: 'Return & Relax',
        fr: 'Retour et détente',
        es: 'Regreso y descanso',
      },
      desc: {
        en: 'Complete your cycling route and return to the starting point. Enjoy some free time to relax and take in the beautiful surroundings.',
        fr: 'Terminez votre parcours à vélo et retournez au point de départ. Profitez d’un moment libre pour vous détendre et admirer les environs.',
        es: 'Termina la ruta en bicicleta y regresa al punto de partida. Disfruta de un rato libre para relajarte y contemplar el entorno.',
      },
    },
  ],

  included: {
    en: [
      'Bicycle rental',
      'Helmet',
      'Local cycling guide',
      'Basic safety briefing',
    ],
    fr: [
      'Location de vélo',
      'Casque',
      'Guide cycliste local',
      'Briefing de sécurité',
    ],
    es: [
      'Alquiler de bicicleta',
      'Casco',
      'Guía ciclista local',
      'Instrucciones básicas de seguridad',
    ],
  },

  notIncluded: {
    en: [
      'Transport from Marrakech',
      'Food and drinks',
      'Personal expenses',
    ],
    fr: [
      'Transport depuis Marrakech',
      'Repas et boissons',
      'Dépenses personnelles',
    ],
    es: [
      'Transporte desde Marrakech',
      'Comida y bebidas',
      'Gastos personales',
    ],
  },

  rating: 4.95,
  reviewsCount: 0,
  featured: false,
},
];


