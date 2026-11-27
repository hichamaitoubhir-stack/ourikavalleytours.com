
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

  category: 'half-day',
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
    en: 'Ourika Valley moto Experience',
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

  category: 'half-day',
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

export const camelExperiences: Experience[] = [
  {
    id: 'agafay-camel-riding',
    slug: 'agafay-desert-camel-riding-experience',

    title: {
      en: 'Agafay Desert Camel Riding Experience',
      fr: 'Balade à dos de chameau dans le désert d’Agafay',
      es: 'Paseo en Camello por el Desierto de Agafay',
    },

    shortDesc: {
      en: 'Experience the magic of the Agafay Desert on a traditional camel ride, discover its rocky landscapes and enjoy breathtaking views of the Atlas Mountains.',
      fr: 'Vivez la magie du désert d’Agafay lors d’une balade traditionnelle à dos de chameau, découvrez ses paysages rocheux et admirez les montagnes de l’Atlas.',
      es: 'Vive la magia del desierto de Agafay con un paseo tradicional en camello, descubre sus paisajes rocosos y disfruta de las vistas del Atlas.',
    },

    longDesc: {
      en: 'Escape the busy streets of Marrakech and discover the unique landscapes of the Agafay Desert on a traditional camel riding adventure. Located just outside the Red City, Agafay offers a spectacular rocky desert environment with wide open horizons and beautiful views of the Atlas Mountains. Dress in traditional Moroccan clothing, meet your camel and begin a memorable ride across the desert landscape. Follow peaceful trails, enjoy photo opportunities and experience the traditional way of travelling through Morocco’s desert regions. Choose a morning, afternoon or sunset departure to enjoy the changing colours of the landscape. Whether you are travelling as a couple, with family or with friends, this experience offers a wonderful introduction to the atmosphere of the Moroccan desert.',

      fr: 'Échappez à l’agitation de Marrakech et découvrez les paysages uniques du désert d’Agafay lors d’une balade traditionnelle à dos de chameau. Situé à proximité de la ville rouge, Agafay offre un magnifique paysage désertique rocheux, de vastes horizons et de superbes vues sur les montagnes de l’Atlas. Portez une tenue marocaine traditionnelle, rencontrez votre chameau et partez pour une promenade mémorable à travers le désert. Suivez des pistes paisibles, profitez de beaux arrêts photos et découvrez une manière traditionnelle de voyager dans les régions désertiques du Maroc. Choisissez un départ le matin, l’après-midi ou au coucher du soleil.',

      es: 'Escapa del bullicio de Marrakech y descubre los paisajes únicos del desierto de Agafay con una experiencia tradicional de paseo en camello. Situado cerca de la Ciudad Roja, Agafay ofrece un impresionante paisaje desértico rocoso, amplios horizontes y hermosas vistas de las montañas del Atlas. Vístete con ropa tradicional marroquí, conoce a tu camello y comienza un paseo inolvidable por el desierto. Recorre senderos tranquilos, disfruta de paradas para fotografías y descubre una forma tradicional de viajar por las regiones desérticas de Marruecos. Elige una salida por la mañana, por la tarde o al atardecer.',
    },

    category: 'half-day',
    duration: '1-2 hours',
    price: 0, // Set your actual selling price
    difficulty: 'Easy',
    groupSize: '2-15 guests',

    image: '/images/agafay/camelsunsetagafay.jpg',

    gallery: [
      '/images/agafay/camelsunsetagafay.jpg',
      '/images/agafay/camel-desert.jpg',
      '/images/agafay/camel-sunset.jpg',
      '/images/agafay/desert-landscape.jpg',
      '/images/agafay/atlas-view.jpg',
    ],

    highlights: {
      en: [
        'Traditional camel ride in the Agafay Desert',
        'Discover Morocco’s beautiful rocky desert landscapes',
        'Enjoy panoramic views of the Atlas Mountains',
        'Wear traditional Moroccan desert clothing',
        'Photo opportunities with your camel',
        'Choose a morning, afternoon or sunset experience',
        'Ideal for couples, families and small groups',
      ],
      fr: [
        'Balade traditionnelle à dos de chameau dans le désert d’Agafay',
        'Découvrez les magnifiques paysages désertiques du Maroc',
        'Profitez de vues panoramiques sur les montagnes de l’Atlas',
        'Portez une tenue traditionnelle marocaine',
        'Possibilité de prendre des photos avec votre chameau',
        'Choisissez une expérience le matin, l’après-midi ou au coucher du soleil',
        'Idéal pour les couples, les familles et les petits groupes',
      ],
      es: [
        'Paseo tradicional en camello por el desierto de Agafay',
        'Descubre los hermosos paisajes desérticos de Marruecos',
        'Disfruta de vistas panorámicas de las montañas del Atlas',
        'Viste ropa tradicional marroquí',
        'Oportunidades para hacer fotografías con tu camello',
        'Elige una experiencia por la mañana, por la tarde o al atardecer',
        'Ideal para parejas, familias y grupos pequeños',
      ],
    },

    itinerary: [
      {
        time: '16:00',
        title: {
          en: 'Arrival & Traditional Welcome',
          fr: 'Accueil traditionnel',
          es: 'Llegada y bienvenida tradicional',
        },
        desc: {
          en: 'Arrive at the Agafay Desert meeting point, meet your local team and get ready for your camel riding adventure.',
          fr: 'Arrivez au point de rencontre dans le désert d’Agafay, rencontrez votre équipe locale et préparez-vous pour votre balade.',
          es: 'Llega al punto de encuentro en el desierto de Agafay, conoce al equipo local y prepárate para tu aventura.',
        },
      },
      {
        time: '16:15',
        title: {
          en: 'Traditional Moroccan Clothing',
          fr: 'Tenue marocaine traditionnelle',
          es: 'Vestimenta tradicional marroquí',
        },
        desc: {
          en: 'Try traditional Moroccan desert clothing and take memorable photographs before the ride.',
          fr: 'Essayez une tenue traditionnelle marocaine et prenez de belles photos avant la balade.',
          es: 'Prueba la vestimenta tradicional marroquí y haz fotografías antes del paseo.',
        },
      },
      {
        time: '16:30',
        title: {
          en: 'Camel Riding Adventure',
          fr: 'Balade à dos de chameau',
          es: 'Aventura en camello',
        },
        desc: {
          en: 'Meet your camel and enjoy a guided ride through the beautiful rocky landscapes of the Agafay Desert.',
          fr: 'Rencontrez votre chameau et profitez d’une balade guidée à travers les magnifiques paysages rocheux d’Agafay.',
          es: 'Conoce a tu camello y disfruta de un paseo guiado por los hermosos paisajes rocosos de Agafay.',
        },
      },
      {
        time: '17:15',
        title: {
          en: 'Panoramic Views & Photo Stops',
          fr: 'Panoramas et arrêts photos',
          es: 'Vistas panorámicas y fotografías',
        },
        desc: {
          en: 'Stop at beautiful viewpoints to admire the desert scenery and capture photographs with the Atlas Mountains in the distance.',
          fr: 'Faites une pause aux plus beaux points de vue pour admirer le désert et photographier les montagnes de l’Atlas.',
          es: 'Haz una pausa en los mejores miradores para admirar el desierto y fotografiar las montañas del Atlas.',
        },
      },
      {
        time: '17:45',
        title: {
          en: 'Traditional Moroccan Mint Tea',
          fr: 'Thé à la menthe marocain',
          es: 'Té de menta marroquí',
        },
        desc: {
          en: 'Relax after your ride and enjoy traditional Moroccan mint tea in a welcoming local setting.',
          fr: 'Détendez-vous après la balade et dégustez un thé à la menthe marocain dans un cadre accueillant.',
          es: 'Relájate después del paseo y disfruta de un té de menta marroquí en un ambiente acogedor.',
        },
      },
    ],

    included: {
      en: [
        'Camel ride',
        'Local camel handler',
        'Traditional Moroccan clothing',
        'Traditional mint tea',
        'Basic safety instructions',
      ],
      fr: [
        'Balade à dos de chameau',
        'Accompagnateur local',
        'Tenue marocaine traditionnelle',
        'Thé à la menthe traditionnel',
        'Consignes de sécurité',
      ],
      es: [
        'Paseo en camello',
        'Acompañante local',
        'Vestimenta tradicional marroquí',
        'Té de menta tradicional',
        'Instrucciones básicas de seguridad',
      ],
    },

    notIncluded: {
      en: [
        'Transport from Marrakech',
        'Meals and additional drinks',
        'Personal expenses',
        'Tips and gratuities',
      ],
      fr: [
        'Transport depuis Marrakech',
        'Repas et boissons supplémentaires',
        'Dépenses personnelles',
        'Pourboires',
      ],
      es: [
        'Transporte desde Marrakech',
        'Comidas y bebidas adicionales',
        'Gastos personales',
        'Propinas',
      ],
    },

    rating: 0,
    reviewsCount: 0,
    featured: true,
  },
];

