

 

export type Experience = {
  id: string;
  slug: string;
  title: { en: string; fr: string; es: string };
  shortDesc: { en: string; fr: string; es: string };
  longDesc: { en: string; fr: string; es: string };
  category: 'half-day' | 'full-day' | 'cultural' | 'nature'| 'Sahara-Desert';
  duration: string;
  price: number;
  originalPrice?: number;
  difficulty: 'Easy' | 'Moderate' | 'Active';
  groupSize: string;
  image: string;
  gallery: string[];
  highlights: { en: string[]; fr: string[]; es: string[] };
  itinerary: { time: string; title: { en: string; fr: string; es: string }; desc: { en: string; fr: string; es: string } }[];
  included: { en: string[]; fr: string[]; es: string[] };
  notIncluded: { en: string[]; fr: string[]; es: string[] };
  rating: number;
  reviewsCount: number;
  featured?: boolean;

};

export const experiences: Experience[] = [

  //cooking class
{
  // BASIC INFORMATION
  id: 'cooking-class',
  slug: 'traditional-moroccan-cooking-class',

  title: {
    en: 'Traditional Moroccan Cooking Class',
    fr: 'Cours de cuisine marocaine traditionnelle',
    es: 'Clase de cocina marroquí con Youssef y su madre',
  },

  shortDesc: {
    en: 'Learn to cook tagine & couscous with a Berber mama in her mountain home',
    fr: 'Apprenez à cuisiner le tagine et le couscous chez une maman berbère',
    es: 'Aprende a cocinar tajine y cuscús con una mamá bereber',
  },

  longDesc: {
    en: 'Step into Fatima’s kitchen — stone walls, wood fire, the scent of cumin and preserved lemon. Over 3 hours, you’ll shop the tiny Ourika market, pound spices in a brass mortar, slow-cook a chicken tagine with olives, and roll couscous by hand. It ends around a low table with mint tea, stories, and far too much food.',
    fr: 'Entrez dans la cuisine de Fatima — murs en pierre, feu de bois, parfum de cumin et citron confit. 3h pour acheter au marché, piler les épices, mijoter un tajine et rouler le couscous à la main.',
    es: 'Entra en la cocina de Fatima — muros de piedra, fuego de leña, aroma a comino y limón. 3 horas para comprar en el mercado, moler especias y cocinar tajine.',
  },

  // EXPERIENCE DETAILS
  category: 'cultural',
  duration: '3.5 hours',
  price: 25,
  difficulty: 'Easy',
  groupSize: '2-8 guests',

  // IMAGES
  image: '/images/cookingclasstable.jpg',

  gallery: [
    '/images/cookingclasstable.jpg',
    '/images/cookingClass.png',
    '/images/spices.jpg',
    '/images/bread.jpg',
    '/images/cooking.jpg',
    
    '/images/casa_berber.jpg',
   
    
    '/images/coookingclass.jpg'
  ],

  // HIGHLIGHTS
  highlights: {
    en: [
      'Local market visit (Mondays & Thursdays)',
      'Hands-on Moroccan cooking',
      'Traditional Berber dishes',
      '20-minute village walk',
      'Meet a local family and discover Amazigh culture',
    ],

    fr: [
      'Visite du marché (lundis et jeudis)',
      'Atelier de cuisine marocaine',
      'Plats traditionnels berbères',
      'Balade de 20 minutes dans le village',
      'Rencontre avec une famille locale et découverte de la culture amazighe',
    ],

    es: [
      'Visita al mercado (lunes y jueves)',
      'Taller práctico de cocina marroquí',
      'Platos tradicionales bereberes',
      'Paseo de 20 minutos por el pueblo',
      'Conoce a una familia local y descubre la cultura amazigh',
    ],
  },

  // ITINERARY
  itinerary: [
    {
      time: '10:00',

      title: {
        en: 'Market & Garden Visit',
        fr: 'Marché et jardin',
        es: 'Mercado y huerto',
      },

      desc: {
        en: 'Pick fresh herbs and seasonal vegetables. On Mondays and Thursdays, visit the local weekly market. On other days, shop at a traditional village store.',
        fr: 'Cueillez des herbes fraîches et des légumes de saison. Les lundis et jeudis, visitez le marché hebdomadaire local. Les autres jours, faites vos achats dans une petite épicerie du village.',
        es: 'Recoge hierbas frescas y verduras de temporada. Los lunes y jueves visitaremos el mercado semanal. Los demás días, compraremos en una pequeña tienda del pueblo.',
      },
    },

    {
      time: '11:00',

      title: {
        en: 'Village Walk & Cooking Class',
        fr: 'Balade au village et atelier cuisine',
        es: 'Paseo por el pueblo y clase de cocina',
      },

      desc: {
        en: 'Enjoy a 20-minute walk through the village and discover local traditions and daily life. Then, Youssef and his mother will welcome you into their Berber home for an authentic Moroccan cooking experience.',
        fr: 'Profitez d’une balade de 20 minutes dans le village pour découvrir les traditions et la vie locale. Ensuite, Youssef et sa mère vous accueilleront dans leur maison berbère pour une authentique expérience de cuisine marocaine.',
        es: 'Disfruta de un paseo de 20 minutos por el pueblo para descubrir las tradiciones y la vida local. Después, Youssef y su madre te recibirán en su casa bereber para vivir una auténtica experiencia de cocina marroquí.',
      },
    },

    {
      time: '13:00',

      title: {
        en: 'Lunch & Mint Tea',
        fr: 'Déjeuner et thé à la menthe',
        es: 'Almuerzo y té a la menta',
      },

      desc: {
        en: 'Enjoy the traditional meal you prepared together, followed by Moroccan mint tea. Then take a relaxing walk back through the village.',
        fr: 'Savourez le repas traditionnel que vous avez préparé ensemble, suivi d’un thé à la menthe marocain. Puis, profitez d’une agréable promenade pour retourner à travers le village.',
        es: 'Disfruta de la comida tradicional que habéis preparado juntos, seguida de un té a la menta marroquí. Después, regresaremos tranquilamente paseando por el pueblo.',
      },
    },
  ],

  // WHAT'S INCLUDED
  included: {
    en: [
      'All ingredients',
      'Market tour',
      'Lunch & tea',
      'Recipe PDF',
    ],
    fr: [
      'Ingrédients',
      'Tour du marché',
      'Déjeuner & thé',
      'Recettes PDF',
    ],
    es: [
      'Ingredientes',
      'Tour del mercado',
      'Almuerzo y té',
      'Recetas PDF',
    ],
  },

  // WHAT'S NOT INCLUDED
  notIncluded: {  
    en: ['Transport from Marrakech , unless selected'],
    fr: ['Transport depuis Marrakech'],
    es: ['Transporte desde Marrakech'],
  },

  // RATINGS & VISIBILITY
  rating: 4.97,
  reviewsCount: 312,
  featured: true,
  
},

//
{
  // BASIC INFORMATION
  id: 'hiking',
  slug: 'atlas-mountains-guided-hiking',

  title: {
    en: 'Guided Hiking in the Atlas Mountains',
    fr: 'Randonnée Guidée dans les Montagnes de l’Atlas',
    es: 'Senderismo Guiado en las Montañas del Atlas',
  },

  shortDesc: {
    en: 'Explore mountain trails, Berber villages and spectacular landscapes with a local Atlas Mountains guide',
    fr: 'Explorez les sentiers de montagne, les villages berbères et les paysages spectaculaires avec un guide local',
    es: 'Explora senderos de montaña, pueblos bereberes y paisajes espectaculares con un guía local',
  },

  longDesc: {
    en: 'Discover the beauty of the High Atlas Mountains on a guided hiking adventure through the Ourika Valley. Accompanied by an experienced local mountain guide, explore traditional Berber villages, walnut groves, mountain streams and scenic trails surrounded by spectacular peaks. Choose a gentle walk through the valley or a more challenging hike towards panoramic mountain viewpoints, depending on your fitness level and interests. Along the way, discover local traditions, mountain wildlife and the natural landscapes that make the Atlas Mountains one of Morocco’s most beautiful hiking destinations. Enjoy a relaxing tea break and breathtaking views before returning through the mountain trails.',

    fr: 'Découvrez la beauté du Haut Atlas lors d’une randonnée guidée dans la vallée de l’Ourika. Accompagné d’un guide local expérimenté, explorez les villages berbères, les noyers, les ruisseaux et les sentiers de montagne entourés de sommets spectaculaires. Choisissez une promenade tranquille dans la vallée ou une randonnée plus sportive vers de magnifiques panoramas, selon votre niveau. Découvrez les traditions locales et les paysages naturels du Haut Atlas.',

    es: 'Descubre la belleza del Alto Atlas con una excursión guiada por el valle de Ourika. Acompañado por un guía local experimentado, explora pueblos bereberes, bosques de nogales, arroyos y senderos rodeados de impresionantes montañas. Elige un paseo tranquilo por el valle o una ruta más exigente hacia miradores panorámicos, según tu condición física. Descubre las tradiciones locales y los paisajes naturales que hacen del Atlas uno de los mejores destinos de senderismo de Marruecos.',
  },

  // EXPERIENCE DETAILS
  category: 'nature',
  duration: '5-6 hours',
  price: 25,
  difficulty: 'Moderate',
  groupSize: '2-12 guests',

  // IMAGES
  image: '/images/yagoura.png',

  gallery: [
    '/images/yagoura.png',
    '/images/hiking.jpg',
    '/images/hero-atlas.jpg',
    '/images/ourika-river.jpg',
  ],

  // HIGHLIGHTS
  highlights: {
    en: [
      'Guided hiking through the beautiful High Atlas Mountains',
      'Discover traditional Berber villages and mountain landscapes',
      'Explore walnut groves, rivers and scenic mountain trails',
      'Choose hiking routes adapted to your fitness level',
      'Enjoy panoramic viewpoints and a traditional mountain tea break',
    ],

    fr: [
      'Randonnée guidée dans les magnifiques montagnes du Haut Atlas',
      'Découverte des villages berbères et des paysages montagnards',
      'Exploration des noyers, des rivières et des sentiers panoramiques',
      'Itinéraires adaptés à votre condition physique',
      'Panoramas exceptionnels et pause thé traditionnelle en montagne',
    ],

    es: [
      'Senderismo guiado por las montañas del Alto Atlas',
      'Descubre pueblos bereberes y paisajes de montaña',
      'Explora bosques de nogales, ríos y senderos panorámicos',
      'Rutas adaptadas a tu condición física',
      'Disfruta de vistas espectaculares y una pausa de té tradicional',
    ],
  },

  // ITINERARY
  itinerary: [
    {
      time: '08:30',

      title: {
        en: 'Meeting Point & Hiking Introduction',
        fr: 'Point de rencontre et introduction à la randonnée',
        es: 'Punto de encuentro e introducción al senderismo',
      },

      desc: {
        en: 'Meet your local mountain guide and begin with a short introduction to the route, safety instructions and the surrounding Atlas Mountains. Choose a hiking trail according to your experience and fitness level before starting the adventure.',
        fr: 'Rencontrez votre guide de montagne et découvrez l’itinéraire, les consignes de sécurité et les paysages environnants. Choisissez un sentier adapté à votre expérience et à votre condition physique.',
        es: 'Conoce a tu guía de montaña y descubre la ruta, las instrucciones de seguridad y los paisajes del Atlas. Elige un sendero adaptado a tu experiencia y condición física.',
      },
    },

    {
      time: '09:00',

      title: {
        en: 'Mountain Trails & Berber Villages',
        fr: 'Sentiers de montagne et villages berbères',
        es: 'Senderos de montaña y pueblos bereberes',
      },

      desc: {
        en: 'Walk through traditional mountain paths, walnut groves and small Berber villages. Discover local architecture, agricultural terraces and everyday life in the Atlas Mountains while enjoying beautiful views of the surrounding valley.',
        fr: 'Parcourez les sentiers traditionnels, les noyers et les petits villages berbères. Découvrez l’architecture locale, les terrasses agricoles et la vie quotidienne dans les montagnes de l’Atlas.',
        es: 'Camina por senderos tradicionales, bosques de nogales y pequeños pueblos bereberes. Descubre la arquitectura local, los campos en terrazas y la vida cotidiana en las montañas del Atlas.',
      },
    },

    {
      time: '11:00',

      title: {
        en: 'Mountain Viewpoints & Tea Break',
        fr: 'Points de vue panoramiques et pause thé',
        es: 'Miradores de montaña y pausa para el té',
      },

      desc: {
        en: 'Reach beautiful mountain viewpoints overlooking the Ourika Valley and surrounding peaks. Take a relaxing break, enjoy Moroccan mint tea and discover the local flora, mountain wildlife and traditions with your guide.',
        fr: 'Rejoignez de magnifiques points de vue sur la vallée de l’Ourika et les sommets environnants. Profitez d’une pause avec un thé à la menthe et découvrez la flore, la faune et les traditions locales.',
        es: 'Llega a hermosos miradores con vistas al valle de Ourika y las montañas cercanas. Disfruta de una pausa con té marroquí y descubre la flora, la fauna y las tradiciones locales.',
      },
    },

    {
      time: '13:30',

      title: {
        en: 'Mountain Descent & Local Lunch',
        fr: 'Descente de la montagne et déjeuner local',
        es: 'Descenso de montaña y almuerzo local',
      },

      desc: {
        en: 'Follow the mountain trails back towards the valley, enjoying the final landscapes and village views. Finish your hiking experience with an optional traditional Moroccan lunch at a local riverside restaurant.',
        fr: 'Reprenez les sentiers en direction de la vallée en profitant des derniers panoramas. Terminez votre randonnée par un déjeuner marocain traditionnel en option dans un restaurant au bord de la rivière.',
        es: 'Regresa por los senderos hacia el valle disfrutando de los últimos paisajes. Termina la experiencia con un almuerzo marroquí tradicional opcional en un restaurante junto al río.',
      },
    },
  ],

  // WHAT'S INCLUDED
  included: {
    en: [
      'Experienced local mountain guide',
      'Hiking poles',
      'Traditional tea break',
      'Basic safety equipment',
    ],

    fr: [
      'Guide de montagne local expérimenté',
      'Bâtons de randonnée',
      'Pause thé traditionnelle',
      'Équipement de sécurité de base',
    ],

    es: [
      'Guía de montaña local experimentado',
      'Bastones de senderismo',
      'Pausa de té tradicional',
      'Equipo básico de seguridad',
    ],
  },

  // WHAT'S NOT INCLUDED
  notIncluded: {
    en: ['Transport', 'Lunch', 'Personal expenses and gratuities'],
    fr: ['Transport', 'Déjeuner', 'Dépenses personnelles et pourboires'],
    es: ['Transporte', 'Almuerzo', 'Gastos personales y propinas'],
  },

  // RATINGS & VISIBILITY
  rating: 4.96,
  reviewsCount: 267,
  featured: true,
},

 //berber village visit
{
  // BASIC INFORMATION
  id: 'berber-village',
  slug: 'berber-village-visit',

  title: {
    en: 'Authentic Berber Village Immersion',
    fr: 'Immersion dans un village berbère authentique',
    es: 'Inmersión en un auténtico pueblo bereber',
  },

  shortDesc: {
    en: 'Discover traditional Berber life, visit a local family home and explore the culture of the Atlas Mountains',
    fr: 'Découvrez la vie berbère, visitez une maison familiale et explorez la culture du Haut Atlas',
    es: 'Descubre la vida bereber, visita una casa familiar y explora la cultura del Alto Atlas',
  },

  longDesc: {
    en: 'Discover the authentic lifestyle of Berber communities in Ourika Valley. Walk through traditional mountain villages, explore ancient irrigation channels and visit Brahim’s family home in Tnine Ourika. Learn how local families prepare traditional bread, work with wool and preserve their ancestral customs. Share Moroccan mint tea, homemade bread and stories while discovering the traditions and hospitality of the Amazigh people.',
    fr: 'Découvrez le mode de vie authentique des communautés berbères dans la vallée de l’Ourika. Parcourez les villages traditionnels, découvrez les anciens canaux d’irrigation et visitez la maison de la famille de Brahim à Tnine Ourika. Apprenez les traditions du pain traditionnel, du travail de la laine et partagez un thé à la menthe dans une ambiance chaleureuse.',
    es: 'Descubre el estilo de vida auténtico de las comunidades bereberes en el valle de Ourika. Camina por pueblos tradicionales, descubre antiguos canales de riego y visita la casa de la familia de Brahim en Tnine Ourika. Aprende sobre la preparación del pan tradicional, el trabajo de la lana y comparte té marroquí mientras conoces las tradiciones amazigh.',
  },

  // EXPERIENCE DETAILS
  category: 'cultural',
  duration: '4 hours',
  price: 25,
  difficulty: 'Easy',
  groupSize: '2-10 guests',

  // IMAGES
  image: '/images/asguine_pueblo_atlas_mountains.png',

  gallery: [
    '/images/asguine_pueblo_atlas_mountains.png',
    '/images/berber-village.jpg',
    '/images/village2.jpg',
    '/images/ourika-river.jpg',
    '/images/tizi_noucheg_berber_village.jpg',
    '/images/yagour.jpg',
    '/images/asguine_village.jpg',
  ],

  // HIGHLIGHTS
  highlights: {
    en: [
      'Walk through traditional Berber villages in Ourika Valley',
      'Visit a local family home and experience Amazigh hospitality',
      'Discover traditional bread making in a clay oven',
      'Learn about wool preparation and Berber weaving',
      'Explore local traditions, agriculture and mountain life',
    ],

    fr: [
      'Promenade dans les villages berbères de la vallée de l’Ourika',
      'Visite d’une maison familiale et découverte de l’hospitalité amazighe',
      'Découverte de la préparation du pain dans un four en terre',
      'Initiation à la préparation de la laine et au tissage berbère',
      'Découverte des traditions, de l’agriculture et de la vie en montagne',
    ],

    es: [
      'Paseo por los pueblos bereberes del valle de Ourika',
      'Visita a una casa familiar y descubre la hospitalidad amazigh',
      'Descubre cómo se prepara el pan en un horno tradicional de barro',
      'Conoce la preparación de lana y el tejido bereber',
      'Explora las tradiciones, la agricultura y la vida en las montañas',
    ],
  },

  // ITINERARY
  itinerary: [
    {
      time: '09:00',

      title: {
        en: 'Village Walk & Local Traditions',
        fr: 'Balade au village et traditions locales',
        es: 'Paseo por el pueblo y tradiciones locales',
      },

      desc: {
        en: 'Explore traditional Berber villages, narrow paths and earthen houses. Discover terraced gardens, olive groves and ancient irrigation channels while learning about agriculture and everyday life in the Atlas Mountains.',
        fr: 'Explorez les villages berbères, les petits sentiers et les maisons en terre. Découvrez les jardins en terrasses, les oliveraies et les anciens canaux d’irrigation tout en découvrant la vie quotidienne dans le Haut Atlas.',
        es: 'Explora pueblos bereberes, pequeños senderos y casas tradicionales de tierra. Descubre jardines en terrazas, olivares y antiguos canales de riego mientras conoces la vida cotidiana en el Alto Atlas.',
      },
    },

    {
      time: '10:00',

      title: {
        en: 'Visit a Traditional Berber Family Home',
        fr: 'Visite d’une maison familiale berbère',
        es: 'Visita a una casa familiar bereber',
      },

      desc: {
        en: 'Meet Brahim’s family in Tnine Ourika and discover traditional Amazigh architecture, family customs and mountain hospitality. Learn about the history of communal granaries and how village communities have supported one another for generations.',
        fr: 'Rencontrez la famille de Brahim à Tnine Ourika et découvrez l’architecture amazighe, les traditions familiales et l’hospitalité montagnarde. Apprenez l’histoire des greniers collectifs et de la solidarité villageoise.',
        es: 'Conoce a la familia de Brahim en Tnine Ourika y descubre la arquitectura amazigh, las tradiciones familiares y la hospitalidad de montaña. Aprende sobre los antiguos graneros comunitarios y la solidaridad entre los habitantes.',
      },
    },

    {
      time: '11:00',

      title: {
        en: 'Traditional Bread & Berber Crafts',
        fr: 'Pain traditionnel et artisanat berbère',
        es: 'Pan tradicional y artesanía bereber',
      },

      desc: {
        en: 'Discover how local families prepare homemade bread in traditional clay ovens. Learn about wool preparation, carding and Berber rug weaving, and discover how these traditional skills are passed from one generation to another.',
        fr: 'Découvrez comment les familles préparent le pain maison dans les fours traditionnels en terre. Initiez-vous à la préparation de la laine et au tissage des tapis berbères, transmis de génération en génération.',
        es: 'Descubre cómo las familias preparan pan casero en hornos tradicionales de barro. Conoce la preparación de la lana y el tejido de alfombras bereberes, transmitidos de generación en generación.',
      },
    },

    {
      time: '12:00',

      title: {
        en: 'Moroccan Tea & Cultural Exchange',
        fr: 'Thé marocain et partage culturel',
        es: 'Té marroquí e intercambio cultural',
      },

      desc: {
        en: 'Enjoy Moroccan mint tea and freshly baked homemade bread with your hosts. Exchange stories, ask questions about Berber culture and discover the traditions, food and daily life of local mountain communities.',
        fr: 'Partagez un thé à la menthe et du pain fait maison avec vos hôtes. Échangez des histoires et découvrez la culture berbère, la cuisine et le quotidien des communautés montagnardes.',
        es: 'Disfruta de té marroquí y pan casero recién hecho con tus anfitriones. Comparte historias y descubre la cultura bereber, la gastronomía y la vida cotidiana de las comunidades de montaña.',
      },
    },
  ],

  // WHAT'S INCLUDED
  included: {
    en: [
      'Local Berber guide',
      'Traditional family home visit',
      'Moroccan tea & homemade bread',
      'Traditional crafts demonstration',
    ],
    fr: [
      'Guide berbère local',
      'Visite d’une maison familiale',
      'Thé marocain et pain fait maison',
      'Démonstration d’artisanat traditionnel',
    ],
    es: [
      'Guía bereber local',
      'Visita a una casa familiar',
      'Té marroquí y pan casero',
      'Demostración de artesanía tradicional',
    ],
  },

  // WHAT'S NOT INCLUDED
  notIncluded: {
    en: ['Transport from Marrakech', 'Lunch'],
    fr: ['Transport depuis Marrakech', 'Déjeuner'],
    es: ['Transporte desde Marrakech', 'Almuerzo'],
  },

  // RATINGS & VISIBILITY
  rating: 4.95,
  reviewsCount: 208,
  featured: true,
},

//farming


//setti fadma waterfall
{
  // BASIC INFORMATION
  id: 'waterfalls',
  slug: 'setti-fatma-waterfalls-excursion',

  title: {
    en: 'Setti Fatma Waterfalls & Ourika Valley Hike',
    fr: 'Randonnée aux Cascades de Setti Fatma et dans la Vallée de l’Ourika',
    es: 'Senderismo a las Cascadas de Setti Fatma en el Valle de Ourika',
  },

  shortDesc: {
    en: 'Discover the famous seven waterfalls, cross mountain streams and explore the beautiful landscapes of the Atlas Mountains',
    fr: 'Découvrez les sept cascades, traversez les ruisseaux de montagne et explorez les paysages du Haut Atlas',
    es: 'Descubre las siete cascadas, cruza arroyos de montaña y explora los paisajes del Alto Atlas',
  },

  longDesc: {
    en: 'Discover one of the most beautiful natural attractions in Ourika Valley with a guided hike to the famous seven waterfalls of Setti Fatma. Follow mountain trails, cross flowing streams and climb rocky paths surrounded by traditional Berber villages and spectacular Atlas Mountain scenery. Accompanied by a local mountain guide, discover hidden viewpoints, small waterfalls and the natural beauty of the valley. Take a break at a traditional mountain café overlooking the river, enjoy Moroccan mint tea and experience the welcoming atmosphere of this popular mountain village. A perfect adventure for nature lovers and travellers looking to explore the Atlas Mountains near Marrakech.',

    fr: 'Découvrez l’un des plus beaux sites naturels de la vallée de l’Ourika avec une randonnée guidée vers les célèbres sept cascades de Setti Fatma. Suivez les sentiers de montagne, traversez les ruisseaux et empruntez des chemins rocheux entourés de villages berbères et de magnifiques paysages du Haut Atlas. Accompagné d’un guide local, découvrez les cascades et les points de vue de la vallée. Profitez d’une pause dans un café traditionnel avec un thé à la menthe face à la rivière.',

    es: 'Descubre uno de los lugares naturales más bonitos del valle de Ourika con una caminata guiada hasta las famosas siete cascadas de Setti Fatma. Sigue senderos de montaña, cruza pequeños arroyos y sube por caminos rocosos rodeados de pueblos bereberes y espectaculares paisajes del Atlas. Acompañado por un guía local, descubre cascadas y miradores naturales. Disfruta de una pausa en un café tradicional junto al río con un té marroquí.',
  },

  // EXPERIENCE DETAILS
  category: 'nature',
  duration: '3 hours',
  price: 19,
  difficulty: 'Moderate',
  groupSize: '2-15 guests',

  // IMAGES
  image: '/images/rio_de_ourika_atlas.jpg',

  gallery: [
    '/images/fullhero.jpg', '/images/hiking.jpg', '/images/ourikavalle.jpeg', '/images/rio_de_ourika_atlas.jpg','/images/Valle-de-Ourika.jpg','/images/ourikavalley.jpg', '/images/mint-tea.jpg',
  ],

  // HIGHLIGHTS
  highlights: {
    en: [
      'Guided hike to the famous seven waterfalls of Setti Fatma',
      'Explore rocky mountain trails and natural river crossings',
      'Discover beautiful waterfalls and hidden valley viewpoints',
      'Experience traditional Berber village life and mountain scenery',
      'Enjoy Moroccan mint tea at a riverside mountain café',
    ],

    fr: [
      'Randonnée guidée vers les célèbres sept cascades de Setti Fatma',
      'Exploration des sentiers rocheux et traversées de rivière',
      'Découverte des cascades et des magnifiques panoramas',
      'Découverte des villages berbères et des paysages montagnards',
      'Thé à la menthe dans un café traditionnel au bord de la rivière',
    ],

    es: [
      'Excursión guiada a las famosas siete cascadas de Setti Fatma',
      'Explora senderos rocosos y cruza pequeños ríos de montaña',
      'Descubre cascadas y miradores naturales del valle',
      'Conoce los pueblos bereberes y los paisajes del Atlas',
      'Disfruta de té marroquí en un café tradicional junto al río',
    ],
  },

  // ITINERARY
  itinerary: [
    {
      time: '10:00',

      title: {
        en: 'Setti Fatma Village & River Walk',
        fr: 'Village de Setti Fatma et promenade au bord de la rivière',
        es: 'Pueblo de Setti Fatma y paseo junto al río',
      },

      desc: {
        en: 'Explore the lively mountain village of Setti Fatma, discover its traditional atmosphere and walk along the Ourika River. Meet your local guide and prepare for the waterfall hike through the surrounding mountains.',
        fr: 'Découvrez le village animé de Setti Fatma, son ambiance traditionnelle et les paysages de la rivière Ourika. Rencontrez votre guide local avant de commencer la randonnée vers les cascades.',
        es: 'Descubre el animado pueblo de Setti Fatma, su ambiente tradicional y los paisajes del río Ourika. Conoce a tu guía local antes de comenzar la caminata hacia las cascadas.',
      },
    },

    {
      time: '10:45',

      title: {
        en: 'Hiking to the Seven Waterfalls',
        fr: 'Randonnée vers les sept cascades',
        es: 'Senderismo hacia las siete cascadas',
      },

      desc: {
        en: 'Follow mountain paths, climb rocky sections and cross small streams as you discover the beautiful waterfalls of Setti Fatma. Enjoy spectacular views, natural pools and photo opportunities along the way.',
        fr: 'Suivez les sentiers de montagne, traversez les passages rocheux et les petits ruisseaux pour découvrir les magnifiques cascades de Setti Fatma. Profitez des panoramas et des pauses photo.',
        es: 'Sigue senderos de montaña, sube por zonas rocosas y cruza pequeños arroyos para descubrir las hermosas cascadas de Setti Fatma. Disfruta de los paisajes y las oportunidades para hacer fotos.',
      },
    },

    {
      time: '12:30',

      title: {
        en: 'Mountain Tea & Return to the Village',
        fr: 'Thé en montagne et retour au village',
        es: 'Té en la montaña y regreso al pueblo',
      },

      desc: {
        en: 'Relax at a traditional mountain café overlooking the river and enjoy Moroccan mint tea. Descend towards Setti Fatma at a comfortable pace, with the option to enjoy a traditional Moroccan lunch at a local riverside restaurant.',
        fr: 'Détendez-vous dans un café traditionnel avec vue sur la rivière et dégustez un thé à la menthe. Redescendez tranquillement vers Setti Fatma avec la possibilité de déjeuner dans un restaurant local au bord de l’eau.',
        es: 'Relájate en un café tradicional con vistas al río y disfruta de un té marroquí. Regresa tranquilamente a Setti Fatma con la opción de almorzar en un restaurante local junto al río.',
      },
    },
  ],

  // WHAT'S INCLUDED
  included: {
    en: [
      'Experienced local waterfall guide',
      'Guided hiking experience',
      'Moroccan mint tea',
      'Assistance during the waterfall hike',
    ],

    fr: [
      'Guide local expérimenté',
      'Randonnée guidée',
      'Thé à la menthe marocain',
      'Accompagnement pendant la randonnée',
    ],

    es: [
      'Guía local experimentado',
      'Excursión de senderismo guiada',
      'Té marroquí a la menta',
      'Asistencia durante la caminata',
    ],
  },

  // WHAT'S NOT INCLUDED
  notIncluded: {
    en: ['Transport from Marrakech', 'Lunch', 'Personal expenses'],
    fr: ['Transport depuis Marrakech', 'Déjeuner', 'Dépenses personnelles'],
    es: ['Transporte desde Marrakech', 'Almuerzo', 'Gastos personales'],
  },

  // RATINGS & VISIBILITY
  rating: 4.89,
  reviewsCount: 421,
  featured: true,
},

  
//tea ceremony


// agafay


//ait ben hadou


//merzouga


// trois vallee
{
  // BASIC INFORMATION
  id: 'three-valleys-agafay',
  slug: 'three-valleys-imlil-ourika-waterfalls-agafay-desert-dinner',

  title: {
    en: 'Three Valleys, Imlil & Ourika Waterfalls with Agafay Desert Dinner',
    fr: 'Trois Vallées, Imlil et Cascades de l’Ourika avec dîner dans le désert d’Agafay',
    es: 'Tres Valles, Imlil y Cascadas de Ourika con Cena en el Desierto de Agafay',
  },

  shortDesc: {
    en: 'Explore three spectacular Atlas Mountain landscapes, discover the Ourika waterfalls, visit traditional Berber villages and finish with a magical Moroccan dinner in the Agafay Desert.',
    fr: 'Explorez trois magnifiques paysages de l’Atlas, découvrez les cascades de l’Ourika, visitez des villages berbères traditionnels et terminez par un dîner marocain magique dans le désert d’Agafay.',
    es: 'Explora tres espectaculares paisajes del Atlas, descubre las cascadas de Ourika, visita pueblos bereberes tradicionales y termina con una cena marroquí mágica en el desierto de Agafay.',
  },

  longDesc: {
    en: 'Discover the incredible diversity of Morocco on an unforgettable full-day journey from Marrakech through the Three Valleys of the Atlas Mountains, the famous Ourika waterfalls and the beautiful Agafay Desert. Your adventure begins with a scenic drive into the Atlas Mountains, exploring the green landscapes of the Ourika and Asni valleys before reaching Imlil, a traditional mountain village surrounded by impressive peaks and spectacular views of Mount Toubkal, North Africa’s highest mountain. Continue your journey through authentic Amazigh villages, terraced fields, mountain roads and beautiful natural scenery. In the Ourika Valley, discover the famous Setti Fatma waterfalls and enjoy a guided walk through the mountain landscape, with opportunities to experience the local atmosphere and photograph the waterfalls. Along the way, learn about traditional Berber architecture, mountain farming and the everyday life of local communities. In the afternoon, leave the mountains behind and travel towards the extraordinary rocky landscapes of the Agafay Desert. As the sun begins to set, arrive at a traditional desert camp and enjoy a memorable Moroccan dinner in a beautiful setting surrounded by desert hills. Experience the flavours of Moroccan cuisine, relax under the open sky and enjoy the peaceful atmosphere of Agafay before returning to Marrakech. From green mountain valleys and cascading waterfalls to the desert landscapes of Agafay, this experience combines nature, culture, adventure and Moroccan hospitality in one remarkable day.',

    fr: 'Découvrez la diversité exceptionnelle du Maroc lors d’une journée inoubliable au départ de Marrakech, à travers les trois vallées de l’Atlas, les célèbres cascades de l’Ourika et les magnifiques paysages du désert d’Agafay. Votre aventure commence par une route panoramique dans les montagnes de l’Atlas, à la découverte des paysages verdoyants des vallées de l’Ourika et d’Asni, avant de rejoindre Imlil, un village de montagne traditionnel entouré de sommets impressionnants et offrant de superbes vues sur le mont Toubkal, le plus haut sommet d’Afrique du Nord. Continuez à travers les villages amazighs, les terrasses agricoles, les routes de montagne et les magnifiques paysages naturels. Dans la vallée de l’Ourika, découvrez les célèbres cascades de Setti Fatma et profitez d’une randonnée accompagnée au cœur des montagnes. Découvrez l’architecture berbère traditionnelle, l’agriculture de montagne et la vie quotidienne des communautés locales. Dans l’après-midi, quittez les montagnes pour rejoindre les paysages rocheux extraordinaires du désert d’Agafay. Au coucher du soleil, arrivez dans un camp traditionnel et profitez d’un dîner marocain mémorable dans un cadre magnifique entouré de collines désertiques. Découvrez les saveurs de la cuisine marocaine et profitez de l’atmosphère paisible du désert avant de retourner à Marrakech. Entre vallées verdoyantes, cascades et paysages désertiques, cette expérience réunit nature, culture, aventure et hospitalité marocaine.',

    es: 'Descubre la increíble diversidad de Marruecos en una inolvidable excursión de día completo desde Marrakech a través de los Tres Valles del Atlas, las famosas cascadas de Ourika y los impresionantes paisajes del desierto de Agafay. La aventura comienza con un recorrido panorámico por las montañas del Atlas, descubriendo los paisajes verdes de los valles de Ourika y Asni antes de llegar a Imlil, un pueblo tradicional de montaña rodeado de impresionantes cumbres y con espectaculares vistas del monte Toubkal, la montaña más alta del norte de África. Continúa el viaje por pueblos amazigh tradicionales, campos en terrazas, carreteras de montaña y paisajes naturales. En el valle de Ourika descubrirás las famosas cascadas de Setti Fatma y disfrutarás de una caminata guiada por las montañas, con tiempo para conocer el entorno local y fotografiar las cascadas. Durante el recorrido aprenderás sobre la arquitectura bereber, la agricultura de montaña y la vida cotidiana de las comunidades locales. Por la tarde, deja atrás las montañas y dirígete hacia los extraordinarios paisajes rocosos del desierto de Agafay. Cuando comienza a ponerse el sol, llegarás a un campamento tradicional donde disfrutarás de una memorable cena marroquí rodeado de colinas desérticas. Descubre los sabores de la gastronomía marroquí, relájate bajo el cielo abierto y disfruta de la tranquilidad de Agafay antes de regresar a Marrakech. Desde los verdes valles de montaña y las cascadas hasta los paisajes desérticos de Agafay, esta experiencia combina naturaleza, cultura, aventura y hospitalidad marroquí en un solo día.',
  },

  // EXPERIENCE DETAILS
  category: 'full-day',
  duration: '12-13 hours',
  price: 0, // Set your selling price before publishing
  difficulty: 'Moderate',
  groupSize: '2-12 guests',

  // IMAGES
  image: '/images/fullhero.jpg',

  gallery: [
    '/images/fullhero.jpg',
    '/images/ourikavalley.jpg',
    '/images/ourikavalle.jpeg',
    '/images/3valleys/3valleyourika.jpg',
    '/images/3valleys/3valleyimlil.jpg',
    '/images/Valle-de-Ourika.jpg',
    '/images/3valleys/3valleyagafay.jpg',
   
  ],

  // HIGHLIGHTS
  highlights: {
    en: [
      'Discover the Three Valleys of the Atlas Mountains',
      'Explore traditional villages and mountain landscapes around Imlil',
      'Enjoy a guided walk to the famous Ourika waterfalls',
      'Discover Amazigh culture and traditional mountain life',
      'Travel through spectacular Atlas Mountain roads and viewpoints',
      'Experience the unique rocky landscapes of the Agafay Desert',
      'Watch the sunset over the Agafay hills',
      'Enjoy a traditional Moroccan dinner at a desert camp',
      'Comfortable round-trip transport from Marrakech',
    ],

    fr: [
      'Découvrez les trois vallées des montagnes de l’Atlas',
      'Explorez les villages traditionnels et les paysages de montagne autour d’Imlil',
      'Profitez d’une randonnée vers les célèbres cascades de l’Ourika',
      'Découvrez la culture amazighe et la vie traditionnelle en montagne',
      'Traversez les magnifiques routes et points de vue de l’Atlas',
      'Explorez les paysages rocheux uniques du désert d’Agafay',
      'Admirez le coucher du soleil sur les collines d’Agafay',
      'Savourez un dîner marocain traditionnel dans un camp du désert',
      'Transport confortable aller-retour depuis Marrakech',
    ],

    es: [
      'Descubre los Tres Valles de las montañas del Atlas',
      'Explora pueblos tradicionales y paisajes de montaña alrededor de Imlil',
      'Disfruta de una caminata hasta las famosas cascadas de Ourika',
      'Descubre la cultura amazigh y la vida tradicional de montaña',
      'Recorre las espectaculares carreteras y miradores del Atlas',
      'Explora los paisajes rocosos del desierto de Agafay',
      'Contempla la puesta de sol sobre las colinas de Agafay',
      'Disfruta de una cena marroquí tradicional en un campamento del desierto',
      'Transporte cómodo de ida y vuelta desde Marrakech',
    ],
  },

  // ITINERARY
  itinerary: [
    {
      time: '07:30',

      title: {
        en: 'Departure from Marrakech',
        fr: 'Départ de Marrakech',
        es: 'Salida desde Marrakech',
      },

      desc: {
        en: 'Meet your driver and local guide in Marrakech and begin your full-day Atlas and desert adventure. Enjoy a comfortable journey towards the mountains, passing beautiful landscapes and traditional villages.',
        fr: 'Retrouvez votre chauffeur et votre guide local à Marrakech et commencez votre journée à travers l’Atlas et le désert. Profitez d’un trajet confortable vers les montagnes en traversant de magnifiques paysages et des villages traditionnels.',
        es: 'Reúnete con tu conductor y guía local en Marrakech y comienza tu aventura por el Atlas y el desierto. Disfruta de un cómodo recorrido hacia las montañas, atravesando paisajes espectaculares y pueblos tradicionales.',
      },
    },

    {
      time: '08:30',

      title: {
        en: 'Ourika Valley & Traditional Villages',
        fr: 'Vallée de l’Ourika et villages traditionnels',
        es: 'Valle de Ourika y pueblos tradicionales',
      },

      desc: {
        en: 'Discover the beautiful Ourika Valley, known for its green landscapes, traditional Amazigh villages and mountain scenery. Learn about local agriculture, traditional architecture and everyday life in the Atlas Mountains.',
        fr: 'Découvrez la magnifique vallée de l’Ourika, connue pour ses paysages verdoyants, ses villages amazighs et ses montagnes. Découvrez l’agriculture locale, l’architecture traditionnelle et la vie quotidienne dans l’Atlas.',
        es: 'Descubre el hermoso valle de Ourika, conocido por sus paisajes verdes, pueblos amazigh tradicionales y montañas. Aprende sobre la agricultura local, la arquitectura tradicional y la vida cotidiana del Atlas.',
      },
    },

    {
      time: '09:30',

      title: {
        en: 'Setti Fatma Waterfalls & Mountain Walk',
        fr: 'Cascades de Setti Fatma et randonnée en montagne',
        es: 'Cascadas de Setti Fatma y caminata por la montaña',
      },

      desc: {
        en: 'Explore the famous Setti Fatma waterfalls with a local mountain guide. Follow the mountain paths, discover the natural beauty of the river and enjoy spectacular views of the surrounding valley. The walk includes uneven and sometimes steep terrain, so comfortable walking shoes are recommended.',
        fr: 'Découvrez les célèbres cascades de Setti Fatma avec un guide local de montagne. Suivez les sentiers, admirez la beauté naturelle de la rivière et profitez des magnifiques vues sur la vallée. Le parcours comprend des terrains irréguliers et parfois escarpés. Des chaussures de marche confortables sont recommandées.',
        es: 'Descubre las famosas cascadas de Setti Fatma acompañado por un guía local de montaña. Recorre los senderos, contempla la belleza natural del río y disfruta de las vistas del valle. El camino incluye terrenos irregulares y algunos tramos empinados, por lo que se recomienda llevar calzado cómodo.',
      },
    },

    {
      time: '11:30',

      title: {
        en: 'Asni Valley & Scenic Mountain Roads',
        fr: 'Vallée d’Asni et routes panoramiques de montagne',
        es: 'Valle de Asni y carreteras panorámicas de montaña',
      },

      desc: {
        en: 'Continue towards the beautiful Asni Valley, enjoying panoramic views of the High Atlas Mountains, traditional settlements and terraced agricultural fields. Discover another side of mountain life and stop at scenic viewpoints along the route.',
        fr: 'Continuez vers la magnifique vallée d’Asni et profitez des panoramas sur le Haut Atlas, les villages traditionnels et les terrasses agricoles. Découvrez une autre facette de la vie montagnarde et arrêtez-vous aux plus beaux points de vue.',
        es: 'Continúa hacia el hermoso valle de Asni y disfruta de vistas panorámicas del Alto Atlas, pueblos tradicionales y campos agrícolas en terrazas. Descubre otra forma de vida en las montañas y haz paradas en miradores panorámicos.',
      },
    },

    {
      time: '13:00',

      title: {
        en: 'Imlil Mountain Village & Local Culture',
        fr: 'Village de montagne d’Imlil et culture locale',
        es: 'Pueblo de montaña de Imlil y cultura local',
      },

      desc: {
        en: 'Reach Imlil, a beautiful mountain village at the foot of Mount Toubkal. Discover its traditional Amazigh architecture, mountain scenery and local lifestyle. Enjoy time to explore the village and admire the spectacular High Atlas surroundings.',
        fr: 'Rejoignez Imlil, un magnifique village de montagne au pied du mont Toubkal. Découvrez son architecture amazighe traditionnelle, ses paysages de montagne et le mode de vie local. Profitez d’un moment pour explorer le village et admirer les paysages du Haut Atlas.',
        es: 'Llega a Imlil, un hermoso pueblo de montaña situado a los pies del monte Toubkal. Descubre su arquitectura amazigh tradicional, sus paisajes montañosos y el estilo de vida local. Disfruta de tiempo para explorar el pueblo y admirar el Alto Atlas.',
      },
    },

    {
      time: '14:30',

      title: {
        en: 'Journey Towards the Agafay Desert',
        fr: 'Route vers le désert d’Agafay',
        es: 'Viaje hacia el desierto de Agafay',
      },

      desc: {
        en: 'Leave the mountain landscapes behind and travel towards the unique rocky desert of Agafay. Enjoy the changing scenery as green valleys give way to dry hills and open desert landscapes.',
        fr: 'Quittez les paysages montagneux et prenez la route vers le désert rocheux d’Agafay. Admirez les changements de paysages, des vallées verdoyantes aux collines arides et aux grands espaces désertiques.',
        es: 'Deja atrás los paisajes de montaña y dirígete hacia el singular desierto rocoso de Agafay. Disfruta del cambio de paisajes, desde los valles verdes hasta las colinas áridas y los espacios abiertos del desierto.',
      },
    },

    {
      time: '17:00',

      title: {
        en: 'Agafay Desert Camp & Sunset',
        fr: 'Campement dans le désert d’Agafay et coucher du soleil',
        es: 'Campamento en el desierto de Agafay y atardecer',
      },

      desc: {
        en: 'Arrive at a beautiful desert camp surrounded by the rocky hills of Agafay. Relax, enjoy the peaceful atmosphere and admire the changing colours of the desert as the sun sets over the landscape. Take photographs and experience the unique atmosphere of the Moroccan desert.',
        fr: 'Arrivez dans un magnifique campement entouré des collines rocheuses d’Agafay. Détendez-vous, profitez du calme et admirez les couleurs changeantes du désert au coucher du soleil. Prenez des photos et découvrez l’atmosphère unique du désert marocain.',
        es: 'Llega a un hermoso campamento rodeado de las colinas rocosas de Agafay. Relájate, disfruta de la tranquilidad y contempla cómo cambian los colores del desierto durante la puesta de sol. Haz fotografías y vive el ambiente único del desierto marroquí.',
      },
    },

    {
      time: '19:00',

      title: {
        en: 'Traditional Moroccan Dinner in Agafay',
        fr: 'Dîner marocain traditionnel à Agafay',
        es: 'Cena marroquí tradicional en Agafay',
      },

      desc: {
        en: 'Enjoy a delicious Moroccan dinner at the desert camp, featuring traditional local dishes and authentic Moroccan flavours. Share a memorable evening surrounded by the peaceful desert landscape and enjoy the warm hospitality of your hosts.',
        fr: 'Savourez un délicieux dîner marocain dans le campement, composé de plats traditionnels et de saveurs authentiques. Partagez une soirée mémorable au cœur du paysage désertique et profitez de l’hospitalité chaleureuse de vos hôtes.',
        es: 'Disfruta de una deliciosa cena marroquí en el campamento, con platos tradicionales y auténticos sabores locales. Comparte una velada inolvidable rodeado del tranquilo paisaje desértico y disfruta de la cálida hospitalidad de tus anfitriones.',
      },
    },

    {
      time: '20:30',

      title: {
        en: 'Return to Marrakech',
        fr: 'Retour à Marrakech',
        es: 'Regreso a Marrakech',
      },

      desc: {
        en: 'After an unforgettable day exploring the Atlas Mountains, waterfalls and Agafay Desert, enjoy a comfortable drive back to Marrakech.',
        fr: 'Après une journée inoubliable à explorer les montagnes de l’Atlas, les cascades et le désert d’Agafay, profitez d’un trajet confortable pour retourner à Marrakech.',
        es: 'Después de un día inolvidable explorando las montañas del Atlas, las cascadas y el desierto de Agafay, disfruta de un cómodo regreso a Marrakech.',
      },
    },
  ],

  // WHAT'S INCLUDED
  included: {
    en: [
      'Comfortable round-trip transport from Marrakech',
      'Professional local driver',
      'Local mountain guide for the Ourika waterfalls walk',
      'Guided cultural discoveries along the route',
      'Visit to the Three Valleys and Imlil',
      'Traditional Moroccan dinner in Agafay',
      'Desert camp experience',
    ],

    fr: [
      'Transport confortable aller-retour depuis Marrakech',
      'Chauffeur professionnel local',
      'Guide local de montagne pour la randonnée aux cascades de l’Ourika',
      'Découvertes culturelles accompagnées pendant le parcours',
      'Visite des trois vallées et d’Imlil',
      'Dîner marocain traditionnel à Agafay',
      'Expérience dans un campement du désert',
    ],

    es: [
      'Transporte cómodo de ida y vuelta desde Marrakech',
      'Conductor profesional local',
      'Guía local de montaña para la caminata a las cascadas de Ourika',
      'Descubrimientos culturales guiados durante el recorrido',
      'Visita a los Tres Valles e Imlil',
      'Cena marroquí tradicional en Agafay',
      'Experiencia en un campamento del desierto',
    ],
  },

  // WHAT'S NOT INCLUDED
  notIncluded: {
    en: [
      'Drinks during dinner unless specified',
      'Personal expenses and souvenirs',
      'Optional activities at the Agafay camp',
      'Tips and gratuities',
    ],

    fr: [
      'Boissons pendant le dîner, sauf indication contraire',
      'Dépenses personnelles et souvenirs',
      'Activités facultatives au campement d’Agafay',
      'Pourboires',
    ],

    es: [
      'Bebidas durante la cena, salvo que se indique lo contrario',
      'Gastos personales y recuerdos',
      'Actividades opcionales en el campamento de Agafay',
      'Propinas',
    ],
  },

  // RATINGS & VISIBILITY
  rating: 0, // Add genuine customer rating when available
  reviewsCount: 0,
  featured: true,
},


//full day hiking
{
  id: 'full-day-atlas-hiking',
  slug: 'full-day-atlas-mountains-hiking-cooking-experience',

  title: {
    en: 'Full-Day Atlas Mountains Hiking & Cultural Experience',
    fr: 'Journée complète de randonnée et d’expérience culturelle dans l’Atlas',
    es: 'Excursión de día completo por el Atlas: senderismo y experiencia cultural',
  },

  shortDesc: {
    en: 'Hike mountain trails, discover Berber village life, bake traditional bread, cook a Moroccan tagine and enjoy mint tea with a local family.',
    fr: 'Partez sur les sentiers de montagne, découvrez la vie des villages berbères, préparez du pain traditionnel et cuisinez un tajine marocain.',
    es: 'Recorre senderos de montaña, descubre la vida bereber, prepara pan tradicional y cocina un tajín marroquí con una familia local.',
  },

  longDesc: {
    en: 'Discover the authentic side of the Atlas Mountains on a full-day experience in the beautiful Ourika Valley, just outside Marrakech. This experience brings together nature, local traditions and everyday village life. Start with a guided mountain walk through traditional Berber villages and agricultural landscapes. Meet local farmers and discover how families cultivate the land. Continue to a traditional Berber home, where you will learn how to bake homemade bread and prepare a Moroccan tagine using local ingredients. Enjoy a homemade lunch, visit a local women’s cooperative and finish with traditional Moroccan mint tea while taking in the mountain scenery. More than a sightseeing tour, this is an opportunity to connect with the people, food and traditions of the Ourika Valley.',

    fr: 'Découvrez l’authenticité des montagnes de l’Atlas lors d’une journée complète dans la magnifique vallée de l’Ourika, à proximité de Marrakech. Cette expérience associe nature, traditions locales et vie quotidienne des villages berbères. Commencez par une randonnée guidée à travers les villages traditionnels et les paysages agricoles. Rencontrez des agriculteurs locaux et découvrez leur mode de vie. Rejoignez ensuite une maison berbère traditionnelle pour apprendre à préparer du pain maison et un tajine marocain avec des ingrédients locaux. Savourez un déjeuner fait maison, visitez une coopérative féminine et terminez par un thé à la menthe traditionnel face aux montagnes.',

    es: 'Descubre el lado más auténtico de las montañas del Atlas con una experiencia de día completo en el hermoso valle de Ourika, cerca de Marrakech. Una jornada que combina naturaleza, tradiciones locales y vida rural bereber. Comienza con una caminata guiada por senderos de montaña, pueblos tradicionales y paisajes agrícolas. Conoce a agricultores locales y descubre cómo trabajan la tierra. Después, visita una casa bereber donde aprenderás a preparar pan tradicional y un tajín marroquí con ingredientes locales. Disfruta de un almuerzo casero, visita una cooperativa local de mujeres y termina con un té de menta tradicional mientras contemplas las montañas.',
  },

  category: 'full-day',
  duration: '8-9 hours',
  price: 90, // Set your actual selling price before publishing
  // originalPrice: 0, // Add only when offering a genuine discount

  difficulty: 'Moderate',
  groupSize: '2-15 guests',

  image: '/images/3valleys/3valleyourika.jpg',

  gallery: [
    '/images/3valleys/3valleyourika.jpg',
    '/images/hiking.jpg',
    '/images/cooking.jpg',
    '/images/farm.jpg',
    '/images/mint-tea.jpg',
  ],

  highlights: {
    en: [
      'Full-day Atlas Mountains adventure',
      'Guided hike through traditional Berber villages',
      'Discover local farming and rural life',
      'Learn to bake traditional homemade bread',
      'Prepare and enjoy a Moroccan tagine',
      'Homemade lunch with a local family',
      'Visit a local women’s cooperative',
      'Traditional Moroccan mint tea with mountain views',
    ],
    fr: [
      'Journée complète d’aventure dans les montagnes de l’Atlas',
      'Randonnée guidée dans les villages berbères',
      'Découverte de l’agriculture et de la vie rurale',
      'Apprentissage de la préparation du pain traditionnel',
      'Préparation et dégustation d’un tajine marocain',
      'Déjeuner fait maison chez une famille locale',
      'Visite d’une coopérative féminine',
      'Thé à la menthe avec vue sur les montagnes',
    ],
    es: [
      'Aventura de día completo en las montañas del Atlas',
      'Senderismo guiado por pueblos bereberes tradicionales',
      'Descubre la agricultura y la vida rural',
      'Aprende a preparar pan tradicional en horno local',
      'Prepara y disfruta de un tajín marroquí',
      'Almuerzo casero con una familia local',
      'Visita una cooperativa local de mujeres',
      'Té de menta tradicional con vistas a las montañas',
    ],
  },

  itinerary: [
    {
      time: '08:30',
      title: {
        en: 'Departure from Marrakech',
        fr: 'Départ de Marrakech',
        es: 'Salida desde Marrakech',
      },
      desc: {
        en: 'Meet your driver and begin the scenic journey towards the Ourika Valley and the Atlas Mountains.',
        fr: 'Rencontrez votre chauffeur et commencez le trajet panoramique vers la vallée de l’Ourika.',
        es: 'Encuentra a tu conductor y comienza el recorrido panorámico hacia el valle de Ourika.',
      },
    },
    {
      time: '09:30',
      title: {
        en: 'Guided Mountain Hike',
        fr: 'Randonnée guidée en montagne',
        es: 'Senderismo guiado por la montaña',
      },
      desc: {
        en: 'Explore mountain trails, traditional villages and beautiful agricultural landscapes with your local guide.',
        fr: 'Explorez les sentiers de montagne, les villages traditionnels et les paysages agricoles avec votre guide local.',
        es: 'Explora senderos de montaña, pueblos tradicionales y paisajes agrícolas acompañado por tu guía local.',
      },
    },
    {
      time: '11:30',
      title: {
        en: 'Farm Visit & Traditional Bread',
        fr: 'Visite de la ferme et pain traditionnel',
        es: 'Visita a la granja y pan tradicional',
      },
      desc: {
        en: 'Discover local farming traditions and learn how traditional Moroccan bread is prepared.',
        fr: 'Découvrez les traditions agricoles locales et apprenez comment préparer le pain marocain traditionnel.',
        es: 'Descubre las tradiciones agrícolas locales y aprende cómo se prepara el pan marroquí tradicional.',
      },
    },
    {
      time: '12:30',
      title: {
        en: 'Moroccan Cooking Experience',
        fr: 'Atelier de cuisine marocaine',
        es: 'Experiencia de cocina marroquí',
      },
      desc: {
        en: 'Join a local family in preparing a traditional Moroccan tagine using fresh, local ingredients.',
        fr: 'Participez à la préparation d’un tajine marocain traditionnel avec une famille locale.',
        es: 'Participa con una familia local en la preparación de un tajín marroquí con ingredientes frescos.',
      },
    },
    {
      time: '14:00',
      title: {
        en: 'Homemade Lunch',
        fr: 'Déjeuner fait maison',
        es: 'Almuerzo casero',
      },
      desc: {
        en: 'Enjoy the meal you helped prepare, served in a welcoming traditional setting.',
        fr: 'Dégustez le repas que vous avez préparé dans un cadre traditionnel et accueillant.',
        es: 'Disfruta de la comida que has ayudado a preparar en un ambiente tradicional y acogedor.',
      },
    },
    {
      time: '15:00',
      title: {
        en: 'Women’s Cooperative Visit',
        fr: 'Visite d’une coopérative féminine',
        es: 'Visita a una cooperativa de mujeres',
      },
      desc: {
        en: 'Discover local handmade products and learn about the work of women in the community.',
        fr: 'Découvrez les produits artisanaux locaux et le travail des femmes de la communauté.',
        es: 'Descubre productos artesanales locales y conoce el trabajo de las mujeres de la comunidad.',
      },
    },
    {
      time: '16:00',
      title: {
        en: 'Traditional Mint Tea',
        fr: 'Thé à la menthe traditionnel',
        es: 'Té de menta tradicional',
      },
      desc: {
        en: 'Relax with Moroccan mint tea and enjoy the peaceful mountain atmosphere before returning.',
        fr: 'Détendez-vous autour d’un thé à la menthe marocain et profitez du calme des montagnes avant le retour.',
        es: 'Relájate con un té de menta marroquí y disfruta del ambiente tranquilo de las montañas antes del regreso.',
      },
    },
    {
      time: '17:30',
      title: {
        en: 'Return to Marrakech',
        fr: 'Retour à Marrakech',
        es: 'Regreso a Marrakech',
      },
      desc: {
        en: 'Enjoy the return journey after a full day discovering the Ourika Valley and Berber culture.',
        fr: 'Profitez du trajet de retour après une journée de découverte de la vallée de l’Ourika et de la culture berbère.',
        es: 'Disfruta del viaje de regreso después de un día descubriendo el valle de Ourika y la cultura bereber.',
      },
    },
  ],

  included: {
    en: [
      'Round-trip transport from Marrakech, if selected',
      'Local mountain guide',
      'Traditional bread-making activity',
      'Moroccan cooking experience',
      'Homemade lunch',
      'Traditional mint tea',
      'Visits and activities listed in the itinerary',
    ],
    fr: [
      'Transport aller-retour depuis Marrakech, si sélectionné',
      'Guide de montagne local',
      'Atelier de préparation du pain traditionnel',
      'Expérience de cuisine marocaine',
      'Déjeuner fait maison',
      'Thé à la menthe traditionnel',
      'Visites et activités mentionnées dans le programme',
    ],
    es: [
      'Transporte de ida y vuelta desde Marrakech, si se selecciona',
      'Guía local de montaña',
      'Actividad de elaboración de pan tradicional',
      'Experiencia de cocina marroquí',
      'Almuerzo casero',
      'Té de menta tradicional',
      'Visitas y actividades indicadas en el itinerario',
    ],
  },

  notIncluded: {
    en: [
      'Personal expenses',
      'Additional drinks',
      'Tips and gratuities',
      'Optional activities not mentioned in the itinerary',
    ],
    fr: [
      'Dépenses personnelles',
      'Boissons supplémentaires',
      'Pourboires',
      'Activités facultatives non mentionnées dans le programme',
    ],
    es: [
      'Gastos personales',
      'Bebidas adicionales',
      'Propinas',
      'Actividades opcionales no mencionadas en el itinerario',
    ],
  },

  rating: 4.8,
  reviewsCount: 600,
  featured: false,
},

//ouzoud
{
  id: 'full-day-atlas-hiking',
  slug: 'full-day-atlas-mountains-hiking-cooking-experience',

  title: {
    en: 'Full-Day Atlas Mountains Hiking & Cultural Experience',
    fr: 'Journée complète de randonnée et d’expérience culturelle dans l’Atlas',
    es: 'Excursión de día completo por el Atlas: senderismo y experiencia cultural',
  },

  shortDesc: {
    en: 'Hike mountain trails, discover Berber village life, bake traditional bread, cook a Moroccan tagine and enjoy mint tea with a local family.',
    fr: 'Partez sur les sentiers de montagne, découvrez la vie des villages berbères, préparez du pain traditionnel et cuisinez un tajine marocain.',
    es: 'Recorre senderos de montaña, descubre la vida bereber, prepara pan tradicional y cocina un tajín marroquí con una familia local.',
  },

  longDesc: {
    en: 'Discover the authentic side of the Atlas Mountains on a full-day experience in the beautiful Ourika Valley, just outside Marrakech. This experience brings together nature, local traditions and everyday village life. Start with a guided mountain walk through traditional Berber villages and agricultural landscapes. Meet local farmers and discover how families cultivate the land. Continue to a traditional Berber home, where you will learn how to bake homemade bread and prepare a Moroccan tagine using local ingredients. Enjoy a homemade lunch, visit a local women’s cooperative and finish with traditional Moroccan mint tea while taking in the mountain scenery. More than a sightseeing tour, this is an opportunity to connect with the people, food and traditions of the Ourika Valley.',

    fr: 'Découvrez l’authenticité des montagnes de l’Atlas lors d’une journée complète dans la magnifique vallée de l’Ourika, à proximité de Marrakech. Cette expérience associe nature, traditions locales et vie quotidienne des villages berbères. Commencez par une randonnée guidée à travers les villages traditionnels et les paysages agricoles. Rencontrez des agriculteurs locaux et découvrez leur mode de vie. Rejoignez ensuite une maison berbère traditionnelle pour apprendre à préparer du pain maison et un tajine marocain avec des ingrédients locaux. Savourez un déjeuner fait maison, visitez une coopérative féminine et terminez par un thé à la menthe traditionnel face aux montagnes.',

    es: 'Descubre el lado más auténtico de las montañas del Atlas con una experiencia de día completo en el hermoso valle de Ourika, cerca de Marrakech. Una jornada que combina naturaleza, tradiciones locales y vida rural bereber. Comienza con una caminata guiada por senderos de montaña, pueblos tradicionales y paisajes agrícolas. Conoce a agricultores locales y descubre cómo trabajan la tierra. Después, visita una casa bereber donde aprenderás a preparar pan tradicional y un tajín marroquí con ingredientes locales. Disfruta de un almuerzo casero, visita una cooperativa local de mujeres y termina con un té de menta tradicional mientras contemplas las montañas.',
  },

  category: 'full-day',
  duration: '8-9 hours',
  price: 90, // Set your actual selling price before publishing
  // originalPrice: 0, // Add only when offering a genuine discount

  difficulty: 'Moderate',
  groupSize: '2-15 guests',

  image: '/images/3valleys/3valleyourika.jpg',

  gallery: [
    '/images/3valleys/3valleyourika.jpg',
    '/images/hiking.jpg',
    '/images/cooking.jpg',
    '/images/farm.jpg',
    '/images/mint-tea.jpg',
  ],

  highlights: {
    en: [
      'Full-day Atlas Mountains adventure',
      'Guided hike through traditional Berber villages',
      'Discover local farming and rural life',
      'Learn to bake traditional homemade bread',
      'Prepare and enjoy a Moroccan tagine',
      'Homemade lunch with a local family',
      'Visit a local women’s cooperative',
      'Traditional Moroccan mint tea with mountain views',
    ],
    fr: [
      'Journée complète d’aventure dans les montagnes de l’Atlas',
      'Randonnée guidée dans les villages berbères',
      'Découverte de l’agriculture et de la vie rurale',
      'Apprentissage de la préparation du pain traditionnel',
      'Préparation et dégustation d’un tajine marocain',
      'Déjeuner fait maison chez une famille locale',
      'Visite d’une coopérative féminine',
      'Thé à la menthe avec vue sur les montagnes',
    ],
    es: [
      'Aventura de día completo en las montañas del Atlas',
      'Senderismo guiado por pueblos bereberes tradicionales',
      'Descubre la agricultura y la vida rural',
      'Aprende a preparar pan tradicional en horno local',
      'Prepara y disfruta de un tajín marroquí',
      'Almuerzo casero con una familia local',
      'Visita una cooperativa local de mujeres',
      'Té de menta tradicional con vistas a las montañas',
    ],
  },

  itinerary: [
    {
      time: '08:30',
      title: {
        en: 'Departure from Marrakech',
        fr: 'Départ de Marrakech',
        es: 'Salida desde Marrakech',
      },
      desc: {
        en: 'Meet your driver and begin the scenic journey towards the Ourika Valley and the Atlas Mountains.',
        fr: 'Rencontrez votre chauffeur et commencez le trajet panoramique vers la vallée de l’Ourika.',
        es: 'Encuentra a tu conductor y comienza el recorrido panorámico hacia el valle de Ourika.',
      },
    },
    {
      time: '09:30',
      title: {
        en: 'Guided Mountain Hike',
        fr: 'Randonnée guidée en montagne',
        es: 'Senderismo guiado por la montaña',
      },
      desc: {
        en: 'Explore mountain trails, traditional villages and beautiful agricultural landscapes with your local guide.',
        fr: 'Explorez les sentiers de montagne, les villages traditionnels et les paysages agricoles avec votre guide local.',
        es: 'Explora senderos de montaña, pueblos tradicionales y paisajes agrícolas acompañado por tu guía local.',
      },
    },
    {
      time: '11:30',
      title: {
        en: 'Farm Visit & Traditional Bread',
        fr: 'Visite de la ferme et pain traditionnel',
        es: 'Visita a la granja y pan tradicional',
      },
      desc: {
        en: 'Discover local farming traditions and learn how traditional Moroccan bread is prepared.',
        fr: 'Découvrez les traditions agricoles locales et apprenez comment préparer le pain marocain traditionnel.',
        es: 'Descubre las tradiciones agrícolas locales y aprende cómo se prepara el pan marroquí tradicional.',
      },
    },
    {
      time: '12:30',
      title: {
        en: 'Moroccan Cooking Experience',
        fr: 'Atelier de cuisine marocaine',
        es: 'Experiencia de cocina marroquí',
      },
      desc: {
        en: 'Join a local family in preparing a traditional Moroccan tagine using fresh, local ingredients.',
        fr: 'Participez à la préparation d’un tajine marocain traditionnel avec une famille locale.',
        es: 'Participa con una familia local en la preparación de un tajín marroquí con ingredientes frescos.',
      },
    },
    {
      time: '14:00',
      title: {
        en: 'Homemade Lunch',
        fr: 'Déjeuner fait maison',
        es: 'Almuerzo casero',
      },
      desc: {
        en: 'Enjoy the meal you helped prepare, served in a welcoming traditional setting.',
        fr: 'Dégustez le repas que vous avez préparé dans un cadre traditionnel et accueillant.',
        es: 'Disfruta de la comida que has ayudado a preparar en un ambiente tradicional y acogedor.',
      },
    },
    {
      time: '15:00',
      title: {
        en: 'Women’s Cooperative Visit',
        fr: 'Visite d’une coopérative féminine',
        es: 'Visita a una cooperativa de mujeres',
      },
      desc: {
        en: 'Discover local handmade products and learn about the work of women in the community.',
        fr: 'Découvrez les produits artisanaux locaux et le travail des femmes de la communauté.',
        es: 'Descubre productos artesanales locales y conoce el trabajo de las mujeres de la comunidad.',
      },
    },
    {
      time: '16:00',
      title: {
        en: 'Traditional Mint Tea',
        fr: 'Thé à la menthe traditionnel',
        es: 'Té de menta tradicional',
      },
      desc: {
        en: 'Relax with Moroccan mint tea and enjoy the peaceful mountain atmosphere before returning.',
        fr: 'Détendez-vous autour d’un thé à la menthe marocain et profitez du calme des montagnes avant le retour.',
        es: 'Relájate con un té de menta marroquí y disfruta del ambiente tranquilo de las montañas antes del regreso.',
      },
    },
    {
      time: '17:30',
      title: {
        en: 'Return to Marrakech',
        fr: 'Retour à Marrakech',
        es: 'Regreso a Marrakech',
      },
      desc: {
        en: 'Enjoy the return journey after a full day discovering the Ourika Valley and Berber culture.',
        fr: 'Profitez du trajet de retour après une journée de découverte de la vallée de l’Ourika et de la culture berbère.',
        es: 'Disfruta del viaje de regreso después de un día descubriendo el valle de Ourika y la cultura bereber.',
      },
    },
  ],

  included: {
    en: [
      'Round-trip transport from Marrakech, if selected',
      'Local mountain guide',
      'Traditional bread-making activity',
      'Moroccan cooking experience',
      'Homemade lunch',
      'Traditional mint tea',
      'Visits and activities listed in the itinerary',
    ],
    fr: [
      'Transport aller-retour depuis Marrakech, si sélectionné',
      'Guide de montagne local',
      'Atelier de préparation du pain traditionnel',
      'Expérience de cuisine marocaine',
      'Déjeuner fait maison',
      'Thé à la menthe traditionnel',
      'Visites et activités mentionnées dans le programme',
    ],
    es: [
      'Transporte de ida y vuelta desde Marrakech, si se selecciona',
      'Guía local de montaña',
      'Actividad de elaboración de pan tradicional',
      'Experiencia de cocina marroquí',
      'Almuerzo casero',
      'Té de menta tradicional',
      'Visitas y actividades indicadas en el itinerario',
    ],
  },

  notIncluded: {
    en: [
      'Personal expenses',
      'Additional drinks',
      'Tips and gratuities',
      'Optional activities not mentioned in the itinerary',
    ],
    fr: [
      'Dépenses personnelles',
      'Boissons supplémentaires',
      'Pourboires',
      'Activités facultatives non mentionnées dans le programme',
    ],
    es: [
      'Gastos personales',
      'Bebidas adicionales',
      'Propinas',
      'Actividades opcionales no mencionadas en el itinerario',
    ],
  },

  rating: 4.8,
  reviewsCount: 600,
  featured: false,
},

//marrakesh



//essouira tour






 
  //marrakesh to essouira
  // agafay activities - quad , camel ride - dine uner starts in agafay  - moto experience - 
  
  




];