export const ballonExperiences: Experience[] = [
  {
    id: 'marrakech-hot-air-balloon',
    slug: 'marrakech-hot-air-balloon-experience',

    title: {
      en: 'Marrakech Hot Air Balloon Experience',
      fr: 'Vol en montgolfière à Marrakech',
      es: 'Experiencia en Globo Aerostático en Marrakech',
    },

    shortDesc: {
      en: 'Experience the magic of a sunrise hot-air balloon flight over the landscapes surrounding Marrakech, with breathtaking views of the Atlas Mountains.',
      fr: 'Vivez la magie d’un vol en montgolfière au lever du soleil au-dessus des paysages de Marrakech, avec une vue spectaculaire sur les montagnes de l’Atlas.',
      es: 'Vive la magia de un vuelo en globo aerostático al amanecer sobre los paisajes de Marrakech, con impresionantes vistas de las montañas del Atlas.',
    },

    longDesc: {
      en: 'Discover Marrakech from a completely different perspective with an unforgettable hot-air balloon flight at sunrise. As the balloon gently rises above the Moroccan countryside, enjoy spectacular panoramic views of traditional villages, open landscapes and the majestic Atlas Mountains. Watch the first sunlight illuminate the mountains and surrounding plains while experiencing the peaceful sensation of floating above the ground. This is a unique opportunity to admire the natural beauty of Morocco from the sky and create lasting memories.',
      fr: 'Découvrez Marrakech sous un tout autre angle grâce à un vol inoubliable en montgolfière au lever du soleil. Alors que le ballon s’élève doucement au-dessus de la campagne marocaine, admirez les panoramas exceptionnels sur les villages traditionnels, les paysages ouverts et les majestueuses montagnes de l’Atlas. Observez les premières lumières du jour illuminer les montagnes et les plaines environnantes tout en profitant de la sensation paisible de flotter dans les airs. Une expérience unique pour découvrir la beauté naturelle du Maroc depuis le ciel.',
      es: 'Descubre Marrakech desde una perspectiva completamente diferente con un inolvidable vuelo en globo aerostático al amanecer. Mientras el globo se eleva suavemente sobre el campo marroquí, disfruta de impresionantes vistas panorámicas de pueblos tradicionales, paisajes abiertos y las majestuosas montañas del Atlas. Contempla cómo los primeros rayos del sol iluminan las montañas y las llanuras mientras experimentas la tranquilidad de volar por encima del paisaje. Una oportunidad única para admirar la belleza natural de Marruecos desde el cielo.',
    },

    category: 'half-day',
    duration: '3-4 hours',
    price: 0,
    difficulty: 'Easy',
    groupSize: '2-16 guests',

    image: '/images/balloon/marrakech-balloon.webp',

    gallery: [
      '/images/balloon/balloon-sunrise.jpg',
      '/images/balloon/atlas-mountains-balloon.jpg',
      '/images/balloon/marrakech-sky-view.jpg',
      '/images/balloon/hot-air-balloon-flight.jpg',
      '/images/balloon/balloon-landscape.jpg',
    ],

    highlights: {
      en: [
        'Sunrise hot-air balloon flight',
        'Spectacular panoramic views of the Atlas Mountains',
        'A unique aerial perspective of the Moroccan countryside',
        'Peaceful flight above traditional villages and open landscapes',
        'Professional balloon crew and safety briefing',
        'Unforgettable photography opportunities',
      ],
      fr: [
        'Vol en montgolfière au lever du soleil',
        'Panoramas spectaculaires sur les montagnes de l’Atlas',
        'Vue aérienne unique sur la campagne marocaine',
        'Vol paisible au-dessus des villages traditionnels et des paysages ouverts',
        'Équipe professionnelle et briefing de sécurité',
        'De magnifiques occasions de prendre des photos',
      ],
      es: [
        'Vuelo en globo aerostático al amanecer',
        'Vistas panorámicas espectaculares de las montañas del Atlas',
        'Una perspectiva aérea única del campo marroquí',
        'Vuelo tranquilo sobre pueblos tradicionales y paisajes abiertos',
        'Equipo profesional e instrucciones de seguridad',
        'Oportunidades increíbles para hacer fotografías',
      ],
    },

    itinerary: [
      {
        time: 'Sunrise',
        title: {
          en: 'Arrival & Welcome',
          fr: 'Arrivée et accueil',
          es: 'Llegada y bienvenida',
        },
        desc: {
          en: 'Arrive at the balloon launch site and meet the professional crew. Receive an introduction to the experience and the safety instructions before the flight.',
          fr: 'Arrivez sur le site de décollage et rencontrez l’équipe professionnelle. Découvrez le déroulement de l’expérience et les consignes de sécurité avant le vol.',
          es: 'Llega al lugar de despegue y conoce al equipo profesional. Recibe una introducción a la experiencia y las instrucciones de seguridad antes del vuelo.',
        },
      },
      {
        time: 'Early Morning',
        title: {
          en: 'Hot-Air Balloon Flight',
          fr: 'Vol en montgolfière',
          es: 'Vuelo en globo aerostático',
        },
        desc: {
          en: 'Take off gently and enjoy breathtaking views of the Moroccan countryside, traditional villages and the Atlas Mountains as the sun rises.',
          fr: 'Décollez en douceur et admirez les magnifiques paysages de la campagne marocaine, les villages traditionnels et les montagnes de l’Atlas au lever du soleil.',
          es: 'Despega suavemente y disfruta de impresionantes vistas del campo marroquí, los pueblos tradicionales y las montañas del Atlas mientras sale el sol.',
        },
      },
      {
        time: 'After Landing',
        title: {
          en: 'Landing & Experience Completion',
          fr: 'Atterrissage et fin de l’expérience',
          es: 'Aterrizaje y fin de la experiencia',
        },
        desc: {
          en: 'Enjoy a smooth landing with the crew and conclude your hot-air balloon adventure.',
          fr: 'Profitez d’un atterrissage en douceur avec l’équipe et terminez votre aventure en montgolfière.',
          es: 'Disfruta de un aterrizaje tranquilo con el equipo y concluye tu aventura en globo aerostático.',
        },
      },
    ],

    included: {
      en: [
        'Hot-air balloon flight',
        'Professional balloon pilot and crew',
        'Pre-flight safety briefing',
      ],
      fr: [
        'Vol en montgolfière',
        'Pilote et équipe professionnels',
        'Briefing de sécurité avant le vol',
      ],
      es: [
        'Vuelo en globo aerostático',
        'Piloto y equipo profesionales',
        'Instrucciones de seguridad antes del vuelo',
      ],
    },

    notIncluded: {
      en: [
        'Transport to and from the launch site',
        'Food and drinks',
        'Personal expenses',
      ],
      fr: [
        'Transport vers et depuis le site de décollage',
        'Repas et boissons',
        'Dépenses personnelles',
      ],
      es: [
        'Transporte desde y hasta el lugar de despegue',
        'Comida y bebidas',
        'Gastos personales',
      ],
    },

    rating: 0,
    reviewsCount: 0,
    featured: true,
  },
];



export const parashutExperiences: Experience[] = [
  {
    id: 'atlas-mountains-paragliding',
    slug: 'paragliding-atlas-mountains-marrakech',

    title: {
      en: 'Atlas Mountains Tandem Paragliding Experience',
      fr: 'Vol en Parapente Biplace dans les Montagnes de l’Atlas',
      es: 'Experiencia de Parapente Biplaza en las Montañas del Atlas',
    },

    shortDesc: {
      en: 'Enjoy an unforgettable tandem paragliding flight above the beautiful landscapes of the Atlas Mountains with a professional pilot.',
      fr: 'Vivez un vol inoubliable en parapente biplace au-dessus des magnifiques paysages de l’Atlas avec un pilote professionnel.',
      es: 'Disfruta de un inolvidable vuelo en parapente biplaza sobre los hermosos paisajes del Atlas junto a un piloto profesional.',
    },

    longDesc: {
      en: 'Discover the Atlas Mountains from the sky with an exciting tandem paragliding adventure. Take off from a mountain launch site alongside a qualified professional pilot and experience the freedom of flying above spectacular valleys, traditional Berber villages and dramatic mountain scenery. Enjoy breathtaking panoramic views, fresh mountain air and a unique perspective of Morocco’s natural beauty. No previous paragliding experience is required, making this an ideal adventure for first-time flyers and outdoor enthusiasts.',
      fr: 'Découvrez les montagnes de l’Atlas depuis le ciel grâce à une aventure exceptionnelle en parapente biplace. Décollez depuis un site de montagne aux côtés d’un pilote professionnel qualifié et profitez de la sensation de liberté en survolant de magnifiques vallées, des villages berbères traditionnels et des paysages montagneux spectaculaires. Admirez des panoramas à couper le souffle et découvrez la beauté naturelle du Maroc sous un angle unique. Aucune expérience préalable en parapente n’est nécessaire.',
      es: 'Descubre las montañas del Atlas desde el cielo con una emocionante aventura de parapente biplaza. Despega desde una zona de montaña junto a un piloto profesional cualificado y siente la libertad de volar sobre espectaculares valles, pueblos bereberes tradicionales y paisajes montañosos impresionantes. Disfruta de vistas panorámicas, aire fresco de montaña y una perspectiva única de la naturaleza de Marruecos. No necesitas experiencia previa, por lo que es una actividad ideal para quienes vuelan por primera vez.',
    },

    category: 'half-day',
    duration: '2-3 hours',
    price: 0,
    difficulty: 'Easy',
    groupSize: '1-8 guests',

    image: '/images/paragliding/atlas-paragliding.webp',

    gallery: [
      '/images/paragliding/paragliding-atlas.jpg',
      '/images/paragliding/tandem-paragliding.jpg',
      '/images/paragliding/mountain-flight.jpg',
      '/images/paragliding/atlas-valley-view.jpg',
      '/images/paragliding/paragliding-landscape.jpg',
    ],

    highlights: {
      en: [
        'Tandem paragliding with a professional pilot',
        'Spectacular aerial views of the Atlas Mountains',
        'Fly above beautiful valleys and mountain landscapes',
        'Experience the freedom of flying without previous experience',
        'Professional equipment and safety briefing',
        'Unforgettable photo opportunities from the sky',
      ],
      fr: [
        'Vol en parapente biplace avec un pilote professionnel',
        'Vues aériennes spectaculaires sur les montagnes de l’Atlas',
        'Survol de magnifiques vallées et paysages montagneux',
        'Découvrez les sensations du vol sans expérience préalable',
        'Équipement professionnel et briefing de sécurité',
        'Des occasions uniques de prendre des photos depuis le ciel',
      ],
      es: [
        'Vuelo en parapente biplaza con un piloto profesional',
        'Vistas aéreas espectaculares de las montañas del Atlas',
        'Vuelo sobre hermosos valles y paisajes montañosos',
        'Descubre la sensación de volar sin experiencia previa',
        'Equipo profesional e instrucciones de seguridad',
        'Oportunidades únicas para hacer fotografías desde el cielo',
      ],
    },

    itinerary: [
      {
        time: 'Morning',
        title: {
          en: 'Arrival & Welcome',
          fr: 'Arrivée et accueil',
          es: 'Llegada y bienvenida',
        },
        desc: {
          en: 'Meet your professional paragliding team at the agreed meeting point. Receive an introduction to the activity and learn about the flight conditions.',
          fr: 'Retrouvez votre équipe professionnelle de parapente au point de rendez-vous convenu. Découvrez le déroulement de l’activité et les conditions de vol.',
          es: 'Reúnete con el equipo profesional de parapente en el punto acordado. Conoce la actividad y las condiciones del vuelo.',
        },
      },
      {
        time: 'Before Take-off',
        title: {
          en: 'Safety Briefing & Preparation',
          fr: 'Briefing de sécurité et préparation',
          es: 'Instrucciones de seguridad y preparación',
        },
        desc: {
          en: 'Meet your tandem pilot, get fitted with the necessary equipment and receive clear instructions on take-off and landing.',
          fr: 'Rencontrez votre pilote biplace, équipez-vous du matériel nécessaire et recevez les consignes pour le décollage et l’atterrissage.',
          es: 'Conoce a tu piloto, prepara el equipo necesario y recibe instrucciones claras para el despegue y el aterrizaje.',
        },
      },
      {
        time: 'Flight Time',
        title: {
          en: 'Tandem Paragliding Flight',
          fr: 'Vol en parapente biplace',
          es: 'Vuelo en parapente biplaza',
        },
        desc: {
          en: 'Take off with your professional pilot and enjoy incredible views of the Atlas Mountains, valleys and surrounding countryside.',
          fr: 'Décollez avec votre pilote professionnel et profitez de vues incroyables sur les montagnes de l’Atlas, les vallées et la campagne environnante.',
          es: 'Despega junto a tu piloto profesional y disfruta de increíbles vistas de las montañas del Atlas, los valles y el paisaje de los alrededores.',
        },
      },
      {
        time: 'After Landing',
        title: {
          en: 'Landing & Experience Completion',
          fr: 'Atterrissage et fin de l’expérience',
          es: 'Aterrizaje y fin de la experiencia',
        },
        desc: {
          en: 'Land safely with your pilot and conclude your paragliding adventure with unforgettable memories.',
          fr: 'Atterrissez en toute sécurité avec votre pilote et terminez votre aventure en parapente avec des souvenirs inoubliables.',
          es: 'Aterriza de forma segura junto a tu piloto y termina tu aventura de parapente con recuerdos inolvidables.',
        },
      },
    ],

    included: {
      en: [
        'Tandem paragliding flight',
        'Professional tandem pilot',
        'Paragliding equipment',
        'Safety briefing and flight preparation',
      ],
      fr: [
        'Vol en parapente biplace',
        'Pilote professionnel',
        'Équipement de parapente',
        'Briefing de sécurité et préparation du vol',
      ],
      es: [
        'Vuelo en parapente biplaza',
        'Piloto profesional',
        'Equipo de parapente',
        'Instrucciones de seguridad y preparación del vuelo',
      ],
    },

    notIncluded: {
      en: [
        'Transport to and from the take-off location',
        'Food and drinks',
        'Photos and videos, unless included by the operator',
        'Personal expenses',
      ],
      fr: [
        'Transport vers et depuis le site de décollage',
        'Repas et boissons',
        'Photos et vidéos, sauf si elles sont incluses par le prestataire',
        'Dépenses personnelles',
      ],
      es: [
        'Transporte desde y hasta el lugar de despegue',
        'Comida y bebidas',
        'Fotos y vídeos, salvo que estén incluidos por el proveedor',
        'Gastos personales',
      ],
    },

    rating: 0,
    reviewsCount: 0,
    featured: true,
  },
];