export const reviews = [
  { name: 'Sophie L.',gender:'male', country: 'France', rating: 5, text: { en: 'The cooking class with Fatima changed how I cook forever. Real, slow, generous.', fr: 'Le cours avec Fatima a changé ma cuisine pour toujours. Vrai, lent, généreux.', es: 'La clase con Fatima cambió mi forma de cocinar para siempre.' }, avatar: '/images/woman.jpg' },
  { name: 'James & Clara',gender:'female', country: 'UK', rating: 5, text: { en: 'Not touristy at all. We were in a real home. Our guide grew up there. Magic.', fr: "Pas touristique du tout. Dans une vraie maison. Guide né là. Magique.", es: 'Nada turístico. Estuvimos en una casa real. Guía criado allí. Mágico.' }, avatar: '/images/woman.jpg' },
  { name: 'Ana M.',gender:'female', country: 'Spain', rating: 5, text: { en: 'Waterfalls hike was perfect. Tea at the top with view of whole valley — unforgettable.', fr: 'Rando cascades parfaite. Thé au sommet avec vue vallée — inoubliable.', es: 'Caminata cascadas perfecta. Té en la cima con vistas al valle — inolvidable.' }, avatar: '/images/woman.jpg' },
 
  { name: 'Mouna bK.',gender:'female', country: 'Morocco', rating: 5, text: { en: 'Full-day tour worth every dirham. Supports locals directly, you feel it.', fr: 'Journée complète vaut chaque dirham. Soutien direct aux locaux, on le sent.', es: 'Tour de día completo vale cada dirham. Apoya a locales directamente.' }, avatar: '/images/woman.jpg' },
];