export const quadExperiences: Experience[] = [
  {
    id: 'agafay-desert-quad-biking',
    slug: 'agafay-desert-quad-biking-experience',

    title: {
      en: 'Agafay Desert Quad Biking Experience',
      fr: 'Aventure en Quad dans le Désert d’Agafay',
      es: 'Experiencia en Quad por el Desierto de Agafay',
    },

    shortDesc: {
      en: 'Discover the rugged landscapes of the Agafay Desert on an exciting guided quad biking adventure with spectacular views of the Atlas Mountains.',
      fr: 'Explorez les paysages sauvages du désert d’Agafay lors d’une aventure guidée en quad avec de superbes vues sur les montagnes de l’Atlas.',
      es: 'Descubre los paisajes rocosos del desierto de Agafay en una emocionante aventura guiada en quad con impresionantes vistas del Atlas.',
    },

    longDesc: {
      en: 'Experience the thrill of quad biking through the spectacular landscapes of the Agafay Desert, just outside Marrakech. Follow your professional local guide across rocky trails, open desert plains and rolling hills while enjoying beautiful views of the Atlas Mountains. Whether you are a beginner or an experienced rider, this adventure offers an exciting way to explore Morocco’s unique desert scenery. Stop along the route to admire the landscape, take photographs and enjoy the freedom of riding through the open desert.',
      fr: 'Vivez des sensations fortes en quad à travers les paysages spectaculaires du désert d’Agafay, aux portes de Marrakech. Suivez votre guide local professionnel sur des pistes rocailleuses, des plaines désertiques et des collines vallonnées tout en admirant les magnifiques vues sur les montagnes de l’Atlas. Que vous soyez débutant ou expérimenté, cette aventure est une façon passionnante de découvrir les paysages uniques du Maroc. Faites des pauses pour admirer les panoramas et prendre des photos.',
      es: 'Vive la emoción de conducir un quad por los espectaculares paisajes del desierto de Agafay, cerca de Marrakech. Sigue a tu guía local profesional por caminos rocosos, extensas llanuras y colinas desérticas mientras disfrutas de las vistas de las montañas del Atlas. Tanto si eres principiante como si tienes experiencia, esta aventura es una forma emocionante de descubrir los paisajes únicos de Marruecos. Haz paradas para admirar el entorno y tomar fotografías.',
    },

    category: 'half-day',
    duration: '1-2 hours',
    price: 0,
    difficulty: 'Moderate',
    groupSize: '2-10 guests',

    image: '/images/agafay/agafay-excursion.png',

    gallery: [
      '/images/agafay/quad-desert.jpg',
      '/images/agafay/quad-atlas-mountains.jpg',
      '/images/agafay/quad-adventure.jpg',
      '/images/agafay/quad-desert-trails.jpg',
      '/images/agafay/quad-sunset.jpg',
    ],

    highlights: {
      en: [
        'Guided quad biking adventure in the Agafay Desert',
        'Ride across rocky desert trails and open landscapes',
        'Spectacular views of the Atlas Mountains',
        'Suitable for beginners and experienced riders',
        'Professional local quad guide',
        'Scenic stops for photographs',
      ],
      fr: [
        'Aventure guidée en quad dans le désert d’Agafay',
        'Parcours sur des pistes rocailleuses et des paysages ouverts',
        'Magnifiques vues sur les montagnes de l’Atlas',
        'Adapté aux débutants et aux pilotes expérimentés',
        'Guide local professionnel en quad',
        'Arrêts panoramiques pour prendre des photos',
      ],
      es: [
        'Aventura guiada en quad por el desierto de Agafay',
        'Recorre caminos rocosos y paisajes desérticos',
        'Impresionantes vistas de las montañas del Atlas',
        'Apto para principiantes y conductores experimentados',
        'Guía local profesional de quad',
        'Paradas panorámicas para hacer fotografías',
      ],
    },

    itinerary: [
      {
        time: 'Arrival',
        title: {
          en: 'Welcome & Preparation',
          fr: 'Accueil et préparation',
          es: 'Bienvenida y preparación',
        },
        desc: {
          en: 'Meet your local quad team at the starting point. Get introduced to your quad bike and prepare for your desert adventure.',
          fr: 'Retrouvez votre équipe locale au point de départ. Découvrez votre quad et préparez-vous pour votre aventure dans le désert.',
          es: 'Reúnete con el equipo local en el punto de salida. Conoce tu quad y prepárate para la aventura por el desierto.',
        },
      },
      {
        time: 'Before Riding',
        title: {
          en: 'Safety Briefing & Equipment',
          fr: 'Briefing de sécurité et équipement',
          es: 'Instrucciones de seguridad y equipo',
        },
        desc: {
          en: 'Receive your helmet and any other required protective equipment. Your guide explains how to operate the quad, basic riding techniques and safety rules before departure.',
          fr: 'Recevez votre casque et les équipements de protection nécessaires. Votre guide vous explique le fonctionnement du quad, les techniques de conduite de base et les règles de sécurité.',
          es: 'Recibe tu casco y el equipo de protección necesario. Tu guía te explicará cómo manejar el quad, las técnicas básicas de conducción y las normas de seguridad.',
        },
      },
      {
        time: 'During the Ride',
        title: {
          en: 'Quad Biking Across Agafay',
          fr: 'Balade en quad dans le désert d’Agafay',
          es: 'Ruta en quad por Agafay',
        },
        desc: {
          en: 'Follow your guide across the desert trails, rocky hills and open landscapes. Enjoy the scenery and stop at selected viewpoints for photographs.',
          fr: 'Suivez votre guide sur les pistes désertiques, les collines rocailleuses et les grands espaces. Profitez des paysages et faites des pauses aux points de vue pour prendre des photos.',
          es: 'Sigue a tu guía por los caminos del desierto, las colinas rocosas y los espacios abiertos. Disfruta del paisaje y haz paradas en miradores para tomar fotografías.',
        },
      },
      {
        time: 'End of Activity',
        title: {
          en: 'Return & Experience Completion',
          fr: 'Retour et fin de l’activité',
          es: 'Regreso y fin de la actividad',
        },
        desc: {
          en: 'Return to the starting point, hand back your equipment and conclude your quad biking adventure.',
          fr: 'Retournez au point de départ, rendez votre équipement et terminez votre aventure en quad.',
          es: 'Regresa al punto de partida, entrega el equipo y termina tu aventura en quad.',
        },
      },
    ],

    included: {
      en: [
        'Quad bike rental',
        'Professional local quad guide',
        'Helmet and required safety equipment',
        'Safety briefing and riding instructions',
        'Fuel for the activity',
      ],
      fr: [
        'Location du quad',
        'Guide local professionnel',
        'Casque et équipement de sécurité nécessaire',
        'Briefing et consignes de conduite',
        'Carburant pour l’activité',
      ],
      es: [
        'Alquiler del quad',
        'Guía local profesional',
        'Casco y equipo de seguridad necesario',
        'Instrucciones de seguridad y conducción',
        'Combustible para la actividad',
      ],
    },

    notIncluded: {
      en: [
        'Transport from Marrakech',
        'Food and drinks',
        'Photos and videos, unless provided by the operator',
        'Personal expenses',
        'Tips',
      ],
      fr: [
        'Transport depuis Marrakech',
        'Repas et boissons',
        'Photos et vidéos, sauf si elles sont proposées par le prestataire',
        'Dépenses personnelles',
        'Pourboires',
      ],
      es: [
        'Transporte desde Marrakech',
        'Comida y bebidas',
        'Fotos y vídeos, salvo que los ofrezca el proveedor',
        'Gastos personales',
        'Propinas',
      ],
    },

    rating: 0,
    reviewsCount: 0,
    featured: true,
  },
];



export const understartdinnerExperiences: Experience[] = [
  {
    id: 'agafay-desert-dinner-under-stars',
    slug: 'agafay-desert-dinner-under-the-stars',

    title: {
      en: 'Agafay Desert Dinner Under the Stars',
      fr: 'Dîner sous les Étoiles dans le Désert d’Agafay',
      es: 'Cena bajo las Estrellas en el Desierto de Agafay',
    },

    shortDesc: {
      en: 'Enjoy a magical Moroccan dinner in the Agafay Desert, surrounded by beautiful desert landscapes, traditional atmosphere and a spectacular night sky.',
      fr: 'Profitez d’un dîner marocain magique dans le désert d’Agafay, au cœur de magnifiques paysages désertiques et sous un ciel étoilé.',
      es: 'Disfruta de una mágica cena marroquí en el desierto de Agafay, rodeado de paisajes espectaculares y bajo un hermoso cielo estrellado.',
    },

    longDesc: {
      en: 'Escape the busy streets of Marrakech and discover the peaceful atmosphere of the Agafay Desert after sunset. Arrive at a traditional desert camp and enjoy an unforgettable Moroccan evening surrounded by rocky hills and open landscapes. Take in the changing colours of the sunset before sitting down to a delicious traditional Moroccan dinner under the stars. Experience the warm hospitality, beautiful setting and unique atmosphere of the desert at night. It is a wonderful way to discover Moroccan food and culture in a memorable setting.',
      fr: 'Échappez à l’agitation de Marrakech et découvrez l’atmosphère paisible du désert d’Agafay après le coucher du soleil. Rejoignez un camp traditionnel au cœur des collines rocailleuses et des grands espaces désertiques. Admirez les couleurs du coucher du soleil avant de savourer un délicieux dîner marocain traditionnel sous les étoiles. Profitez de l’hospitalité marocaine, du cadre magnifique et de l’ambiance unique du désert à la nuit tombée.',
      es: 'Escapa del bullicio de Marrakech y descubre la tranquilidad del desierto de Agafay después del atardecer. Llega a un campamento tradicional rodeado de colinas rocosas y paisajes abiertos. Contempla los colores del atardecer antes de disfrutar de una deliciosa cena tradicional marroquí bajo las estrellas. Vive la hospitalidad marroquí, el entorno espectacular y la atmósfera especial del desierto por la noche.',
    },

    category: 'cultural',
    duration: '4-5 hours',
    price: 0,
    difficulty: 'Easy',
    groupSize: '2-20 guests',

    image: '/images/agafay/desert-dinner-stars.webp',

    gallery: [
      '/images/agafay/desert-camp-night.jpg',
      '/images/agafay/agafay-sunset-dinner.jpg',
      '/images/agafay/moroccan-dinner.jpg',
      '/images/agafay/desert-candlelight.jpg',
      '/images/agafay/agafay-night-sky.jpg',
    ],

    highlights: {
      en: [
        'Traditional Moroccan dinner in the Agafay Desert',
        'Beautiful desert camp setting under the stars',
        'Spectacular sunset views over the rocky landscape',
        'Authentic Moroccan hospitality and atmosphere',
        'Traditional Moroccan food and local flavours',
        'A memorable evening away from the city',
      ],
      fr: [
        'Dîner marocain traditionnel dans le désert d’Agafay',
        'Magnifique campement sous les étoiles',
        'Superbes vues sur le coucher du soleil',
        'Hospitalité et ambiance marocaines authentiques',
        'Cuisine marocaine traditionnelle et saveurs locales',
        'Une soirée inoubliable loin de la ville',
      ],
      es: [
        'Cena tradicional marroquí en el desierto de Agafay',
        'Hermoso campamento bajo las estrellas',
        'Impresionantes vistas del atardecer sobre el paisaje rocoso',
        'Hospitalidad y ambiente marroquí auténticos',
        'Gastronomía tradicional marroquí y sabores locales',
        'Una velada inolvidable lejos de la ciudad',
      ],
    },

    itinerary: [
      {
        time: 'Late Afternoon',
        title: {
          en: 'Arrival at the Desert Camp',
          fr: 'Arrivée au campement dans le désert',
          es: 'Llegada al campamento del desierto',
        },
        desc: {
          en: 'Arrive at the Agafay Desert camp and enjoy the peaceful surroundings. Take time to admire the landscape and capture photographs as the sun begins to set.',
          fr: 'Arrivez au campement dans le désert d’Agafay et profitez du calme des environs. Prenez le temps d’admirer le paysage et de photographier les couleurs du coucher du soleil.',
          es: 'Llega al campamento del desierto de Agafay y disfruta de la tranquilidad del entorno. Tómate un tiempo para admirar el paisaje y fotografiar los colores del atardecer.',
        },
      },
      {
        time: 'Sunset',
        title: {
          en: 'Sunset & Desert Atmosphere',
          fr: 'Coucher du soleil et ambiance du désert',
          es: 'Atardecer y ambiente del desierto',
        },
        desc: {
          en: 'Enjoy the changing colours of the Agafay landscape as the sun disappears behind the hills. Relax and take in the unique desert atmosphere.',
          fr: 'Admirez les couleurs changeantes du paysage d’Agafay lorsque le soleil disparaît derrière les collines. Détendez-vous et profitez de l’atmosphère unique du désert.',
          es: 'Contempla cómo cambian los colores del paisaje de Agafay mientras el sol desaparece detrás de las colinas. Relájate y disfruta del ambiente único del desierto.',
        },
      },
      {
        time: 'Evening',
        title: {
          en: 'Traditional Moroccan Dinner',
          fr: 'Dîner marocain traditionnel',
          es: 'Cena tradicional marroquí',
        },
        desc: {
          en: 'Take your seat and enjoy a traditional Moroccan dinner in the beautiful setting of the desert camp. Discover local flavours and Moroccan hospitality.',
          fr: 'Installez-vous et savourez un dîner marocain traditionnel dans le magnifique cadre du campement. Découvrez les saveurs locales et l’hospitalité marocaine.',
          es: 'Siéntate y disfruta de una cena tradicional marroquí en el hermoso entorno del campamento. Descubre los sabores locales y la hospitalidad marroquí.',
        },
      },
      {
        time: 'Night',
        title: {
          en: 'Relax Under the Stars',
          fr: 'Détente sous les étoiles',
          es: 'Relax bajo las estrellas',
        },
        desc: {
          en: 'Enjoy the peaceful atmosphere of the desert at night before concluding your evening experience.',
          fr: 'Profitez de l’atmosphère paisible du désert pendant la nuit avant de terminer votre soirée.',
          es: 'Disfruta de la tranquilidad del desierto por la noche antes de finalizar tu experiencia.',
        },
      },
    ],

    included: {
      en: [
        'Traditional Moroccan dinner',
        'Access to the desert camp',
        'Dinner setting and seating',
      ],
      fr: [
        'Dîner marocain traditionnel',
        'Accès au campement dans le désert',
        'Espace et installation pour le dîner',
      ],
      es: [
        'Cena tradicional marroquí',
        'Acceso al campamento del desierto',
        'Espacio y mesa para la cena',
      ],
    },

    notIncluded: {
      en: [
        'Transport from Marrakech',
        'Additional drinks, unless specified in the menu',
        'Quad biking and camel riding',
        'Personal expenses',
        'Tips',
      ],
      fr: [
        'Transport depuis Marrakech',
        'Boissons supplémentaires, sauf indication contraire au menu',
        'Balade en quad et à dos de chameau',
        'Dépenses personnelles',
        'Pourboires',
      ],
      es: [
        'Transporte desde Marrakech',
        'Bebidas adicionales, salvo que estén incluidas en el menú',
        'Paseos en quad y en camello',
        'Gastos personales',
        'Propinas',
      ],
    },

    rating: 0,
    reviewsCount: 0,
    featured: true,
  },
];



