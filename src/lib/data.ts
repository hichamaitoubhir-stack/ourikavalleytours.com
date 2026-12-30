
import { cyclingExperiences , ballonExperiences , 
  parashutExperiences , camelExperiences ,
  quadExperiences , understartdinnerExperiences
 } from './data by category/halfday-experience.ts';
 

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
 para: { en: string; fr: string; es: string };
booking: { en: string; fr: string; es: string };

};

export const experiences: Experience[] = [

 //setti fadma waterfall
{
  // BASIC INFORMATION
  id: 'waterfalls',
  slug: 'setti-fatma-waterfalls-day-trip-from-marrakech',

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
  category: 'full-day',
  duration: '8 hours',
  price: 150,
  difficulty: 'Moderate',
  groupSize: '2-15 guests',
  para: {
  en: 'Full-day tour to Ourika Valley',
  fr: "Excursion d'une journée dans la vallée de l'Ourika",
  es: 'Excursión de día completo al valle de Ourika',
},
booking: {
  en: 'Book Setti Fatma 7 Waterfalls Day Trip',
  fr: 'Réserver l’excursion aux 7 cascades de Setti Fatma',
  es: 'Reservar excursión a las 7 cascadas de Setti Fatma',
},

  // IMAGES
  image: '/images/Setti Fadma -ourika valley - Seven waterfalls/setti-fatma-seven-waterfalls-ourika-valley.webp',

  gallery: [
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-snacks.avif',
    
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika_valley_mountains.webp',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-road-artisanat-first-waterfall-hike.webp',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-atlas-mountains.jpg.jpg',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-camel-riding-river.webp',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/setti-fatma-seven-waterfalls-ourika-valley.webp',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-berber-village.jpeg',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-camel-riding.jpeg',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-camel-ridingtours.avif',
      '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-group.avif',       
      '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-to-waterfalls.avif',
      '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-road-artisanat-shops-mountains.webp',
      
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
      'transportation '
    ],

    fr: [
      'Guide local expérimenté',
      'Randonnée guidée',
      'Thé à la menthe marocain',
      'Accompagnement pendant la randonnée',
      'transportation '
    ],

    es: [
      'Guía local experimentado',
      'Excursión de senderismo guiada',
      'Té marroquí a la menta',
      'Asistencia durante la caminata',
      'Transporte privado'
    ],
  },

  // WHAT'S NOT INCLUDED
  notIncluded: {
     en: [ 'Lunch', 'Personal expenses'],
    fr: [ 'Déjeuner', 'Dépenses personnelles'],
    es: [ 'Almuerzo', 'Gastos personales'],
  },

  // RATINGS & VISIBILITY
  rating: 4.8,
  reviewsCount: 161,
  featured: true,
}, 
  
  
// trois vallee sans diner

{
  // BASIC INFORMATION
  id: 'three-valleys-agafay',
  slug: 'atlas-mountains-agafay-desert-day-trip-from-marrakech',

  title: {
    en: 'Three Valleys, Imlil & Ourika Waterfalls with Agafay Desert',
    fr: 'Trois Vallées, Imlil et Cascades de l’Ourika avec le désert d’Agafay',
    es: 'Tres Valles, Imlil y Cascadas de Ourika con el Desierto de Agafay',
  },

  shortDesc: {
    en: 'Discover the spectacular Three Valleys of the Atlas Mountains, explore the famous Ourika waterfalls, visit traditional Berber villages and enjoy the breathtaking landscapes and sunset of the Agafay Desert.',
    fr: 'Découvrez les magnifiques Trois Vallées de l’Atlas, explorez les célèbres cascades de l’Ourika, visitez des villages berbères traditionnels et admirez les paysages spectaculaires et le coucher de soleil dans le désert d’Agafay.',
    es: 'Descubre los espectaculares Tres Valles del Atlas, explora las famosas cascadas de Ourika, visita pueblos bereberes tradicionales y disfruta de los impresionantes paisajes y del atardecer en el desierto de Agafay.',
  },

  longDesc: {
    en: 'Discover the incredible diversity of Morocco on an unforgettable full-day journey from Marrakech through the Three Valleys of the Atlas Mountains, the famous Ourika waterfalls and the beautiful Agafay Desert. Your adventure begins with a scenic drive into the Atlas Mountains, exploring the green landscapes of the Ourika and Asni valleys before reaching Imlil, a traditional mountain village surrounded by impressive peaks and spectacular views of Mount Toubkal, North Africa’s highest mountain. Continue your journey through authentic Amazigh villages, terraced fields, mountain roads and beautiful natural scenery. In the Ourika Valley, discover the famous Setti Fatma waterfalls and enjoy a guided walk through the mountain landscape, with opportunities to experience the local atmosphere and photograph the waterfalls. Along the way, learn about traditional Berber architecture, mountain farming and the everyday life of local communities. In the afternoon, leave the mountains behind and travel towards the extraordinary rocky landscapes of the Agafay Desert. Arrive at a beautiful desert camp surrounded by spectacular hills and open landscapes. Relax, explore the surroundings, take memorable photographs and enjoy the peaceful atmosphere of the desert as the sun sets over the horizon. From green mountain valleys and cascading waterfalls to the unique rocky landscapes of Agafay, this experience combines nature, culture, adventure and authentic Moroccan hospitality in one remarkable day.',

    fr: 'Découvrez la diversité exceptionnelle du Maroc lors d’une journée inoubliable au départ de Marrakech, à travers les trois vallées de l’Atlas, les célèbres cascades de l’Ourika et les magnifiques paysages du désert d’Agafay. Votre aventure commence par une route panoramique dans les montagnes de l’Atlas, à la découverte des paysages verdoyants des vallées de l’Ourika et d’Asni, avant de rejoindre Imlil, un village de montagne traditionnel entouré de sommets impressionnants et offrant de superbes vues sur le mont Toubkal, le plus haut sommet d’Afrique du Nord. Continuez à travers les villages amazighs, les terrasses agricoles, les routes de montagne et les magnifiques paysages naturels. Dans la vallée de l’Ourika, découvrez les célèbres cascades de Setti Fatma et profitez d’une randonnée accompagnée au cœur des montagnes. Découvrez l’architecture berbère traditionnelle, l’agriculture de montagne et la vie quotidienne des communautés locales. Dans l’après-midi, quittez les montagnes pour rejoindre les paysages rocheux extraordinaires du désert d’Agafay. Arrivez dans un magnifique campement entouré de collines désertiques et de grands espaces. Détendez-vous, explorez les environs, prenez de belles photos et admirez les couleurs spectaculaires du coucher de soleil dans une atmosphère paisible. Entre vallées verdoyantes, cascades et paysages désertiques, cette expérience réunit nature, culture, aventure et hospitalité marocaine.',

    es: 'Descubre la increíble diversidad de Marruecos en una inolvidable excursión de día completo desde Marrakech a través de los Tres Valles del Atlas, las famosas cascadas de Ourika y los impresionantes paisajes del desierto de Agafay. La aventura comienza con un recorrido panorámico por las montañas del Atlas, descubriendo los paisajes verdes de los valles de Ourika y Asni antes de llegar a Imlil, un pueblo tradicional de montaña rodeado de impresionantes cumbres y con espectaculares vistas del monte Toubkal, la montaña más alta del norte de África. Continúa el viaje por pueblos amazigh tradicionales, campos en terrazas, carreteras de montaña y paisajes naturales. En el valle de Ourika descubrirás las famosas cascadas de Setti Fatma y disfrutarás de una caminata guiada por las montañas, con tiempo para conocer el entorno local y fotografiar las cascadas. Durante el recorrido aprenderás sobre la arquitectura bereber, la agricultura de montaña y la vida cotidiana de las comunidades locales. Por la tarde, deja atrás las montañas y dirígete hacia los extraordinarios paisajes rocosos del desierto de Agafay. Llegarás a un hermoso campamento rodeado de colinas desérticas y amplios paisajes. Relájate, explora los alrededores, toma fotografías inolvidables y contempla los espectaculares colores del atardecer en un ambiente tranquilo. Desde los verdes valles de montaña y las cascadas hasta los paisajes rocosos de Agafay, esta experiencia combina naturaleza, cultura, aventura y auténtica hospitalidad marroquí.',
  },

  // EXPERIENCE DETAILS
  category: 'full-day',
  duration: '12-13 hours',
  price: 200,
  difficulty: 'Moderate',
  groupSize: '2-7 guests',
  para: {
  en: 'Full-day trip to the Three Valleys',
  fr: 'Excursion d’une journée aux Trois Vallées',
  es: 'Excursión de día completo a los Tres Valles',
},

booking: {
  en: 'Book the Three Valleys Excursion',
  fr: 'Réserver l’excursion aux Trois Vallées',
  es: 'Reservar la excursión a los Tres Valles',
},

  // IMAGES
  image: '/images/three valleys -Ourika- Imlil - Agafay desert/imlil-berber-village-mountain-view.jpg',

  gallery: [
    '/images/three valleys -Ourika- Imlil - Agafay desert/setti-fatma-seven-waterfalls-ourika-valley.jpg',
   
    '/images/three valleys -Ourika- Imlil - Agafay desert/ourika-valley-waterfalls-mountains-hiking-snacks.avif',
    '/images/three valleys -Ourika- Imlil - Agafay desert/ourika-valley-seven-waterfalls-morocco.webp',
    '/images/three valleys -Ourika- Imlil - Agafay desert/imlil-valley-river-and-mountain-landscape.webp',
    '/images/three valleys -Ourika- Imlil - Agafay desert/imlil-berber-village-mountain-view.jpg',
    '/images/three valleys -Ourika- Imlil - Agafay desert/imlil-atlas-mountains-hiking-trails.jpg',
       
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika_valley_mountains.webp',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-road-artisanat-first-waterfall-hike.webp',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-atlas-mountains.jpg.jpg',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-camel-riding-river.webp',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/setti-fatma-seven-waterfalls-ourika-valley.webp',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-berber-village.jpeg',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-camel-riding.jpeg',
    '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-camel-ridingtours.avif',
      '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-group.avif',       
      '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-to-waterfalls.avif',
      '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-road-artisanat-shops-mountains.webp',
      
  
  ],

  // HIGHLIGHTS
  highlights: {
    en: [
      'Discover the Three Valleys of the Atlas Mountains',
      'Explore traditional villages and mountain landscapes around Imlil',
      'Enjoy a guided walk to the famous Ourika waterfalls',
      'Discover Amazigh culture and traditional mountain life',
      'Travel through spectacular Atlas Mountain roads and viewpoints',
      'Explore the unique rocky landscapes of the Agafay Desert',
      'Admire the beautiful sunset over the Agafay hills',
      'Relax and enjoy the peaceful atmosphere of a desert camp',
      'Comfortable round-trip transport from Marrakech',
    ],

    fr: [
      'Découvrez les trois vallées des montagnes de l’Atlas',
      'Explorez les villages traditionnels et les paysages de montagne autour d’Imlil',
      'Profitez d’une randonnée vers les célèbres cascades de l’Ourika',
      'Découvrez la culture amazighe et la vie traditionnelle en montagne',
      'Traversez les magnifiques routes et points de vue de l’Atlas',
      'Explorez les paysages rocheux uniques du désert d’Agafay',
      'Admirez le magnifique coucher de soleil sur les collines d’Agafay',
      'Détendez-vous dans l’atmosphère paisible d’un campement du désert',
      'Transport confortable aller-retour depuis Marrakech',
    ],

    es: [
      'Descubre los Tres Valles de las montañas del Atlas',
      'Explora pueblos tradicionales y paisajes de montaña alrededor de Imlil',
      'Disfruta de una caminata hasta las famosas cascadas de Ourika',
      'Descubre la cultura amazigh y la vida tradicional de montaña',
      'Recorre las espectaculares carreteras y miradores del Atlas',
      'Explora los paisajes rocosos del desierto de Agafay',
      'Contempla el hermoso atardecer sobre las colinas de Agafay',
      'Relájate y disfruta del ambiente tranquilo de un campamento en el desierto',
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
      time: '15:00',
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
        en: 'Arrive at a beautiful desert camp surrounded by the rocky hills of Agafay. Relax, explore the surroundings and admire the changing colours of the desert as the sun sets over the landscape. Take photographs and experience the unique atmosphere of the Moroccan desert.',
        fr: 'Arrivez dans un magnifique campement entouré des collines rocheuses d’Agafay. Détendez-vous, explorez les environs et admirez les couleurs changeantes du désert au coucher du soleil. Prenez des photos et découvrez l’atmosphère unique du désert marocain.',
        es: 'Llega a un hermoso campamento rodeado de las colinas rocosas de Agafay. Relájate, explora los alrededores y contempla cómo cambian los colores del desierto durante la puesta de sol. Haz fotografías y vive el ambiente único del desierto marroquí.',
      },
    },

    {
      time: '19:00',
      title: {
        en: 'Return to Marrakech',
        fr: 'Retour à Marrakech',
        es: 'Regreso a Marrakech',
      },
      desc: {
        en: 'After an unforgettable day exploring the Atlas Mountains, traditional villages, waterfalls and Agafay Desert, enjoy a comfortable drive back to Marrakech.',
        fr: 'Après une journée inoubliable à explorer les montagnes de l’Atlas, les villages traditionnels, les cascades et le désert d’Agafay, profitez d’un trajet confortable pour retourner à Marrakech.',
        es: 'Después de un día inolvidable explorando las montañas del Atlas, los pueblos tradicionales, las cascadas y el desierto de Agafay, disfruta de un cómodo regreso a Marrakech.',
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
      'Agafay Desert camp visit',
    ],

    fr: [
      'Transport confortable aller-retour depuis Marrakech',
      'Chauffeur professionnel local',
      'Guide local de montagne pour la randonnée aux cascades de l’Ourika',
      'Découvertes culturelles accompagnées pendant le parcours',
      'Visite des trois vallées et d’Imlil',
      'Visite d’un campement dans le désert d’Agafay',
    ],

    es: [
      'Transporte cómodo de ida y vuelta desde Marrakech',
      'Conductor profesional local',
      'Guía local de montaña para la caminata a las cascadas de Ourika',
      'Descubrimientos culturales guiados durante el recorrido',
      'Visita a los Tres Valles e Imlil',
      'Visita a un campamento en el desierto de Agafay',
    ],
  },

  // WHAT'S NOT INCLUDED
  notIncluded: {
    en: [
      'Personal expenses and souvenirs',
      'Optional activities at the Agafay camp',
      'Tips and gratuities',
    ],

    fr: [
      'Dépenses personnelles et souvenirs',
      'Activités facultatives au campement d’Agafay',
      'Pourboires',
    ],

    es: [
      'Gastos personales y recuerdos',
      'Actividades opcionales en el campamento de Agafay',
      'Propinas',
    ],
  },

  // RATINGS & VISIBILITY
  rating: 4.80,
  reviewsCount: 71,
  featured: true,
}, 

//merzouga
{
  id: 'merzouga-desert',
  slug: '3-day-merzouga-sahara-desert-tour-from-marrakech',
  title: {
    en: '3-Day Merzouga Sahara Desert Adventure',
    fr: 'Circuit de 3 jours dans le désert du Sahara à Merzouga',
    es: 'Aventura de 3 días en el desierto del Sahara de Merzouga'
  },
  shortDesc: {
    en: 'Cross the Atlas Mountains, discover ancient kasbahs and experience a magical night among the Sahara dunes.',
    fr: 'Traversez les montagnes de l’Atlas, découvrez d’anciennes kasbahs et vivez une nuit magique au cœur des dunes du Sahara.',
    es: 'Cruza las montañas del Atlas, descubre antiguas kasbahs y vive una noche mágica entre las dunas del Sahara.'
  },
  longDesc: {
    en: 'Set off from Marrakech on an unforgettable three-day journey to the Merzouga Desert. Travel across the spectacular High Atlas Mountains, visit traditional Berber villages and explore the historic Kasbah of Aït Ben Haddou. Continue through the dramatic landscapes of southern Morocco, passing through the Dades Valley and the impressive Todra Gorges. In Merzouga, enjoy a camel trek across the golden Erg Chebbi dunes, watch the sunset over the Sahara and spend the night in a desert camp under a sky full of stars. Experience the hospitality, landscapes and traditions of southern Morocco before returning to Marrakech.',
    fr: 'Partez de Marrakech pour un voyage inoubliable de trois jours vers le désert de Merzouga. Traversez les magnifiques montagnes du Haut Atlas, découvrez des villages berbères traditionnels et explorez la célèbre kasbah d’Aït Ben Haddou. Continuez à travers les paysages du sud marocain, la vallée du Dadès et les impressionnantes gorges du Todra. À Merzouga, profitez d’une balade à dos de chameau dans les dunes dorées de l’Erg Chebbi, admirez le coucher du soleil et passez une nuit dans un campement saharien sous un magnifique ciel étoilé. Découvrez l’hospitalité et les traditions du sud du Maroc avant de retourner à Marrakech.',
    es: 'Sal de Marrakech para vivir un viaje inolvidable de tres días hacia el desierto de Merzouga. Cruza las espectaculares montañas del Alto Atlas, descubre pueblos bereberes tradicionales y visita la famosa kasbah de Ait Ben Haddou. Continúa por los impresionantes paisajes del sur de Marruecos, el valle del Dades y las gargantas del Todra. Al llegar a Merzouga, disfruta de un paseo en camello por las dunas doradas de Erg Chebbi, contempla la puesta de sol y pasa la noche en un campamento del desierto bajo un cielo lleno de estrellas. Descubre la hospitalidad y las tradiciones del sur de Marruecos antes de regresar a Marrakech.'
  },
  category: 'Sahara-Desert',
  duration: '3 days',
  price: 400,
  originalPrice: 475,
  difficulty: 'Easy',
  groupSize: '2-16 guests',
  para: {
  en: '3-day trip to the Merzouga Sahara Desert',
  fr: 'Circuit de 3 jours dans le désert de Merzouga',
  es: 'Viaje de 3 días al desierto de Merzouga',
},

booking: {
  en: 'Book the Merzouga Sahara Desert Tour',
  fr: 'Réserver le circuit dans le désert de Merzouga',
  es: 'Reservar la excursión al desierto de Merzouga',
},
  image: '/images/Merzouga Sahara Desert Tour/merzouga-sahara-desert-golden-sand-dunes.avif',
  gallery: [
    '/images/Merzouga Sahara Desert Tour/merzouga-sahara-desert-golden-sand-dunes.avif',
    '/images/Merzouga Sahara Desert Tour/merzouga-camel-trekking-sahara-desert.avif',
    '/images/Merzouga Sahara Desert Tour/kasbah-ait-ben-hadou.avif',
    '/images/Merzouga Sahara Desert Tour/merzouga-sahara-desert-berber-village.avif',
    '/images/Merzouga Sahara Desert Tour/merzouga-sahara-desert-berber-villages.avif',
    '/images/Merzouga Sahara Desert Tour/merzouga-desert-camp-traditional-tents.avif',
    '/images/Merzouga Sahara Desert Tour/merzouga-sahara-sunset-over-sand-dunes.avif',
    '/images/Merzouga Sahara Desert Tour/merzouga-4x4-desert-adventure-morocco.avif',
    '/images/Merzouga Sahara Desert Tour/merzouga-sahara-desert-starry-night-sky.avif',
    '/images/Merzouga Sahara Desert Tour/erg-chebbi-dunes-merzouga-morocco.avif',
  ],
  highlights: {
    en: [
      'Journey across the High Atlas Mountains',
      'Visit the UNESCO-listed Aït Ben Haddou Kasbah',
      'Discover the Dades Valley and Todra Gorges',
      'Explore the golden Erg Chebbi dunes',
      'Camel trek at sunset in the Sahara',
      'Overnight stay in a desert camp',
      'Traditional Moroccan dinner and breakfast',
      'Stargazing in the Sahara Desert'
    ],
    fr: [
      'Traversée des montagnes du Haut Atlas',
      'Visite de la kasbah d’Aït Ben Haddou, classée à l’UNESCO',
      'Découverte de la vallée du Dadès et des gorges du Todra',
      'Exploration des dunes dorées de l’Erg Chebbi',
      'Balade à dos de chameau au coucher du soleil',
      'Nuit dans un campement saharien',
      'Dîner traditionnel marocain et petit-déjeuner',
      'Observation des étoiles dans le désert'
    ],
    es: [
      'Ruta por las montañas del Alto Atlas',
      'Visita a la kasbah de Ait Ben Haddou, Patrimonio de la UNESCO',
      'Descubre el valle del Dades y las gargantas del Todra',
      'Explora las dunas doradas de Erg Chebbi',
      'Paseo en camello al atardecer',
      'Noche en un campamento del desierto',
      'Cena tradicional marroquí y desayuno',
      'Observación de estrellas en el Sahara'
    ]
  },
  itinerary: [
    {
      time: 'Day 1',
      title: {
        en: 'Marrakech – Aït Ben Haddou – Dades Valley',
        fr: 'Marrakech – Aït Ben Haddou – Vallée du Dadès',
        es: 'Marrakech – Ait Ben Haddou – Valle del Dades'
      },
      desc: {
        en: 'Depart from Marrakech, cross the High Atlas Mountains through the Tizi n’Tichka Pass and visit the historic Aït Ben Haddou Kasbah. Continue through Ouarzazate and the Valley of Roses before reaching the Dades Valley for the night.',
        fr: 'Départ de Marrakech, traversée du Haut Atlas par le col de Tizi n’Tichka et visite de la kasbah historique d’Aït Ben Haddou. Continuation vers Ouarzazate et la vallée des Roses avant de rejoindre la vallée du Dadès pour la nuit.',
        es: 'Salida de Marrakech, travesía del Alto Atlas por el puerto de Tizi n’Tichka y visita de la histórica kasbah de Ait Ben Haddou. Continuación hacia Ouarzazate y el Valle de las Rosas antes de llegar al valle del Dades para pasar la noche.'
      }
    },
    {
      time: 'Day 2',
      title: {
        en: 'Dades Valley – Todra Gorges – Merzouga Desert',
        fr: 'Vallée du Dadès – Gorges du Todra – Désert de Merzouga',
        es: 'Valle del Dades – Gargantas del Todra – Desierto de Merzouga'
      },
      desc: {
        en: 'Explore the spectacular Todra Gorges before travelling through traditional desert villages towards Merzouga. Enjoy a camel trek across the Erg Chebbi dunes at sunset and spend the night in a Sahara desert camp.',
        fr: 'Explorez les impressionnantes gorges du Todra avant de traverser des villages traditionnels en direction de Merzouga. Profitez d’une balade à dos de chameau dans les dunes de l’Erg Chebbi au coucher du soleil et passez la nuit dans un campement saharien.',
        es: 'Explora las impresionantes gargantas del Todra antes de atravesar pueblos tradicionales hacia Merzouga. Disfruta de un paseo en camello por las dunas de Erg Chebbi al atardecer y pasa la noche en un campamento del Sahara.'
      }
    },
    {
      time: 'Day 3',
      title: {
        en: 'Merzouga – Return to Marrakech',
        fr: 'Merzouga – Retour à Marrakech',
        es: 'Merzouga – Regreso a Marrakech'
      },
      desc: {
        en: 'Wake up early to admire the sunrise over the dunes. After breakfast, begin the return journey to Marrakech, enjoying scenic stops along the way.',
        fr: 'Réveillez-vous tôt pour admirer le lever du soleil sur les dunes. Après le petit-déjeuner, commencez le retour vers Marrakech avec des arrêts panoramiques en chemin.',
        es: 'Despiértate temprano para admirar el amanecer sobre las dunas. Después del desayuno, comienza el viaje de regreso a Marrakech con paradas panorámicas durante el recorrido.'
      }
    }
  ],
  included: {
    en: [
      'Transport from Marrakech in an air-conditioned vehicle',
      'Driver and transport expenses',
      'Accommodation during the tour',
      'Desert camp overnight stay',
      'Camel trek in Merzouga',
      'Breakfasts and dinners as specified in the package'
    ],
    fr: [
      'Transport depuis Marrakech en véhicule climatisé',
      'Chauffeur et frais de transport',
      'Hébergement pendant le circuit',
      'Nuit dans un campement saharien',
      'Balade à dos de chameau à Merzouga',
      'Petits-déjeuners et dîners selon le forfait'
    ],
    es: [
      'Transporte desde Marrakech en vehículo climatizado',
      'Conductor y gastos de transporte',
      'Alojamiento durante el circuito',
      'Noche en un campamento del desierto',
      'Paseo en camello en Merzouga',
      'Desayunos y cenas según el paquete'
    ]
  },
  notIncluded: {
    en: [
      'Lunches',
      'Drinks',
      'Optional activities',
      'Personal expenses',
      'Tips'
    ],
    fr: [
      'Déjeuners',
      'Boissons',
      'Activités optionnelles',
      'Dépenses personnelles',
      'Pourboires'
    ],
    es: [
      'Almuerzos',
      'Bebidas',
      'Actividades opcionales',
      'Gastos personales',
      'Propinas'
    ]
  },
  rating: 4.7,
  reviewsCount: 53,
  featured: true,
},


// trois vallee avec diner a agafay
{
  // BASIC INFORMATION
  id: 'three-valleys-agafay Dinner',
  slug: 'three-valleys-day-trip-from-marrakech',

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
  price: 300, 
  difficulty: 'Moderate',
  groupSize: '2-7 guests',
  para: {
  en: 'Atlas Mountains trip with Agafay dinner',
  fr: 'Excursion dans l’Atlas avec dîner à Agafay',
  es: 'Excursión al Atlas con cena en Agafay',
},

booking: {
  en: 'Book the Three Valleys & Agafay Dinner',
  fr: 'Réserver l’excursion aux Trois Vallées avec dîner à Agafay',
  es: 'Reservar la excursión a los Tres Valles con cena en Agafay',
},

  // IMAGES
  image: '/images/three valleys -Ourika- Imlil - Agafay desert/three-valleys-atlas-mountains-morocco.jpg',

  gallery: [
    '/images/three valleys -Ourika- Imlil - Agafay desert/setti-fatma-seven-waterfalls-ourika-valley.webp',
    '/images/three valleys -Ourika- Imlil - Agafay desert/setti-fatma-mountain-hiking-trail-pick-from-marrakesh.png',
    '/images/three valleys -Ourika- Imlil - Agafay desert/ourika-valley-waterfalls-mountains-hiking-snacks.avif',
   ' /images/three valleys -Ourika- Imlil - Agafay desert/ourika-valley-seven-waterfalls-morocco.webp',
    '/images/three valleys -Ourika- Imlil - Agafay desert/imlil-valley-river-and-mountain-landscape.webp',
    '/images/three valleys -Ourika- Imlil - Agafay desert/imlil-berber-village-mountain-view.jpg',
    '/images/three valleys -Ourika- Imlil - Agafay desert/imlil-atlas-mountains-hiking-trails.jpg',
    '/images/three valleys -Ourika- Imlil - Agafay desert/gafay-desert-moroccan-dinner-under-stars.jpg',
    
   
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
   rating: 4.80,
  reviewsCount: 91,
  featured: false,
},

  //cooking class

{
  // BASIC INFORMATION
  id: 'cooking-class',
  slug: 'moroccan-cooking-class-ourika-valley',

  title: {
    en: 'Traditional Moroccan Cooking Class in berber house',
    fr: 'Cours de cuisine marocaine traditionnelle ',
    es: 'Clase de cocina marroquí tradicional en una casa bereber',
  },

  shortDesc: {
    en: 'Discover the secrets of Moroccan cuisine and prepare traditional tagine and couscous in a welcoming Amazigh family home.',
    fr: 'Découvrez les secrets de la cuisine marocaine et préparez un tajine et un couscous traditionnels dans une chaleureuse maison familiale amazighe.',
    es: 'Descubre los secretos de la cocina marroquí y prepara un tajín y un cuscús tradicionales en un acogedor hogar familiar amazigh.',
  },

  longDesc: {
    en: 'Discover the authentic flavors of Morocco through a hands-on cooking experience in a traditional Amazigh home in the Ourika Valley. Begin by exploring the local market or a village shop to select fresh seasonal ingredients, aromatic herbs and traditional spices. Then step into a welcoming family kitchen, where you will learn how to prepare classic Moroccan dishes, from slowly cooked tagine to traditional couscous. Discover local cooking techniques, prepare fresh ingredients and enjoy the aromas of Moroccan home cooking. After the class, sit together and enjoy the meal you have prepared, accompanied by freshly brewed Moroccan mint tea. More than just a cooking lesson, this is an opportunity to experience Amazigh hospitality, local traditions and everyday life in the Atlas Mountains.',

    fr: 'Découvrez les saveurs authentiques du Maroc à travers un atelier de cuisine participatif dans une maison amazighe traditionnelle de la vallée de l’Ourika. Commencez par découvrir le marché local ou une petite épicerie du village afin de choisir des produits frais de saison, des herbes aromatiques et des épices traditionnelles. Rejoignez ensuite une cuisine familiale chaleureuse pour apprendre à préparer des plats marocains emblématiques, du tajine mijoté au couscous traditionnel. Découvrez les techniques culinaires locales, préparez les ingrédients et profitez des délicieux parfums de la cuisine marocaine. À la fin de l’atelier, partagez le repas que vous aurez préparé ensemble, accompagné d’un thé à la menthe marocain. Bien plus qu’un simple cours de cuisine, c’est une belle occasion de découvrir l’hospitalité amazighe, les traditions locales et la vie quotidienne dans les montagnes de l’Atlas.',

    es: 'Descubre los auténticos sabores de Marruecos a través de una experiencia práctica de cocina en una casa tradicional amazigh del valle de Ourika. Comienza explorando el mercado local o una pequeña tienda del pueblo para elegir productos frescos de temporada, hierbas aromáticas y especias tradicionales. Después, entra en una acogedora cocina familiar donde aprenderás a preparar algunos de los platos más representativos de Marruecos, desde un tajín cocinado lentamente hasta el tradicional cuscús. Descubre las técnicas culinarias locales, prepara los ingredientes y disfruta de los aromas de la cocina marroquí casera. Al terminar, comparte la comida que habrás preparado, acompañada de un auténtico té marroquí a la menta. Más que una simple clase de cocina, es una oportunidad para descubrir la hospitalidad amazigh, las tradiciones locales y la vida cotidiana en las montañas del Atlas.',
  },

  // EXPERIENCE DETAILS
  category: 'cultural',
  duration: '3.5 hours',
  price: 89,
  difficulty: 'Easy',
  groupSize: '2-8 guests',
  para: {
  en: 'Traditional Moroccan cooking experience',
  fr: 'Cours de cuisine traditionnelle marocaine',
  es: 'Clase de cocina tradicional marroquí',
},

booking: {
  en: 'Book Your Berber House Cooking Class',
  fr: 'Réserver votre cours de cuisine dans une maison berbère',
  es: 'Reservar tu clase de cocina en una casa bereber',
},

  // IMAGES
  image: '/images/Traditional berber cooking class/moroccan-tagine-cooking-over-fire.jpg',

  gallery: [
    '/images/Traditional berber cooking class/moroccan-tagine-cooking-over-fire.jpg',
    '/images/Traditional berber cooking class/amazigh-woman-preparing-moroccan-food.jpg',
    '/images/Traditional berber cooking class/fresh-ingredients-traditional-berber-cuisine.jpg',
    '/images/Traditional berber cooking class/homemade-moroccan-bread-berber-village.jpg',
    '/images/Traditional berber cooking class/authentic-berber-cooking-experience-ourika.jpg',
    '/images/Traditional berber cooking class/authentic-berber-cooking-in-berber-house.webp',
    '/images/Traditional berber cooking class/moroccan-tagine-cooking-over-fire.jpg'
  ],

  // HIGHLIGHTS
  highlights: {
    en: [
      'Explore a traditional local market (Mondays and Thursdays)',
      'Hands-on Moroccan cooking experience',
      'Learn to prepare traditional tagine and couscous',
      'Discover local ingredients, herbs and spices',
      'Enjoy a traditional meal with Moroccan mint tea',
      'Meet a local family and discover Amazigh culture',
      'Enjoy a 20-minute walk through a traditional village',
    ],

    fr: [
      'Découverte du marché local (lundis et jeudis)',
      'Atelier pratique de cuisine marocaine',
      'Apprentissage de la préparation du tajine et du couscous',
      'Découverte des ingrédients, herbes et épices locales',
      'Dégustation du repas préparé avec un thé à la menthe',
      'Rencontre avec une famille locale et découverte de la culture amazighe',
      'Balade de 20 minutes dans un village traditionnel',
    ],

    es: [
      'Visita al mercado local (lunes y jueves)',
      'Experiencia práctica de cocina marroquí',
      'Aprende a preparar tajín y cuscús tradicionales',
      'Descubre ingredientes, hierbas y especias locales',
      'Disfruta de la comida preparada con té marroquí a la menta',
      'Conoce a una familia local y descubre la cultura amazigh',
      'Paseo de 20 minutos por un pueblo tradicional',
    ],
  },

  // ITINERARY
  itinerary: [
    {
      time: '10:00',

      title: {
        en: 'Local Market & Fresh Ingredients',
        fr: 'Marché local et produits frais',
        es: 'Mercado local e ingredientes frescos',
      },

      desc: {
        en: 'Start your experience by selecting fresh seasonal vegetables, herbs and spices. On Mondays and Thursdays, explore the traditional weekly market. On other days, visit a local village shop and discover the ingredients used in everyday Moroccan cooking.',
        fr: 'Commencez votre expérience en choisissant des légumes frais de saison, des herbes aromatiques et des épices. Les lundis et jeudis, découvrez le marché hebdomadaire traditionnel. Les autres jours, visitez une petite épicerie locale et découvrez les ingrédients utilisés dans la cuisine marocaine quotidienne.',
        es: 'Comienza la experiencia seleccionando verduras frescas de temporada, hierbas aromáticas y especias. Los lunes y jueves descubrirás el mercado semanal tradicional. Los demás días visitarás una pequeña tienda local para conocer los ingredientes utilizados en la cocina marroquí.',
      },
    },

    {
      time: '11:00',

      title: {
        en: 'Village Walk & Traditional Cooking Class',
        fr: 'Promenade dans le village et atelier de cuisine',
        es: 'Paseo por el pueblo y clase de cocina tradicional',
      },

      desc: {
        en: 'Enjoy a relaxing 20-minute walk through the village and discover local architecture, traditions and daily life. Then enter a welcoming Amazigh family home and take part in a hands-on cooking class. Learn to prepare traditional Moroccan dishes, discover local cooking techniques and experience the warmth of family hospitality.',
        fr: 'Profitez d’une agréable promenade de 20 minutes dans le village pour découvrir l’architecture locale, les traditions et la vie quotidienne. Entrez ensuite dans une maison familiale amazighe chaleureuse et participez à un atelier de cuisine. Apprenez à préparer des plats marocains traditionnels, découvrez les techniques culinaires locales et profitez de l’hospitalité familiale.',
        es: 'Disfruta de un agradable paseo de 20 minutos por el pueblo para descubrir la arquitectura local, las tradiciones y la vida cotidiana. Después, entra en una acogedora casa familiar amazigh y participa en una clase práctica de cocina. Aprende a preparar platos tradicionales marroquíes, descubre técnicas culinarias locales y disfruta de la hospitalidad familiar.',
      },
    },

    {
      time: '13:00',

      title: {
        en: 'Traditional Lunch & Moroccan Mint Tea',
        fr: 'Déjeuner traditionnel et thé à la menthe',
        es: 'Almuerzo tradicional y té marroquí a la menta',
      },

      desc: {
        en: 'Sit together and enjoy the traditional Moroccan meal you have prepared during the class. Taste your homemade dishes, share stories with your hosts and finish with a glass of freshly prepared Moroccan mint tea before a relaxing walk back through the village.',
        fr: 'Partagez le repas marocain traditionnel que vous aurez préparé pendant l’atelier. Dégustez vos plats faits maison, échangez avec vos hôtes et terminez par un verre de thé marocain fraîchement préparé avant une agréable promenade à travers le village.',
        es: 'Siéntate y disfruta del almuerzo marroquí tradicional que habrás preparado durante la clase. Degusta tus platos caseros, comparte historias con tus anfitriones y termina con un vaso de té marroquí recién preparado antes de dar un agradable paseo de regreso por el pueblo.',
      },
    },
  ],

  // WHAT'S INCLUDED
  included: {
    en: [
      'All cooking ingredients',
      'Hands-on cooking class',
      'Local market visit',
      'Traditional Moroccan lunch',
      'Moroccan mint tea',
      'Digital recipe collection (PDF)',
    ],

    fr: [
      'Tous les ingrédients nécessaires',
      'Atelier pratique de cuisine',
      'Visite du marché local',
      'Déjeuner marocain traditionnel',
      'Thé marocain à la menthe',
      'Recueil de recettes au format PDF',
    ],

    es: [
      'Todos los ingredientes necesarios',
      'Clase práctica de cocina',
      'Visita al mercado local',
      'Almuerzo marroquí tradicional',
      'Té marroquí a la menta',
      'Recetario digital en PDF',
    ],
  },

  // WHAT'S NOT INCLUDED
  notIncluded: {
    en: [
      'Personal expenses',
      'Transportation to the village',
    ],

    fr: [
      'Dépenses personnelles',
      'Transport jusqu’au village',
    ],

    es: [
      'Gastos personales',
      'Transporte hasta el pueblo',
    ],
  },

  // RATINGS & VISIBILITY
  rating: 4.6,
  reviewsCount: 46,
  featured: true,
},

...ballonExperiences,
...camelExperiences,

//1 day Guided Hiking in the Atlas Mountains
{
  // BASIC INFORMATION
  id: 'hiking',
 slug: 'atlas-mountains-day-hike-from-marrakech',

  title: {
    en: '1-Day Guided Hiking in the Atlas Mountains',
    fr: 'Un jour de Randonnée Guidée dans les Montagnes de l’Atlas',
    es: 'un Dia de Senderismo Guiado en las Montañas del Atlas',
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
  category: 'full-day',
  duration: '5-6 hours',
  price: 250,
  difficulty: 'Moderate',
  groupSize: '2-12 guests',
  para: {
  en: 'Full-day guided hike in the Atlas Mountains',
  fr: 'Randonnée guidée d’une journée dans le Haut Atlas',
  es: 'Ruta guiada de un día por las montañas del Atlas',
},

booking: {
  en: 'Book Your Atlas Mountains Hiking Trip',
  fr: 'Réserver votre randonnée dans le Haut Atlas',
  es: 'Reservar tu ruta de senderismo por el Atlas',
},
  

  // IMAGES
  image:'/images/Guided Hiking in Atlas Mountains/berber-villages-atlas-mountain-trek.jpg' ,

  gallery: [
          '/images/Guided Hiking in Atlas Mountains/berber-villages-atlas-mountain-trek.jpg',
         
          '/images/Guided Hiking in Atlas Mountains/guided-hiking-atlas-mountains-morocco.jpg',
          '/images/Guided Hiking in Atlas Mountains/high-atlas-mountain-hiking-trail.webp',
          '/images/Guided Hiking in Atlas Mountains/local-guide-hiking-atlas-mountains.jpg',
          '/images/Traditional berber cooking class/authentic-berber-cooking-in-berber-house.webp',
          '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-berber-village.jpeg'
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
    en: [ 'Lunch', 'Personal expenses and gratuities'],
    fr: [ 'Déjeuner', 'Dépenses personnelles et pourboires'],
    es: [ 'Almuerzo', 'Gastos personales y propinas'],
  },

  // RATINGS & VISIBILITY
  rating: 4.46,
  reviewsCount: 33,
  featured: true,
},

 //2-day-atlas-mountains-guided-hiking

{
  // BASIC INFORMATION
  id: 'hiking-2days',
 slug: '2-day-atlas-mountains-trek-from-marrakech',

  title: {
    en: '2-Day Atlas Mountains Hiking Adventure with Certified Guide',
    fr: 'Randonnée de 2 Jours dans le Haut Atlas avec Guide Certifié',
    es: 'Trekking de 2 Días por el Atlas con Guía Certificado',
  },

  shortDesc: {
    en: 'Experience two unforgettable days hiking through the High Atlas Mountains, Berber villages and breathtaking mountain trails with a professional certified mountain guide. Transportation and meals included.',
    fr: 'Vivez deux journées inoubliables de randonnée dans le Haut Atlas, à travers les villages berbères et des sentiers spectaculaires, accompagné d’un guide de montagne professionnel certifié. Transport et repas inclus.',
    es: 'Disfruta de dos días inolvidables de senderismo por el Alto Atlas, pueblos bereberes y espectaculares senderos de montaña con un guía profesional certificado. Transporte y comidas incluidos.',
  },

  longDesc: {
    en: 'Discover the spectacular beauty of Morocco’s High Atlas Mountains on a two-day guided hiking adventure departing from Marrakech. Accompanied by a professional certified mountain guide, explore breathtaking mountain trails, traditional Berber villages, green valleys, walnut groves and impressive panoramic viewpoints. During this adventure, experience authentic Amazigh culture, meet local communities and discover the traditional lifestyle of mountain villages. Enjoy scenic hiking routes adapted to your fitness level, peaceful mountain landscapes and authentic Moroccan meals along the way. With round-trip transportation from Marrakech, meals and the expertise of a professional mountain guide included, this two-day experience is an ideal opportunity to discover the natural beauty and cultural heritage of the Atlas Mountains.',

    fr: 'Découvrez la beauté spectaculaire du Haut Atlas marocain lors d’une randonnée guidée de deux jours au départ de Marrakech. Accompagné d’un guide de montagne professionnel certifié, explorez des sentiers magnifiques, des villages berbères traditionnels, des vallées verdoyantes, des noyers et des panoramas exceptionnels. Découvrez la culture amazighe, rencontrez les communautés locales et partagez leur mode de vie traditionnel. Profitez de parcours adaptés à votre condition physique et de repas marocains authentiques. Le transport aller-retour depuis Marrakech, les repas et l’accompagnement d’un guide professionnel sont inclus.',

    es: 'Descubre la espectacular belleza del Alto Atlas marroquí en una aventura de senderismo guiado de dos días desde Marrakech. Acompañado por un guía de montaña profesional certificado, explora impresionantes senderos, pueblos bereberes tradicionales, valles verdes, bosques de nogales y miradores panorámicos. Conoce la cultura amazigh, visita comunidades locales y descubre el estilo de vida tradicional de las montañas. Disfruta de rutas adaptadas a tu condición física y de auténticas comidas marroquíes. El transporte de ida y vuelta desde Marrakech, las comidas y el acompañamiento de un guía profesional están incluidos.',
  },

  // EXPERIENCE DETAILS
  category: 'full-day',
  duration: '2 days',
  price: 400,
  difficulty: 'Moderate',
  groupSize: '2-10 guests',
  para: {
  en: 'Full-day guided hike in the Atlas Mountains',
  fr: 'Randonnée guidée d’une journée dans le Haut Atlas',
  es: 'Ruta guiada de un día por las montañas del Atlas',
},

  booking: {
  en: 'Book Your Atlas Mountains Hiking Trip',
  fr: 'Réserver votre randonnée dans le Haut Atlas',
  es: 'Reservar tu ruta de senderismo por el Atlas',
},

  // IMAGES
  image: '/images/Guided Hiking in Atlas Mountains/local-guide-hiking-atlas-mountains.jpg',

  gallery: [
    '/images/Guided Hiking in Atlas Mountains/berber-villages-atlas-mountain-trek.jpg',
    
          '/images/Guided Hiking in Atlas Mountains/guided-hiking-atlas-mountains-morocco.jpg',
          '/images/Guided Hiking in Atlas Mountains/high-atlas-mountain-hiking-trail.webp',
          '/images/Guided Hiking in Atlas Mountains/local-guide-hiking-atlas-mountains.jpg',
          '/images/Traditional berber cooking class/authentic-berber-cooking-in-berber-house.webp',
          '/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-berber-village.jpeg'

  ],

  // HIGHLIGHTS
  highlights: {
    en: [
      'Two full days exploring the spectacular High Atlas Mountains',
      'Professional certified mountain guide throughout the adventure',
      'Discover traditional Berber villages and authentic Amazigh culture',
      'Explore scenic mountain trails, valleys and panoramic viewpoints',
      'Experience local hospitality and authentic Moroccan meals',
      'Round-trip transportation from Marrakech included',
    ],

    fr: [
      'Deux journées complètes à explorer les magnifiques montagnes du Haut Atlas',
      'Accompagnement par un guide de montagne professionnel certifié',
      'Découverte des villages berbères et de la culture amazighe',
      'Exploration de sentiers, vallées et panoramas exceptionnels',
      'Hospitalité locale et repas marocains authentiques',
      'Transport aller-retour depuis Marrakech inclus',
    ],

    es: [
      'Dos días completos explorando las impresionantes montañas del Alto Atlas',
      'Guía de montaña profesional certificado durante toda la aventura',
      'Descubre pueblos bereberes y la auténtica cultura amazigh',
      'Explora senderos, valles y espectaculares miradores',
      'Disfruta de la hospitalidad local y comidas marroquíes',
      'Transporte de ida y vuelta desde Marrakech incluido',
    ],
  },

  // ITINERARY
  itinerary: [
    {
      time: 'DAY 1',

      title: {
        en: 'Journey into the High Atlas Mountains',
        fr: 'Départ à la découverte du Haut Atlas',
        es: 'Comienza la aventura en el Alto Atlas',
      },

      desc: {
        en: 'Depart from Marrakech by private transportation towards the beautiful Atlas Mountains. Meet your professional certified mountain guide and begin your hiking adventure through traditional Berber villages, green valleys and spectacular mountain landscapes. Discover local traditions, agricultural terraces and the authentic lifestyle of Amazigh communities. Enjoy a traditional Moroccan lunch, followed by an afternoon hike through scenic mountain trails. End the day at your mountain accommodation and enjoy a relaxing evening surrounded by nature.',
        fr: 'Partez de Marrakech en transport privé vers les magnifiques montagnes de l’Atlas. Retrouvez votre guide de montagne professionnel certifié et commencez votre randonnée à travers les villages berbères, les vallées verdoyantes et les paysages montagneux. Découvrez les traditions locales, les terrasses agricoles et le mode de vie amazigh. Profitez d’un déjeuner marocain traditionnel, puis poursuivez votre randonnée dans l’après-midi. Terminez la journée dans votre hébergement en montagne.',
        es: 'Sal desde Marrakech en transporte privado hacia las hermosas montañas del Atlas. Conoce a tu guía de montaña profesional certificado y comienza la caminata por pueblos bereberes, valles verdes y espectaculares paisajes montañosos. Descubre las tradiciones locales, los campos en terrazas y el estilo de vida amazigh. Disfruta de un almuerzo tradicional marroquí y continúa la ruta por la tarde. Termina el día en tu alojamiento de montaña.',
      },
    },

    {
      time: 'DAY 2',

      title: {
        en: 'Mountain Trails, Panoramic Views & Return to Marrakech',
        fr: 'Sentiers de montagne, panoramas et retour à Marrakech',
        es: 'Senderos de montaña, panorámicas y regreso a Marrakech',
      },

      desc: {
        en: 'Wake up surrounded by the peaceful atmosphere of the Atlas Mountains and enjoy breakfast before continuing your hiking adventure. Follow beautiful mountain paths towards panoramic viewpoints, traditional villages and impressive natural landscapes. Discover more of the region with your certified guide, enjoy a traditional Moroccan lunch and take time to appreciate the mountain scenery. In the afternoon, descend towards the meeting point and travel back to Marrakech by private transportation, bringing your two-day Atlas Mountains adventure to an end.',
        fr: 'Réveillez-vous au cœur des paysages paisibles de l’Atlas et profitez du petit-déjeuner avant de poursuivre votre randonnée. Empruntez de magnifiques sentiers vers des panoramas exceptionnels, des villages traditionnels et des paysages naturels impressionnants. Découvrez davantage la région avec votre guide certifié, profitez d’un déjeuner marocain traditionnel et admirez les paysages. Dans l’après-midi, rejoignez le point de départ et retournez à Marrakech en transport privé.',
        es: 'Despierta rodeado de la tranquilidad de las montañas del Atlas y disfruta del desayuno antes de continuar la aventura. Sigue hermosos senderos hacia miradores panorámicos, pueblos tradicionales e impresionantes paisajes naturales. Descubre más de la región con tu guía certificado, disfruta de un almuerzo tradicional marroquí y contempla las montañas. Por la tarde, regresa al punto de encuentro y vuelve a Marrakech en transporte privado.',
      },
    },
  ],

  // WHAT'S INCLUDED
  included: {
    en: [
      'Professional certified mountain guide for 2 days',
      'Round-trip private transportation from Marrakech',
      'Meals during the 2-day hiking adventure',
      'Traditional Moroccan breakfast and lunches',
      'Mountain accommodation',
    ],

    fr: [
      'Guide de montagne professionnel certifié pendant 2 jours',
      'Transport privé aller-retour depuis Marrakech',
      'Repas pendant les 2 jours de randonnée',
      'Petits-déjeuners et déjeuners marocains traditionnels',
      'Hébergement en montagne',
    ],

    es: [
      'Guía de montaña profesional certificado durante 2 días',
      'Transporte privado de ida y vuelta desde Marrakech',
      'Comidas durante los 2 días de senderismo',
      'Desayunos y almuerzos tradicionales marroquíes',
      'Alojamiento en la montaña',
    ],
  },

  // WHAT'S NOT INCLUDED
  notIncluded: {
    en: [
      'Personal expenses',
      'Travel insurance',
      'Tips and gratuities',
    ],

    fr: [
      'Dépenses personnelles',
      'Assurance voyage',
      'Pourboires',
    ],

    es: [
      'Gastos personales',
      'Seguro de viaje',
      'Propinas',
    ],
  },

  // RATINGS & VISIBILITY
  rating: 4.5,
  reviewsCount: 37,
  featured: false,
},






//full day hiking
{
  id: 'full-day-atlas-hiking',
  slug: 'atlas-mountains-day-trip-with-cooking-class',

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
  price: 190, // Set your actual selling price before publishing
  // originalPrice: 0, // Add only when offering a genuine discount

  difficulty: 'Moderate',
  groupSize: '2-15 guests',
  para: {
  en: 'Full-day guided hike in the Atlas Mountains',
  fr: 'Randonnée guidée d’une journée dans le Haut Atlas',
  es: 'Ruta guiada de un día por las montañas del Atlas',
},

booking: {
  en: 'Book Your Atlas Mountains Hiking Trip',
  fr: 'Réserver votre randonnée dans le Haut Atlas',
  es: 'Reservar tu ruta de senderismo por el Atlas',
},

  image: '/images/Berber Village full day visit/atlas-mountains-berber-village-landscape.png',

  gallery: [
      '/images/Berber Village full day visit/atlas-mountains-berber-village-landscape.png',
      '/images/Berber Village full day visit/traditional-amazigh-village-atlas-mountains.jpg',
      '/images/Berber Village full day visit/berber-houses-high-atlas-mountain-valley.jpg',
      '/images/Berber Village full day visit/atlas-mountains-local-berber-village-life.webp',
      '/images/Berber Village full day visit/traditional-Moroccan-mountain-village.jpg',
      '/images/Berber Village full day visit/amazigh-culture-atlas-mountains-morocco.jpg',
      '/images/Berber Village full day visit/atlas-mountains-berber-village-scenic-view.jpg',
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
  reviewsCount: 65,
  featured: false,
},


// agafay
{
  id: 'excursion-to-agafay',
  slug: 'agafay-desert-day-tour-from-marrakech',

  title: {
    en: 'Agafay Desert Escape – Half-Day Experience',
    fr: 'Évasion dans le désert d’Agafay – Demi-journée',
    es: 'Escapada al Desierto de Agafay – Medio Día'
  },

  shortDesc: {
    en: 'Escape Marrakech and discover Agafay’s dramatic rocky landscapes, golden hills, Atlas Mountain views and authentic Berber hospitality.',
    fr: 'Échappez à l’agitation de Marrakech et découvrez les paysages rocheux d’Agafay, les collines dorées, les vues sur l’Atlas et l’hospitalité berbère.',
    es: 'Escapa del bullicio de Marrakech y descubre los paisajes rocosos de Agafay, sus colinas doradas, vistas al Atlas y la auténtica hospitalidad bereber.'
  },

  longDesc: {
    en: 'Discover the unique beauty of the Agafay Desert on a half-day escape from Marrakech. Although it is not a sandy Sahara desert, Agafay offers a spectacular landscape of rocky hills, dry valleys and wide-open horizons with views of the High Atlas Mountains on clear days. Explore the desert surroundings, visit a traditional Berber-style camp and experience Moroccan hospitality over a refreshing glass of mint tea. Enjoy the peaceful atmosphere, take memorable photographs and discover a different side of Morocco just outside the city. Optional activities such as camel rides, quad biking and traditional meals can be arranged at an additional cost, depending on availability.',

    fr: 'Découvrez la beauté unique du désert d’Agafay lors d’une escapade d’une demi-journée au départ de Marrakech. Contrairement au Sahara, Agafay offre des collines rocheuses, des vallées arides et de vastes horizons avec des vues sur le Haut Atlas par temps clair. Explorez les environs, découvrez un campement d’inspiration berbère et profitez de l’hospitalité marocaine autour d’un thé à la menthe. Prenez de belles photos et découvrez une autre facette du Maroc, à quelques kilomètres de la ville. Des activités optionnelles comme la balade à dos de chameau, le quad et les repas traditionnels peuvent être organisées avec supplément, selon disponibilité.',

    es: 'Descubre la belleza única del desierto de Agafay en una escapada de medio día desde Marrakech. Aunque no es un desierto de arena como el Sáhara, Agafay ofrece espectaculares colinas rocosas, valles secos y amplios horizontes con vistas al Alto Atlas en días despejados. Explora los alrededores, visita un campamento de estilo bereber y disfruta de la hospitalidad marroquí con un té de menta. Contempla el paisaje, haz fotografías inolvidables y descubre otra cara de Marruecos a poca distancia de la ciudad. Se pueden organizar actividades opcionales como paseos en camello, quad y comidas tradicionales con un coste adicional, según disponibilidad.'
  },

  category: 'Sahara-Desert',
  duration: '5 hours',
  price: 100,
  difficulty: 'Easy',
  groupSize: '2-7 guests',
  para: {
  en: 'Full-day trip to the Agafay Desert',
  fr: 'Excursion d’une journée dans le désert d’Agafay',
  es: 'Excursión de un día al desierto de Agafay',
},

booking: {
  en: 'Book Your Agafay Desert Day Tour',
  fr: 'Réserver votre excursion dans le désert d’Agafay',
  es: 'Reservar tu excursión al desierto de Agafay',
},

  image: '/images/Agafay Desert Tour/agafay-desert-from-marrakesh-fire-party.avif',

  gallery: [
      '/images/Agafay Desert Tour/agafay-desert-rocky-landscape-morocco.avif',
      '/images/Agafay Desert Tour/agafay-desert-camel-ride-marrakech.jpg',
      '/images/Agafay Desert Tour/agafay-desert-camel-riding-marrakech.jpg',
      '/images/Agafay Desert Tour/agafay-desert-Moroccan-desert-restaurant.avif',
      '/images/Agafay Desert Tour/agafay-desert-Moroccan-restaurant.avif',
      '/images/Agafay Desert Tour/agafay-desert-quad-biking-adventure.png',
      '/images/Agafay Desert Tour/agafay-desert-panoramic-atlas-mountains-view.avif',
      
      '/images/Agafay Desert Tour/agafay-desert-pool-mountain-view.avif',
        ],

  highlights: {
    en: [
      'Escape the busy streets of Marrakech',
      'Explore Agafay’s rocky desert landscapes',
      'Enjoy panoramic views of the High Atlas on clear days',
      'Visit a traditional Berber-style desert camp',
      'Experience Moroccan mint tea and local hospitality',
      'Discover beautiful photography spots',
      'Optional camel ride or quad biking',
      'Enjoy an optional traditional Moroccan meal'
    ],

    fr: [
      'Échappez à l’agitation de Marrakech',
      'Explorez les paysages rocheux du désert d’Agafay',
      'Admirez les vues panoramiques sur le Haut Atlas par temps clair',
      'Visitez un campement d’inspiration berbère',
      'Savourez un thé à la menthe et découvrez l’hospitalité marocaine',
      'Profitez de beaux endroits pour la photographie',
      'Balade à dos de chameau ou quad en option',
      'Repas marocain traditionnel en option'
    ],

    es: [
      'Escapa del bullicio de Marrakech',
      'Explora los paisajes rocosos del desierto de Agafay',
      'Disfruta de vistas panorámicas del Alto Atlas en días despejados',
      'Visita un campamento de estilo bereber',
      'Prueba el té de menta y disfruta de la hospitalidad marroquí',
      'Descubre lugares ideales para hacer fotografías',
      'Paseo en camello o quad opcional',
      'Comida tradicional marroquí opcional'
    ]
  },

  itinerary: [
    {
      time: '09:00',
      title: {
        en: 'Departure from Marrakech',
        fr: 'Départ de Marrakech',
        es: 'Salida desde Marrakech'
      },
      desc: {
        en: 'Meet your driver or guide at the agreed meeting point and leave the city behind for the open landscapes of Agafay.',
        fr: 'Retrouvez votre chauffeur ou guide au point de rendez-vous convenu et quittez la ville en direction des paysages d’Agafay.',
        es: 'Reúnete con tu conductor o guía en el punto acordado y deja atrás la ciudad para descubrir los paisajes abiertos de Agafay.'
      }
    },
    {
      time: '10:00',
      title: {
        en: 'Discover the Agafay Desert',
        fr: 'Découverte du désert d’Agafay',
        es: 'Descubre el desierto de Agafay'
      },
      desc: {
        en: 'Explore the rocky hills, dry valleys and wide desert horizons. Stop at scenic viewpoints for photographs and enjoy the peaceful atmosphere.',
        fr: 'Explorez les collines rocheuses, les vallées arides et les grands horizons du désert. Faites des pauses aux plus beaux points de vue.',
        es: 'Explora las colinas rocosas, los valles secos y los amplios horizontes del desierto. Haz paradas en miradores para tomar fotografías.'
      }
    },
    {
      time: '11:00',
      title: {
        en: 'Berber Hospitality and Mint Tea',
        fr: 'Hospitalité berbère et thé à la menthe',
        es: 'Hospitalidad bereber y té de menta'
      },
      desc: {
        en: 'Visit a desert camp and enjoy traditional Moroccan mint tea while learning about local hospitality and life in the surrounding region.',
        fr: 'Visitez un campement dans le désert et savourez un thé à la menthe tout en découvrant l’hospitalité marocaine et la vie locale.',
        es: 'Visita un campamento en el desierto y disfruta de un té de menta mientras descubres la hospitalidad marroquí y la vida local.'
      }
    },
    {
      time: '12:00',
      title: {
        en: 'Optional Desert Activities',
        fr: 'Activités optionnelles dans le désert',
        es: 'Actividades opcionales en el desierto'
      },
      desc: {
        en: 'Add an optional camel ride or quad biking adventure to make your Agafay experience even more memorable.',
        fr: 'Ajoutez une balade à dos de chameau ou une excursion en quad pour rendre votre expérience encore plus mémorable.',
        es: 'Añade un paseo en camello o una aventura en quad para hacer tu experiencia aún más especial.'
      }
    },
    {
      time: '13:00',
      title: {
        en: 'Return to Marrakech',
        fr: 'Retour à Marrakech',
        es: 'Regreso a Marrakech'
      },
      desc: {
        en: 'After a memorable desert escape, begin your return journey to Marrakech.',
        fr: 'Après cette belle escapade dans le désert, prenez le chemin du retour hacia Marrakech.',
        es: 'Después de esta experiencia en el desierto, comienza el viaje de regreso a Marrakech.'
      }
    }
  ],

  included: {
    en: [
      'Guided Agafay Desert experience',
      'Visit to a desert camp',
      'Moroccan mint tea',
      'Scenic photo stops'
    ],
    fr: [
      'Expérience guidée dans le désert d’Agafay',
      'Visite d’un campement dans le désert',
      'Thé marocain à la menthe',
      'Arrêts photos panoramiques'
    ],
    es: [
      'Experiencia guiada por el desierto de Agafay',
      'Visita a un campamento del desierto',
      'Té marroquí de menta',
      'Paradas panorámicas para fotografías'
    ]
  },

  notIncluded: {
    en: [
      'Transportation, unless selected',
      'Camel ride',
      'Quad biking',
      'Lunch or dinner',
      'Personal expenses'
    ],
    fr: [
      'Transport, sauf si sélectionné',
      'Balade à dos de chameau',
      'Quad',
      'Déjeuner ou dîner',
      'Dépenses personnelles'
    ],
    es: [
      'Transporte, salvo que se seleccione',
      'Paseo en camello',
      'Quad',
      'Almuerzo o cena',
      'Gastos personales'
    ]
  },

  rating: 4.6,
  reviewsCount: 34,
  featured: false,
},

//ait ben hadou
{
  id: 'sahara-tour',
  slug: 'ait-ben-haddou-day-trip-from-marrakech',

  title: {
    en: 'Aït Ben Haddou Kasbah & Atlas Mountains Full-Day Tour',
    fr: 'Excursion à Aït Ben Haddou et dans le Haut Atlas – Journée complète',
    es: 'Excursión a Ait Ben Haddou y el Alto Atlas – Día Completo'
  },

  shortDesc: {
    en: 'Cross the spectacular High Atlas Mountains, discover traditional Berber villages and explore the ancient UNESCO-listed Kasbah of Aït Ben Haddou.',
    fr: 'Traversez les magnifiques montagnes du Haut Atlas, découvrez des villages berbères traditionnels et explorez l’ancienne kasbah d’Aït Ben Haddou, classée à l’UNESCO.',
    es: 'Cruza las espectaculares montañas del Alto Atlas, descubre pueblos bereberes tradicionales y explora la antigua kasbah de Ait Ben Haddou, declarada Patrimonio de la Humanidad por la UNESCO.'
  },

  longDesc: {
    en: 'Travel from Marrakech through the spectacular landscapes of the High Atlas Mountains on a full-day journey to the historic Kasbah of Aït Ben Haddou. Cross the famous Tizi n’Tichka mountain pass, admire panoramic views of valleys and traditional Berber villages, and discover the changing landscapes along the route. Arrive at Aït Ben Haddou, a remarkable fortified earthen village and UNESCO World Heritage Site. Walk through its narrow alleys, climb towards the old granary and enjoy breathtaking views over the surrounding valley. Discover the architecture, history and stories of this historic caravan settlement, which has also appeared in famous film and television productions. Enjoy time for lunch and photography before returning to Marrakech through the Atlas Mountains.',

    fr: 'Partez de Marrakech à travers les paysages spectaculaires du Haut Atlas pour une excursion d’une journée à la célèbre kasbah d’Aït Ben Haddou. Traversez le col de Tizi n’Tichka, admirez les panoramas sur les vallées et les villages berbères traditionnels. Découvrez Aït Ben Haddou, un remarquable village fortifié en terre, classé au patrimoine mondial de l’UNESCO. Promenez-vous dans ses ruelles, montez vers l’ancien grenier et profitez d’une vue magnifique sur la vallée. Découvrez son architecture, son histoire et son ancien rôle sur les routes commerciales caravanières. Profitez d’un temps libre pour déjeuner et prendre des photos avant de retourner à Marrakech à travers les montagnes de l’Atlas.',

    es: 'Viaja desde Marrakech a través de los espectaculares paisajes del Alto Atlas en una excursión de día completo hasta la histórica kasbah de Ait Ben Haddou. Cruza el famoso puerto de montaña de Tizi n’Tichka, contempla las vistas panorámicas de los valles y descubre los pueblos bereberes tradicionales. Llega a Ait Ben Haddou, un impresionante pueblo fortificado de adobe declarado Patrimonio de la Humanidad por la UNESCO. Pasea por sus estrechas calles, sube hasta el antiguo granero y disfruta de las vistas del valle. Descubre su arquitectura, su historia y su pasado como importante punto de las antiguas rutas comerciales. Disfruta de tiempo libre para almorzar y hacer fotografías antes de regresar a Marrakech atravesando las montañas del Atlas.'
  },

  category: 'full-day',
  duration: '12 hours',
  price: 170,
  difficulty: 'Easy',
  groupSize: '2-15 guests',
  para: {
  en: 'Full-day trip to Ait Ben Haddou',
  fr: 'Excursion d’une journée à Aït Ben Haddou',
  es: 'Excursión de un día a Ait Ben Haddou',
},

booking: {
  en: 'Book Your Ait Ben Haddou Day Trip',
  fr: 'Réserver votre excursion à Aït Ben Haddou',
  es: 'Reservar tu excursión a Ait Ben Haddou',
},

  image: '/images/Aït Ben Haddou Kasbah/ait-ben-haddou-kasbah-morocco.jpg',

  gallery: [
    '/images/Aït Ben Haddou Kasbah/ait-ben-haddou-kasbah-morocco.jpg',
   '/images/Aït Ben Haddou Kasbah/marrakech-koutoubia-mosque-mercedes-tourist-pickup.jpg',
   '/images/Aït Ben Haddou Kasbah/ait-ben-haddou-historic-fortified-village.jpg',
   '/images/Aït Ben Haddou Kasbah/ait-ben-haddou-mud-brick-village.jpg',
   '/images/Aït Ben Haddou Kasbah/Ait_Zineb_ait-ben-haddou-traditional-moroccan-architecture.jpg',
   '/images/Aït Ben Haddou Kasbah/ait-ben-haddou-kasbah-morocco.jpg',
   '/images/Aït Ben Haddou Kasbah/ait-ben-haddou-ancient-ksar.webp',
  ],

  highlights: {
    en: [
      'Discover the UNESCO World Heritage Site of Aït Ben Haddou',
      'Cross the spectacular Tizi n’Tichka mountain pass',
      'Enjoy panoramic views of the High Atlas Mountains',
      'Explore traditional Berber villages and earthen architecture',
      'Walk through the ancient fortified Kasbah',
      'Discover the history of ancient caravan trading routes',
      'Visit famous filming locations',
      'Capture beautiful photographs of the Atlas landscapes',
      'Enjoy free time for a traditional Moroccan lunch'
    ],

    fr: [
      'Découvrez le site d’Aït Ben Haddou classé au patrimoine mondial de l’UNESCO',
      'Traversez le spectaculaire col de Tizi n’Tichka',
      'Admirez les panoramas sur le Haut Atlas',
      'Découvrez les villages berbères et l’architecture en terre',
      'Explorez l’ancienne kasbah fortifiée',
      'Découvrez l’histoire des anciennes routes caravanières',
      'Découvrez des lieux de tournage célèbres',
      'Prenez de magnifiques photos des paysages de l’Atlas',
      'Profitez d’un temps libre pour déjeuner'
    ],

    es: [
      'Descubre Ait Ben Haddou, Patrimonio Mundial de la UNESCO',
      'Cruza el espectacular puerto de montaña de Tizi n’Tichka',
      'Disfruta de vistas panorámicas del Alto Atlas',
      'Descubre pueblos bereberes y arquitectura de adobe',
      'Explora la antigua kasbah fortificada',
      'Conoce la historia de las antiguas rutas comerciales',
      'Descubre famosos escenarios de cine',
      'Haz fotografías increíbles de los paisajes del Atlas',
      'Disfruta de tiempo libre para un almuerzo tradicional'
    ]
  },

  itinerary: [
    {
      time: '07:00',
      title: {
        en: 'Departure from Marrakech',
        fr: 'Départ de Marrakech',
        es: 'Salida desde Marrakech'
      },
      desc: {
        en: 'Meet your driver or guide and begin your journey towards the High Atlas Mountains.',
        fr: 'Retrouvez votre chauffeur ou guide et commencez votre voyage vers le Haut Atlas.',
        es: 'Reúnete con tu conductor o guía y comienza el viaje hacia las montañas del Alto Atlas.'
      }
    },
    {
      time: '09:00',
      title: {
        en: 'Cross the Tizi n’Tichka Pass',
        fr: 'Traversée du col de Tizi n’Tichka',
        es: 'Cruce del puerto de Tizi n’Tichka'
      },
      desc: {
        en: 'Enjoy spectacular mountain scenery, panoramic viewpoints and photo stops along one of Morocco’s most famous mountain roads.',
        fr: 'Admirez les paysages montagneux, les panoramas et les arrêts photos le long de l’une des routes de montagne les plus célèbres du Maroc.',
        es: 'Disfruta de los paisajes de montaña, miradores panorámicos y paradas fotográficas en una de las carreteras de montaña más famosas de Marruecos.'
      }
    },
    {
      time: '10:30',
      title: {
        en: 'Discover Berber Villages',
        fr: 'Découverte des villages berbères',
        es: 'Descubre los pueblos bereberes'
      },
      desc: {
        en: 'Pass through traditional mountain villages and discover local architecture, terraced landscapes and everyday life in the Atlas region.',
        fr: 'Traversez des villages de montagne traditionnels et découvrez l’architecture locale, les paysages en terrasses et la vie quotidienne dans l’Atlas.',
        es: 'Atraviesa pueblos tradicionales de montaña y descubre la arquitectura local, los paisajes en terrazas y la vida cotidiana del Atlas.'
      }
    },
    {
      time: '12:00',
      title: {
        en: 'Explore Aït Ben Haddou Kasbah',
        fr: 'Visite de la kasbah d’Aït Ben Haddou',
        es: 'Explora la kasbah de Ait Ben Haddou'
      },
      desc: {
        en: 'Walk through the ancient fortified village, explore its narrow alleys and climb towards the upper viewpoint overlooking the valley.',
        fr: 'Promenez-vous dans l’ancien village fortifié, explorez ses ruelles et montez jusqu’au point de vue dominant la vallée.',
        es: 'Pasea por el antiguo pueblo fortificado, recorre sus callejuelas y sube hasta el mirador con vistas al valle.'
      }
    },
    {
      time: '13:30',
      title: {
        en: 'Traditional Moroccan Lunch',
        fr: 'Déjeuner marocain traditionnel',
        es: 'Almuerzo tradicional marroquí'
      },
      desc: {
        en: 'Enjoy free time to have lunch at a local restaurant with views of the historic Kasbah.',
        fr: 'Profitez d’un temps libre pour déjeuner dans un restaurant local avec vue sur la kasbah historique.',
        es: 'Disfruta de tiempo libre para almorzar en un restaurante local con vistas a la kasbah histórica.'
      }
    },
    {
      time: '15:00',
      title: {
        en: 'Return Journey through the Atlas',
        fr: 'Retour à travers l’Atlas',
        es: 'Regreso a través del Atlas'
      },
      desc: {
        en: 'Begin the scenic drive back to Marrakech, enjoying the changing mountain landscapes along the way.',
        fr: 'Commencez le trajet panoramique vers Marrakech en profitant des paysages changeants de la montagne.',
        es: 'Comienza el viaje panorámico de regreso a Marrakech disfrutando de los paisajes cambiantes de las montañas.'
      }
    },
    {
      time: '19:00',
      title: {
        en: 'Arrival in Marrakech',
        fr: 'Arrivée à Marrakech',
        es: 'Llegada a Marrakech'
      },
      desc: {
        en: 'Arrive back in Marrakech after a full day exploring the Atlas Mountains and Aït Ben Haddou.',
        fr: 'Retour à Marrakech après une journée complète à explorer l’Atlas et Aït Ben Haddou.',
        es: 'Regreso a Marrakech después de un día completo explorando el Atlas y Ait Ben Haddou.'
      }
    }
  ],

  included: {
    en: [
      'Professional driver',
      'Air-conditioned vehicle, if transport is selected',
      'Visit to Aït Ben Haddou',
      'Scenic photo stops',
      'Free time to explore the Kasbah'
    ],
    fr: [
      'Chauffeur professionnel',
      'Véhicule climatisé, si le transport est sélectionné',
      'Visite d’Aït Ben Haddou',
      'Arrêts photos panoramiques',
      'Temps libre pour explorer la kasbah'
    ],
    es: [
      'Conductor profesional',
      'Vehículo con aire acondicionado, si se selecciona el transporte',
      'Visita a Ait Ben Haddou',
      'Paradas panorámicas para fotografías',
      'Tiempo libre para explorar la kasbah'
    ]
  },

  notIncluded: {
    en: [
      'Lunch and drinks',
      'Local Kasbah guide, unless arranged',
      'Entrance fees, if applicable',
      'Personal expenses',
      'Optional activities'
    ],
    fr: [
      'Déjeuner et boissons',
      'Guide local de la kasbah, sauf arrangement préalable',
      'Frais d’entrée, le cas échéant',
      'Dépenses personnelles',
      'Activités optionnelles'
    ],
    es: [
      'Almuerzo y bebidas',
      'Guía local de la kasbah, salvo acuerdo previo',
      'Entradas, si corresponde',
      'Gastos personales',
      'Actividades opcionales'
    ]
  },

  rating: 4.83,
  reviewsCount: 94,
  featured: true,
},


//ouzoud
{
  id: 'ouzoud-waterfalls',
  slug: 'ouzoud-waterfalls-full-day-trip-from-marrakech',

  title: {
    en: 'Ouzoud Waterfalls Full-Day Adventure from Marrakech',
    fr: 'Excursion d’une journée aux cascades d’Ouzoud depuis Marrakech',
    es: 'Excursión de día completo a las Cascadas de Ouzoud desde Marrakech',
  },

  shortDesc: {
    en: 'Discover Morocco’s spectacular Ouzoud Waterfalls, walk through beautiful mountain scenery, meet local macaques and enjoy an unforgettable day in nature.',
    fr: 'Découvrez les magnifiques cascades d’Ouzoud, parcourez les sentiers de montagne, observez les singes magots et profitez d’une journée inoubliable en pleine nature.',
    es: 'Descubre las espectaculares cascadas de Ouzoud, recorre senderos de montaña, observa los famosos monos de Berbería y disfruta de un día inolvidable en plena naturaleza.',
  },

  longDesc: {
    en: 'Escape the busy streets of Marrakech and discover the breathtaking Ouzoud Waterfalls, one of Morocco’s most impressive natural attractions. Located in the Middle Atlas Mountains, these spectacular waterfalls offer beautiful panoramic views, lush landscapes and peaceful walking trails. Explore the area with a local guide, discover traditional Berber villages, walk down towards the base of the cascades and enjoy different viewpoints along the way. Look out for the wild Barbary macaques living in the surrounding olive groves. You can also enjoy an optional traditional boat ride close to the waterfalls. Take a break for a Moroccan lunch overlooking the natural scenery before returning to Marrakech. Whether you are looking for nature, photography, adventure or an authentic Moroccan day trip, Ouzoud offers an unforgettable experience.',

    fr: 'Échappez à l’agitation de Marrakech et découvrez les magnifiques cascades d’Ouzoud, l’un des sites naturels les plus impressionnants du Maroc. Situées dans les montagnes du Moyen Atlas, elles offrent des panoramas exceptionnels, une végétation luxuriante et de beaux sentiers de promenade. Explorez la région avec un guide local, découvrez les villages berbères traditionnels et descendez jusqu’au pied des cascades pour admirer leur beauté depuis différents points de vue. Observez les singes magots dans les oliveraies environnantes et profitez, si vous le souhaitez, d’une balade en bateau près des cascades. Faites une pause pour savourer un déjeuner marocain avec vue sur le paysage avant de retourner à Marrakech.',

    es: 'Escapa del bullicio de Marrakech y descubre las impresionantes cascadas de Ouzoud, uno de los lugares naturales más espectaculares de Marruecos. Situadas en las montañas del Medio Atlas, ofrecen vistas panorámicas, paisajes verdes y senderos naturales. Explora la zona acompañado por un guía local, descubre pueblos bereberes tradicionales y baja hasta la base de las cascadas para contemplarlas desde diferentes perspectivas. Observa los monos de Berbería que habitan en los olivares de los alrededores y disfruta, si lo deseas, de un paseo opcional en barco cerca de las cascadas. Haz una pausa para disfrutar de un almuerzo marroquí con vistas al paisaje antes de regresar a Marrakech.',
  },

  category: 'full-day',
  duration: '10 hours',

  price: 210, // Set your actual Standard selling price
  // originalPrice: 0, // Only use for a genuine discount

  difficulty: 'Moderate',
  groupSize: '2-14 guests',
  para: {
  en: 'Full-day trip to Ouzoud Waterfalls',
  fr: 'Excursion d’une journée aux cascades d’Ouzoud',
  es: 'Excursión de un día a las cascadas de Ouzoud',
},

booking: {
  en: 'Book Your Ouzoud Waterfalls Day Trip',
  fr: 'Réserver votre excursion aux cascades d’Ouzoud',
  es: 'Reservar tu excursión a las cascadas de Ouzoud',
},

  image: '/images/ouzoud-waterfalls-green-nature-landscape/ouzoud-waterfalls-morocco-panoramic-view.jpg',

  gallery: [
'/images/ouzoud-waterfalls-green-nature-landscape/ouzoud-waterfalls-morocco-panoramic-view.jpg',
'/images/ouzoud-waterfalls-green-nature-landscape/ouzoud-waterfalls-morocco-panoramic-view.jpg',
'/images/ouzoud-waterfalls-green-nature-landscape/ouzoud-waterfalls-atlas-mountains-morocco.webp',
'/images/ouzoud-waterfalls-green-nature-landscape/ouzoud-waterfalls-natural-cascades.jpg',
'/images/ouzoud-waterfalls-green-nature-landscape/ouzoud-waterfalls-morocco-tourist-visit.jpg',
'/images/ouzoud-waterfalls-green-nature-landscape/ouzoud-waterfalls-boat-trip-under-waterfall.jpg',
'/images/ouzoud-waterfalls-green-nature-landscape/ouzoud-waterfalls-green-nature-landscape.jpg',
  ],

  highlights: {
    en: [
      'Visit the spectacular Ouzoud Waterfalls',
      'Discover one of Morocco’s most beautiful natural landscapes',
      'Walk along scenic mountain trails and viewpoints',
      'See wild Barbary macaques in their natural environment',
      'Explore traditional Berber villages',
      'Optional traditional boat ride',
      'Enjoy Moroccan food overlooking the waterfalls',
      'Perfect for nature lovers and photography enthusiasts',
    ],
    fr: [
      'Découvrez les spectaculaires cascades d’Ouzoud',
      'Explorez l’un des plus beaux paysages naturels du Maroc',
      'Promenade sur des sentiers panoramiques',
      'Observez les singes magots dans leur environnement naturel',
      'Découvrez les villages berbères traditionnels',
      'Balade en bateau traditionnelle en option',
      'Savourez un repas marocain avec vue sur les cascades',
      'Une expérience idéale pour les amoureux de la nature et de la photographie',
    ],
    es: [
      'Descubre las espectaculares cascadas de Ouzoud',
      'Explora uno de los paisajes naturales más bonitos de Marruecos',
      'Camina por senderos y miradores panorámicos',
      'Observa monos de Berbería en su entorno natural',
      'Descubre pueblos bereberes tradicionales',
      'Paseo tradicional en barco opcional',
      'Disfruta de comida marroquí con vistas a las cascadas',
      'Ideal para amantes de la naturaleza y la fotografía',
    ],
  },

  itinerary: [
    {
      time: '08:00',
      title: {
        en: 'Departure from Marrakech',
        fr: 'Départ de Marrakech',
        es: 'Salida desde Marrakech',
      },
      desc: {
        en: 'Meet your driver and travel towards the Middle Atlas Mountains through beautiful Moroccan countryside.',
        fr: 'Retrouvez votre chauffeur et partez vers les montagnes du Moyen Atlas à travers de magnifiques paysages marocains.',
        es: 'Encuentra a tu conductor y viaja hacia las montañas del Medio Atlas atravesando hermosos paisajes marroquíes.',
      },
    },
    {
      time: '10:30',
      title: {
        en: 'Arrival at Ouzoud Waterfalls',
        fr: 'Arrivée aux cascades d’Ouzoud',
        es: 'Llegada a las cascadas de Ouzoud',
      },
      desc: {
        en: 'Discover the spectacular waterfalls and enjoy your first panoramic views of the cascades.',
        fr: 'Découvrez les impressionnantes cascades et profitez des premiers panoramas.',
        es: 'Descubre las impresionantes cascadas y disfruta de las primeras vistas panorámicas.',
      },
    },
    {
      time: '11:00',
      title: {
        en: 'Guided Nature Walk',
        fr: 'Promenade guidée dans la nature',
        es: 'Paseo guiado por la naturaleza',
      },
      desc: {
        en: 'Follow scenic walking paths, discover viewpoints and explore the natural surroundings with your local guide.',
        fr: 'Suivez les sentiers panoramiques, découvrez les points de vue et explorez les environs avec votre guide local.',
        es: 'Recorre senderos panorámicos, descubre miradores y explora los alrededores con tu guía local.',
      },
    },
    {
      time: '12:30',
      title: {
        en: 'Explore the Lower Waterfalls',
        fr: 'Découverte du pied des cascades',
        es: 'Descubre la parte baja de las cascadas',
      },
      desc: {
        en: 'Walk down towards the base of the waterfalls and enjoy the impressive scenery up close.',
        fr: 'Descendez vers le pied des cascades pour admirer leur beauté de près.',
        es: 'Desciende hasta la base de las cascadas y contempla de cerca su impresionante belleza.',
      },
    },
    {
      time: '13:00',
      title: {
        en: 'Optional Boat Ride',
        fr: 'Balade en bateau en option',
        es: 'Paseo en barco opcional',
      },
      desc: {
        en: 'Enjoy an optional traditional boat ride near the waterfalls, depending on local conditions and availability.',
        fr: 'Profitez d’une balade traditionnelle en bateau près des cascades, selon les conditions locales et la disponibilité.',
        es: 'Disfruta de un paseo tradicional en barco cerca de las cascadas, según las condiciones y disponibilidad.',
      },
    },
    {
      time: '13:30',
      title: {
        en: 'Traditional Moroccan Lunch',
        fr: 'Déjeuner marocain traditionnel',
        es: 'Almuerzo tradicional marroquí',
      },
      desc: {
        en: 'Relax and enjoy Moroccan cuisine at a local restaurant, with beautiful views of the surrounding landscape.',
        fr: 'Détendez-vous et dégustez la cuisine marocaine dans un restaurant local avec une belle vue sur le paisaje.',
        es: 'Relájate y disfruta de la gastronomía marroquí en un restaurante local con bonitas vistas al paisaje.',
      },
    },
    {
      time: '15:00',
      title: {
        en: 'Free Time & Photography',
        fr: 'Temps libre et photographie',
        es: 'Tiempo libre y fotografía',
      },
      desc: {
        en: 'Enjoy some free time to take photographs, explore the area and discover the local atmosphere.',
        fr: 'Profitez de votre temps libre pour prendre des photos et découvrir l’ambiance locale.',
        es: 'Disfruta de tiempo libre para hacer fotografías y descubrir el ambiente local.',
      },
    },
    {
      time: '16:00',
      title: {
        en: 'Return to Marrakech',
        fr: 'Retour à Marrakech',
        es: 'Regreso a Marrakech',
      },
      desc: {
        en: 'Relax during the scenic journey back to Marrakech after a memorable day in nature.',
        fr: 'Profitez du trajet panoramique de retour à Marrakech après une belle journée dans la nature.',
        es: 'Disfruta del viaje panorámico de regreso a Marrakech después de un día inolvidable en la naturaleza.',
      },
    },
  ],

  included: {
    en: [
      'Round-trip transport from Marrakech, according to selected package',
      'Professional driver',
      'Local guide, if selected or confirmed',
      'Time to explore Ouzoud Waterfalls',
    ],
    fr: [
      'Transport aller-retour depuis Marrakech, selon la formule choisie',
      'Chauffeur professionnel',
      'Guide local, selon la formule choisie ou confirmation',
      'Temps libre pour découvrir les cascades d’Ouzoud',
    ],
    es: [
      'Transporte de ida y vuelta desde Marrakech, según el paquete elegido',
      'Conductor profesional',
      'Guía local, según el paquete elegido o confirmación',
      'Tiempo para descubrir las cascadas de Ouzoud',
    ],
  },

  notIncluded: {
    en: [
      'Lunch and drinks unless specified in the selected package',
      'Optional boat ride',
      'Personal expenses',
      'Tips and gratuities',
    ],
    fr: [
      'Déjeuner et boissons sauf indication contraire dans la formule choisie',
      'Balade en bateau en option',
      'Dépenses personnelles',
      'Pourboires',
    ],
    es: [
      'Almuerzo y bebidas, salvo que estén incluidos en el paquete seleccionado',
      'Paseo en barco opcional',
      'Gastos personales',
      'Propinas',
    ],
  },

 

  rating:  4.67, // Add genuine rating when available
  reviewsCount:82, // Add genuine review count when available
  featured: true,
},




//Ouarzazat

{
  // BASIC INFORMATION
  id: 'ouarzazate',
  slug: 'ouarzazate-ait-ben-haddou-day-trip',

  title: {
    en: 'Ouarzazate & Ait Ben Haddou Day Trip from Marrakech',
    fr: 'Excursion à Ouarzazate et Aït Ben Haddou depuis Marrakech',
    es: 'Excursión a Ouarzazate y Ait Ben Haddou desde Marrakech',
  },

  shortDesc: {
    en: 'Discover the Hollywood of Morocco on a full-day adventure from Marrakech. Cross the spectacular High Atlas Mountains, explore the UNESCO-listed Ait Ben Haddou Kasbah and discover Ouarzazate, its ancient kasbahs and famous film studios.',
    fr: 'Découvrez le Hollywood du Maroc lors d’une excursion d’une journée depuis Marrakech. Traversez les magnifiques montagnes du Haut Atlas, explorez la kasbah d’Aït Ben Haddou classée à l’UNESCO et découvrez Ouarzazate, ses kasbahs historiques et ses célèbres studios de cinéma.',
    es: 'Descubre el Hollywood de Marruecos en una excursión de un día desde Marrakech. Cruza las espectaculares montañas del Alto Atlas, explora la kasbah de Ait Ben Haddou, declarada Patrimonio de la Humanidad por la UNESCO, y descubre Ouarzazate y sus famosos estudios de cine.',
  },

  longDesc: {
    en: 'Embark on an unforgettable full-day journey from Marrakech to Ouarzazate, exploring some of the most spectacular landscapes and historical sites in southern Morocco. Travel through the breathtaking High Atlas Mountains and cross the famous Tizi n’Tichka Pass, enjoying panoramic views of traditional Berber villages, mountain valleys and winding roads. Discover Ait Ben Haddou, an extraordinary fortified village and UNESCO World Heritage Site, famous for its impressive earthen architecture and international film productions. Continue to Ouarzazate, known as the Hollywood of Africa, where you can discover the historic Taourirt Kasbah and the famous Atlas Film Studios. Learn about Morocco’s history, architecture, local traditions and film industry while enjoying an incredible journey through the Atlas Mountains and the gateway to the desert. Return to Marrakech in the evening with unforgettable memories.',

    fr: 'Partez pour une excursion inoubliable d’une journée de Marrakech à Ouarzazate, à la découverte des paysages spectaculaires et des sites historiques du sud du Maroc. Traversez les magnifiques montagnes du Haut Atlas et le célèbre col de Tizi n’Tichka, avec des vues panoramiques sur les villages berbères, les vallées et les routes de montagne. Découvrez Aït Ben Haddou, un magnifique village fortifié classé au patrimoine mondial de l’UNESCO, célèbre pour son architecture en terre et ses nombreux tournages de films internationaux. Continuez vers Ouarzazate, surnommée le Hollywood de l’Afrique, pour découvrir la kasbah historique de Taourirt et les célèbres studios Atlas. Explorez l’histoire, l’architecture et les traditions locales avant de retourner à Marrakech en soirée.',

    es: 'Embárcate en un inolvidable viaje de un día desde Marrakech hasta Ouarzazate, descubriendo algunos de los paisajes y lugares históricos más espectaculares del sur de Marruecos. Atraviesa las impresionantes montañas del Alto Atlas y cruza el famoso puerto de Tizi n’Tichka, disfrutando de vistas panorámicas de pueblos bereberes, valles y carreteras de montaña. Descubre Ait Ben Haddou, un extraordinario pueblo fortificado declarado Patrimonio de la Humanidad por la UNESCO, famoso por su arquitectura de tierra y sus producciones cinematográficas internacionales. Continúa hacia Ouarzazate, conocida como el Hollywood de África, donde podrás descubrir la histórica kasbah de Taourirt y los famosos estudios cinematográficos Atlas. Conoce la historia, la arquitectura y las tradiciones locales antes de regresar a Marrakech por la tarde.',
  },

  // EXPERIENCE DETAILS
  category: 'Sahara-Desert',
  duration: '11-12 hours',
  price: 170,
  difficulty: 'Moderate',
  groupSize: '2-15 guests',
  para: {
  en: 'Full-day trip to Ouarzazate',
  fr: 'Excursion d’une journée à Ouarzazate',
  es: 'Excursión de un día a Ouarzazate',
},

booking: {
  en: 'Book Your Ouarzazate Day Trip',
  fr: 'Réserver votre excursion à Ouarzazate',
  es: 'Reservar tu excursión a Ouarzazate',
},

  // IMAGES
  image: '/images/Ouarzazate Day Tour from Marrakech/high-atlas-mountain-road-trip-to-ouarzazate.avif',

  gallery: [
    '/images/Ouarzazate Day Tour from Marrakech/ouarzazate-day-trip-from-marrakech.avif',
    '/images/Ouarzazate Day Tour from Marrakech/tizi-n-tichka-high-atlas-mountains-morocco.jpg',
    '/images/Ouarzazate Day Tour from Marrakech/ait-ben-haddou-unesco-world-heritage-site.jpg',
    '/images/Ouarzazate Day Tour from Marrakech/ait-ben-haddou-ancient-berber-kasbah.jpg',
    '/images/Ouarzazate Day Tour from Marrakech/ouarzazate-hollywood-of-africa-morocco.jpg',
    '/images/Ouarzazate Day Tour from Marrakech/atlas-film-studios-ouarzazate-morocco.jpg',
    '/images/Ouarzazate Day Tour from Marrakech/taourirt-kasbah-historic-ouarzazate.jpg',
  ],

  // HIGHLIGHTS
  highlights: {
    en: [
      'Explore the spectacular High Atlas Mountains',
      'Cross the famous Tizi n’Tichka mountain pass at 2,260 metres',
      'Visit Ait Ben Haddou, a UNESCO World Heritage Site',
      'Discover Ouarzazate, the Hollywood of Africa',
      'Explore the famous Atlas Film Studios',
      'Discover the historic Taourirt Kasbah',
      'Enjoy breathtaking mountain views and traditional Berber villages',
    ],

    fr: [
      'Explorez les magnifiques montagnes du Haut Atlas',
      'Traversez le célèbre col de Tizi n’Tichka à 2 260 mètres',
      'Visitez Aït Ben Haddou, classé au patrimoine mondial de l’UNESCO',
      'Découvrez Ouarzazate, le Hollywood de l’Afrique',
      'Explorez les célèbres studios de cinéma Atlas',
      'Découvrez la kasbah historique de Taourirt',
      'Profitez de panoramas exceptionnels et des villages berbères',
    ],

    es: [
      'Explora las espectaculares montañas del Alto Atlas',
      'Cruza el famoso puerto de Tizi n’Tichka a 2.260 metros',
      'Visita Ait Ben Haddou, Patrimonio Mundial de la UNESCO',
      'Descubre Ouarzazate, el Hollywood de África',
      'Explora los famosos estudios cinematográficos Atlas',
      'Descubre la histórica kasbah de Taourirt',
      'Disfruta de impresionantes paisajes y pueblos bereberes',
    ],
  },

  // ITINERARY
  itinerary: [
    {
      time: '07:00',

      title: {
        en: 'Departure from Marrakech',
        fr: 'Départ de Marrakech',
        es: 'Salida desde Marrakech',
      },

      desc: {
        en: 'Begin your adventure with a morning pickup from your hotel or riad in Marrakech. Travel towards the High Atlas Mountains, passing traditional villages, green valleys and beautiful mountain landscapes. Enjoy photo stops along the scenic road.',
        fr: 'Commencez votre aventure avec une prise en charge le matin à votre hôtel ou riad à Marrakech. Partez vers les montagnes du Haut Atlas en traversant des villages traditionnels, des vallées verdoyantes et de magnifiques paysages. Profitez de pauses photo en chemin.',
        es: 'Comienza tu aventura con la recogida por la mañana en tu hotel o riad de Marrakech. Viaja hacia las montañas del Alto Atlas, atravesando pueblos tradicionales, valles verdes y hermosos paisajes. Disfruta de paradas para tomar fotografías.',
      },
    },

    {
      time: '09:30',

      title: {
        en: 'Tizi n’Tichka Pass & High Atlas Views',
        fr: 'Col de Tizi n’Tichka et panoramas du Haut Atlas',
        es: 'Puerto de Tizi n’Tichka y vistas del Alto Atlas',
      },

      desc: {
        en: 'Cross the spectacular Tizi n’Tichka Pass, reaching approximately 2,260 metres above sea level. Stop at scenic viewpoints to admire the dramatic mountain scenery, photograph traditional Berber villages and enjoy the fresh mountain air.',
        fr: 'Traversez le spectaculaire col de Tizi n’Tichka, situé à environ 2 260 mètres d’altitude. Arrêtez-vous aux points de vue panoramiques pour admirer les montagnes, photographier les villages berbères et profiter de l’air frais.',
        es: 'Cruza el espectacular puerto de Tizi n’Tichka, situado a unos 2.260 metros de altitud. Haz paradas en miradores para admirar las montañas, fotografiar los pueblos bereberes y disfrutar del aire fresco.',
      },
    },

    {
      time: '11:30',

      title: {
        en: 'Explore Ait Ben Haddou Kasbah',
        fr: 'Visite de la kasbah d’Aït Ben Haddou',
        es: 'Visita a la kasbah de Ait Ben Haddou',
      },

      desc: {
        en: 'Discover the extraordinary fortified village of Ait Ben Haddou, a UNESCO World Heritage Site. Walk through its narrow streets, admire its traditional earthen architecture and climb towards the hilltop for spectacular views over the surrounding valley. Learn about the history of this ancient trading settlement and its famous film productions.',
        fr: 'Découvrez le magnifique village fortifié d’Aït Ben Haddou, classé au patrimoine mondial de l’UNESCO. Parcourez ses ruelles, admirez son architecture traditionnelle en terre et montez jusqu’au sommet pour profiter d’une vue exceptionnelle sur la vallée. Découvrez l’histoire de cet ancien centre commercial et ses célèbres tournages de films.',
        es: 'Descubre el extraordinario pueblo fortificado de Ait Ben Haddou, declarado Patrimonio de la Humanidad por la UNESCO. Pasea por sus calles estrechas, admira su arquitectura tradicional de tierra y sube hasta la parte más alta para disfrutar de impresionantes vistas del valle. Conoce la historia de este antiguo centro comercial y sus famosas producciones cinematográficas.',
      },
    },

    {
      time: '13:30',

      title: {
        en: 'Traditional Moroccan Lunch',
        fr: 'Déjeuner marocain traditionnel',
        es: 'Almuerzo tradicional marroquí',
      },

      desc: {
        en: 'Take a relaxing break at a local restaurant with beautiful views of the surrounding kasbah and valley. Enjoy traditional Moroccan cuisine and experience the warm hospitality of the region.',
        fr: 'Profitez d’une pause dans un restaurant local offrant une belle vue sur la kasbah et la vallée. Dégustez une cuisine marocaine traditionnelle et découvrez l’hospitalité chaleureuse de la région.',
        es: 'Disfruta de una pausa en un restaurante local con hermosas vistas de la kasbah y el valle. Saborea la gastronomía tradicional marroquí y descubre la hospitalidad de la región.',
      },
    },

    {
      time: '15:00',

      title: {
        en: 'Discover Ouarzazate & Atlas Film Studios',
        fr: 'Découverte de Ouarzazate et des studios Atlas',
        es: 'Descubre Ouarzazate y los estudios Atlas',
      },

      desc: {
        en: 'Continue to Ouarzazate, famous for its international film industry and desert landscapes. Discover the city and visit the Atlas Film Studios, where numerous international films and productions have been filmed. Studio admission and guided visits are subject to opening hours and availability.',
        fr: 'Continuez vers Ouarzazate, célèbre pour son industrie cinématographique internationale et ses paysages désertiques. Découvrez la ville et visitez les studios Atlas, où de nombreux films et productions internationales ont été tournés. La visite des studios dépend des horaires et des disponibilités.',
        es: 'Continúa hacia Ouarzazate, famosa por su industria cinematográfica internacional y sus paisajes desérticos. Descubre la ciudad y visita los estudios Atlas, donde se han rodado numerosas películas y producciones internacionales. La entrada y las visitas dependen de los horarios y la disponibilidad.',
      },
    },

    {
      time: '16:00',

      title: {
        en: 'Taourirt Kasbah & Return to Marrakech',
        fr: 'Kasbah de Taourirt et retour à Marrakech',
        es: 'Kasbah de Taourirt y regreso a Marrakech',
      },

      desc: {
        en: 'Discover the impressive Taourirt Kasbah, one of Ouarzazate’s most important historical landmarks. Enjoy time for photographs and discover the region’s traditional architecture before beginning your return journey through the High Atlas Mountains. Arrive back in Marrakech in the evening.',
        fr: 'Découvrez l’impressionnante kasbah de Taourirt, l’un des monuments historiques les plus importants de Ouarzazate. Profitez d’un moment pour prendre des photos et découvrir l’architecture traditionnelle avant de reprendre la route à travers le Haut Atlas. Arrivée à Marrakech en soirée.',
        es: 'Descubre la impresionante kasbah de Taourirt, uno de los monumentos históricos más importantes de Ouarzazate. Disfruta de tiempo para tomar fotografías y conocer la arquitectura tradicional antes de regresar atravesando el Alto Atlas. Llegada a Marrakech por la tarde-noche.',
      },
    },
  ],

  // WHAT'S INCLUDED
  included: {
    en: [
      'Hotel or riad pickup and drop-off in Marrakech',
      'Air-conditioned transportation',
      'Professional driver',
      'Fuel and transportation expenses',
      'Visit to Ait Ben Haddou Kasbah',
      'Photo stops along the High Atlas Mountains',
    ],

    fr: [
      'Prise en charge et retour à votre hôtel ou riad à Marrakech',
      'Transport climatisé',
      'Chauffeur professionnel',
      'Carburant et frais de transport',
      'Visite de la kasbah d’Aït Ben Haddou',
      'Arrêts photo dans les montagnes du Haut Atlas',
    ],

    es: [
      'Recogida y regreso a tu hotel o riad en Marrakech',
      'Transporte con aire acondicionado',
      'Conductor profesional',
      'Combustible y gastos de transporte',
      'Visita a la kasbah de Ait Ben Haddou',
      'Paradas fotográficas en las montañas del Alto Atlas',
    ],
  },

  // WHAT'S NOT INCLUDED
  notIncluded: {
    en: [
      'Lunch and drinks',
      'Atlas Film Studios entrance tickets',
      'Taourirt Kasbah entrance tickets',
      'Optional local guide fees',
      'Personal expenses and gratuities',
    ],

    fr: [
      'Déjeuner et boissons',
      'Billets d’entrée aux studios Atlas',
      'Billets d’entrée à la kasbah de Taourirt',
      'Frais du guide local en option',
      'Dépenses personnelles et pourboires',
    ],

    es: [
      'Almuerzo y bebidas',
      'Entradas a los estudios Atlas',
      'Entradas a la kasbah de Taourirt',
      'Servicios opcionales de guía local',
      'Gastos personales y propinas',
    ],
  },

  // RATINGS & VISIBILITY
  rating: 4.69,
  reviewsCount:17,
  featured: true,
},


//marrakesh

{
  id: 'marrakech-cultural-tour',
  slug: 'marrakech-medina-souks-palaces-cultural-tour',

  title: {
    en: 'Discover Marrakech: Medina, Souks & Moroccan Culture',
    fr: 'Découvrez Marrakech : Médina, Souks et Culture Marocaine',
    es: 'Descubre Marrakech: Medina, Zocos y Cultura Marroquí',
  },

  shortDesc: {
    en: 'Explore the historic Medina, discover magnificent palaces, wander through traditional souks and experience the authentic culture of the Red City with a local guide.',
    fr: 'Explorez la médina historique, découvrez de magnifiques palais, parcourez les souks traditionnels et plongez dans la culture authentique de la ville rouge avec un guide local.',
    es: 'Explora la medina histórica, descubre magníficos palacios, pasea por los zocos tradicionales y conoce la auténtica cultura de la Ciudad Roja con un guía local.',
  },

  longDesc: {
    en: 'Discover the fascinating history, architecture and everyday traditions of Marrakech on an immersive cultural journey through the Red City. Accompanied by a knowledgeable local guide, explore the historic Medina, a UNESCO World Heritage Site, and discover the stories behind its ancient streets, traditional markets and impressive monuments. Admire the Koutoubia Mosque from its surrounding gardens, visit the beautiful Bahia Palace, explore the historic Mellah and wander through colourful souks filled with spices, lanterns, handmade carpets and traditional Moroccan crafts. Continue towards Ben Youssef Madrasa to admire its extraordinary architecture and decorative details. Along the way, discover Moroccan traditions, local craftsmanship, food culture and the everyday life of the Medina. This experience is ideal for travellers who want to understand Marrakech beyond its famous photographs and connect with the authentic spirit of Morocco.',

    fr: 'Découvrez l’histoire fascinante, l’architecture et les traditions quotidiennes de Marrakech lors d’une immersion culturelle au cœur de la ville rouge. Accompagné d’un guide local expérimenté, explorez la médina historique, classée au patrimoine mondial de l’UNESCO, et découvrez les histoires de ses ruelles anciennes, de ses marchés traditionnels et de ses monuments remarquables. Admirez la mosquée Koutoubia depuis ses jardins, visitez le magnifique palais de la Bahia, découvrez le Mellah historique et parcourez les souks colorés remplis d’épices, de lanternes, de tapis faits main et d’artisanat marocain. Continuez vers la médersa Ben Youssef pour admirer son architecture exceptionnelle. Découvrez les traditions marocaines, l’artisanat local et la vie quotidienne de la médina.',

    es: 'Descubre la fascinante historia, arquitectura y tradiciones de Marrakech en una experiencia cultural por el corazón de la Ciudad Roja. Acompañado por un guía local, explora la medina histórica, declarada Patrimonio Mundial por la UNESCO, y conoce las historias de sus antiguas callejuelas, mercados tradicionales y monumentos emblemáticos. Admira la mezquita Koutoubia desde sus jardines, visita el magnífico Palacio de la Bahía, descubre el histórico barrio del Mellah y pasea por los coloridos zocos llenos de especias, lámparas, alfombras artesanales y productos tradicionales marroquíes. Continúa hacia la Madrasa Ben Youssef para admirar su extraordinaria arquitectura. Durante el recorrido descubrirás las tradiciones marroquíes, la artesanía local, la gastronomía y la vida cotidiana de la medina.',
  },

  category: 'cultural',
  duration: '4-6 hours',

  price: 70, // Set actual Standard price

  difficulty: 'Easy',
  groupSize: '2-12 guests',
  para: {
  en: 'Full-day Marrakech cultural experience',
  fr: 'Journée de découverte culturelle à Marrakech',
  es: 'Experiencia cultural de día completo en Marrakech',
},

booking: {
  en: 'Book Your Marrakech Cultural Tour',
  fr: 'Réserver votre visite culturelle de Marrakech',
  es: 'Reservar tu visita cultural por Marrakech',
},

  image: '/images/Marrakech City Guided Tour/koutoubia-mosque-marrakech-landmark.avif',

  gallery: [
        '/images/Marrakech City Guided Tour/koutoubia-mosque-marrakech-landmark.avif',
        
      '/images/Marrakech City Guided Tour/jemaa-el-fnaa-square-marrakech-morocco.jpg',
      '/images/Marrakech City Guided Tour/el-badia-marrakech-morocco.jpg',

      '/images/Marrakech City Guided Tour/bahia-palace-marrakech-moroccan-architecture.avif',
      '/images/Marrakech City Guided Tour/ben-youssef-madrasa-marrakech-morocco.avif',
      
      '/images/Marrakech City Guided Tour/marrakech-souk-traditional-moroccan-market.webp',
      '/images/Marrakech City Guided Tour/majorelle-garden-marrakech-blue-architecture.webp',
    
    
  ],

  highlights: {
    en: [
      'Discover the UNESCO-listed historic Medina',
      'Explore the famous Jemaa el-Fna Square',
      'Admire the Koutoubia Mosque and gardens',
      'Visit the beautiful Bahia Palace',
      'Discover the historic Mellah and spice market',
      'Explore traditional Moroccan souks',
      'Visit the magnificent Ben Youssef Madrasa',
      'Discover Moroccan food, crafts and traditions',
      'Experience Marrakech with a knowledgeable local guide',
    ],
    fr: [
      'Découvrez la médina historique classée à l’UNESCO',
      'Explorez la célèbre place Jemaa el-Fna',
      'Admirez la mosquée Koutoubia et ses jardins',
      'Visitez le magnifique palais de la Bahia',
      'Découvrez le Mellah historique et le marché aux épices',
      'Parcourez les souks traditionnels marocains',
      'Visitez la magnifique médersa Ben Youssef',
      'Découvrez la gastronomie, l’artisanat et les traditions marocaines',
      'Explorez Marrakech avec un guide local expérimenté',
    ],
    es: [
      'Descubre la medina histórica declarada Patrimonio de la UNESCO',
      'Explora la famosa plaza Jemaa el-Fna',
      'Admira la mezquita Koutoubia y sus jardines',
      'Visita el magnífico Palacio de la Bahía',
      'Descubre el histórico barrio del Mellah y el mercado de especias',
      'Recorre los zocos tradicionales marroquíes',
      'Visita la impresionante Madrasa Ben Youssef',
      'Descubre la gastronomía, artesanía y tradiciones marroquíes',
      'Conoce Marrakech acompañado por un guía local experimentado',
    ],
  },

  itinerary: [
    {
      time: '09:00',
      title: {
        en: 'Meet Your Local Guide',
        fr: 'Rencontre avec votre guide local',
        es: 'Encuentro con tu guía local',
      },
      desc: {
        en: 'Meet at an agreed meeting point in Marrakech and begin your cultural discovery of the Red City.',
        fr: 'Retrouvez votre guide au point de rencontre convenu à Marrakech et commencez votre découverte culturelle de la ville rouge.',
        es: 'Encuéntrate con tu guía en el punto acordado de Marrakech y comienza a descubrir la cultura de la Ciudad Roja.',
      },
    },
    {
      time: '09:30',
      title: {
        en: 'Jemaa el-Fna & Koutoubia',
        fr: 'Jemaa el-Fna et Koutoubia',
        es: 'Jemaa el-Fna y Koutoubia',
      },
      desc: {
        en: 'Discover the famous square and admire the iconic Koutoubia Mosque from its gardens while learning about Marrakech’s history.',
        fr: 'Découvrez la célèbre place et admirez la mosquée Koutoubia depuis ses jardins tout en découvrant l’histoire de Marrakech.',
        es: 'Descubre la famosa plaza y admira la mezquita Koutoubia desde sus jardines mientras conoces la historia de Marrakech.',
      },
    },
    {
      time: '10:30',
      title: {
        en: 'Bahia Palace',
        fr: 'Palais de la Bahia',
        es: 'Palacio de la Bahía',
      },
      desc: {
        en: 'Explore the palace’s beautiful courtyards, traditional decoration and Moroccan architectural details.',
        fr: 'Explorez les magnifiques cours du palais, ses décorations traditionnelles et son architecture marocaine.',
        es: 'Explora los hermosos patios del palacio, su decoración tradicional y los detalles de la arquitectura marroquí.',
      },
    },
    {
      time: '11:45',
      title: {
        en: 'Mellah & Traditional Markets',
        fr: 'Mellah et marchés traditionnels',
        es: 'Mellah y mercados tradicionales',
      },
      desc: {
        en: 'Walk through the historic Mellah and discover the spice market, local shops and traditional neighbourhoods.',
        fr: 'Parcourez le Mellah historique et découvrez le marché aux épices, les commerces locaux et les quartiers traditionnels.',
        es: 'Recorre el histórico Mellah y descubre el mercado de especias, los comercios locales y los barrios tradicionales.',
      },
    },
    {
      time: '13:00',
      title: {
        en: 'Traditional Moroccan Lunch',
        fr: 'Déjeuner marocain traditionnel',
        es: 'Almuerzo tradicional marroquí',
      },
      desc: {
        en: 'Enjoy a traditional Moroccan meal at a local restaurant and discover the flavours of the city.',
        fr: 'Savourez un repas marocain traditionnel dans un restaurant local et découvrez les saveurs de la ville.',
        es: 'Disfruta de una comida tradicional marroquí en un restaurante local y descubre los sabores de la ciudad.',
      },
    },
    {
      time: '14:15',
      title: {
        en: 'Explore the Traditional Souks',
        fr: 'Découverte des souks traditionnels',
        es: 'Descubre los zocos tradicionales',
      },
      desc: {
        en: 'Explore colourful markets, meet local artisans and discover traditional Moroccan carpets, leatherwork, lanterns and spices.',
        fr: 'Explorez les marchés colorés, rencontrez les artisans locaux et découvrez les tapis marocains, le cuir, les lanternes et les épices.',
        es: 'Explora mercados llenos de color, conoce a los artesanos locales y descubre alfombras marroquíes, cuero, lámparas y especias.',
      },
    },
    {
      time: '15:30',
      title: {
        en: 'Ben Youssef Madrasa',
        fr: 'Médersa Ben Youssef',
        es: 'Madrasa Ben Youssef',
      },
      desc: {
        en: 'Discover one of Marrakech’s most remarkable historic buildings and admire its intricate Moroccan craftsmanship.',
        fr: 'Découvrez l’un des monuments historiques les plus remarquables de Marrakech et admirez son artisanat marocain raffiné.',
        es: 'Descubre uno de los edificios históricos más destacados de Marrakech y admira su extraordinaria artesanía marroquí.',
      },
    },
    {
      time: '16:30',
      title: {
        en: 'Moroccan Tea & Local Experience',
        fr: 'Thé marocain et expérience locale',
        es: 'Té marroquí y experiencia local',
      },
      desc: {
        en: 'Take a relaxing break with traditional Moroccan mint tea and enjoy the atmosphere of the old Medina.',
        fr: 'Profitez d’une pause autour d’un thé à la menthe marocain dans l’atmosphère de la vieille médina.',
        es: 'Disfruta de una pausa con té de menta marroquí en el ambiente de la antigua medina.',
      },
    },
    {
      time: '17:00',
      title: {
        en: 'End of the Experience',
        fr: 'Fin de l’expérience',
        es: 'Fin de la experiencia',
      },
      desc: {
        en: 'Finish your cultural journey in the heart of Marrakech, with time to continue exploring independently.',
        fr: 'Terminez votre découverte culturelle au cœur de Marrakech et profitez de temps libre pour continuer à explorer.',
        es: 'Termina tu recorrido cultural en el corazón de Marrakech y disfruta de tiempo libre para seguir explorando.',
      },
    },
  ],

  included: {
    en: [
      'Professional local driver',
      'Guided walking tour of the Medina',
      'Cultural and historical explanations',
      'Traditional Moroccan mint tea',
    ],
    fr: [
      'choffeur local professionnel',
      'Visite guidée à pied de la médina',
      'Explications culturelles et historiques',
      'Thé à la menthe marocain traditionnel',
    ],
    es: [
      'Conductor local profesional',
      'Visita guiada a pie por la medina',
      'Explicaciones culturales e históricas',
      'Té de menta marroquí tradicional',
    ],
  },

  notIncluded: {
    en: [
      'Entrance tickets to monuments unless specified',
      'Lunch and additional drinks',
      'Hotel transfers unless arranged',
      'Personal purchases and shopping',
      'Tips and gratuities',
    ],
    fr: [
      'Billets d’entrée aux monuments sauf indication contraire',
      'Déjeuner et boissons supplémentaires',
      'Transferts depuis l’hôtel sauf arrangement préalable',
      'Achats et dépenses personnelles',
      'Pourboires',
    ],
    es: [
      'Entradas a los monumentos, salvo que se indique lo contrario',
      'Almuerzo y bebidas adicionales',
      'Traslados desde el hotel, salvo acuerdo previo',
      'Compras y gastos personales',
      'Propinas',
    ],
  },

  

  rating: 4.8,
  reviewsCount:113 ,
  featured: true,
},

//essouira tour
{
  id: 'essaouira-day-trip',
  slug: 'essaouira-full-day-coastal-trip-from-marrakech',

  title: {
    en: 'Essaouira Day Trip: Atlantic Coast, Medina & Culture',
    fr: 'Essaouira : Excursion sur la côte atlantique, médina et culture',
    es: 'Essaouira: Excursión por la Costa Atlántica, Medina y Cultura',
  },

  shortDesc: {
    en: 'Escape to the Atlantic coast and discover Essaouira’s historic Medina, fishing port, ocean ramparts, traditional souks and beautiful beach.',
    fr: 'Évadez-vous sur la côte atlantique et découvrez la médina historique d’Essaouira, son port de pêche, ses remparts, ses souks traditionnels et sa magnifique plage.',
    es: 'Escápate a la costa atlántica y descubre la medina histórica de Essaouira, su puerto pesquero, sus murallas, sus zocos tradicionales y su hermosa playa.',
  },

  longDesc: {
    en: 'Discover the coastal charm of Essaouira on a full-day excursion from Marrakech. Known as the Atlantic Pearl of Morocco, this beautiful seaside town offers a completely different atmosphere from the busy streets of Marrakech. Travel across the Moroccan countryside towards the Atlantic coast and explore the UNESCO-listed historic Medina, famous for its whitewashed buildings, blue doors, traditional markets and artistic atmosphere. Visit the picturesque fishing port, where traditional blue boats fill the harbour and fishermen bring in their daily catch. Walk along the impressive Skala ramparts, admire the historic cannons and enjoy panoramic views over the Atlantic Ocean. Explore the local souks, discover handmade crafts and thuya wood workshops, and enjoy a traditional seafood lunch or Moroccan meal at a local restaurant. Finish your day with a relaxing walk along Essaouira’s beautiful beach before returning to Marrakech. An ideal experience for travellers seeking history, culture, ocean scenery and authentic Moroccan coastal life.',

    fr: 'Découvrez le charme de la côte atlantique lors d’une excursion d’une journée à Essaouira depuis Marrakech. Surnommée la perle de l’Atlantique, cette magnifique ville côtière offre une atmosphère très différente de l’agitation de Marrakech. Traversez les paysages de la campagne marocaine en direction de l’océan et explorez la médina historique classée au patrimoine mondial de l’UNESCO, célèbre pour ses maisons blanches, ses portes bleues, ses marchés traditionnels et son ambiance artistique. Visitez le pittoresque port de pêche, où les bateaux bleus traditionnels remplissent le port. Promenez-vous sur les remparts de la Skala, admirez les anciens canons et profitez de vues panoramiques sur l’Atlantique. Explorez les souks, découvrez l’artisanat local et les ateliers de bois de thuya, puis savourez un déjeuner marocain ou des fruits de mer dans un restaurant local. Terminez la journée par une promenade sur la magnifique plage avant de retourner à Marrakech.',

    es: 'Descubre el encanto de la costa atlántica con una excursión de día completo a Essaouira desde Marrakech. Conocida como la Perla del Atlántico, esta hermosa ciudad costera ofrece un ambiente completamente diferente al de las animadas calles de Marrakech. Viaja a través de los paisajes rurales de Marruecos hasta llegar al océano y explora la medina histórica, declarada Patrimonio Mundial por la UNESCO, famosa por sus edificios blancos, puertas azules, mercados tradicionales y ambiente artístico. Visita el pintoresco puerto pesquero, donde los barcos azules tradicionales llenan el puerto y los pescadores descargan sus capturas. Pasea por las impresionantes murallas de la Skala, contempla los antiguos cañones y disfruta de vistas panorámicas del Atlántico. Explora los zocos, descubre la artesanía local y los talleres de madera de tuya, y disfruta de un almuerzo tradicional marroquí o pescado fresco en un restaurante local. Termina el día con un paseo por la hermosa playa antes de regresar a Marrakech.',
  },

  category: 'full-day',
  duration: '11-12 hours',

  price: 150, 

  difficulty: 'Easy',
  groupSize: '2-7 guests',

  image:    '/images/Essaouira City Guided Tour/essaouira-medina--tour-morocco-goat-climbing-argan-trees.jpg',


  gallery: [
      '/images/Essaouira City Guided Tour/essaouira-medina--tour-morocco-goat-climbing-argan-trees.jpg',
      '/images/Essaouira City Guided Tour/essaouira-atlantic-ocean-beach-view.jpg',
      '/images/Essaouira City Guided Tour/essaouira-historic-port-blue-boats.jpg',
      '/images/Essaouira City Guided Tour/skala-de-la-ville-essaouira-sea-walls.jpg',
      '/images/Essaouira City Guided Tour/essaouira-old-medina-blue-white-streets.jpg',
      '/images/Essaouira City Guided Tour/essaouira-fishing-port-morocco.jpg',
      '/images/Essaouira City Guided Tour/essaouira-traditional--souk.jpg',
  ],

  highlights: {
    en: [
      'Discover Essaouira, Morocco’s Atlantic coastal gem',
      'Explore the UNESCO-listed historic Medina',
      'Visit the traditional fishing port and blue boats',
      'Walk along the historic Skala ocean ramparts',
      'Discover colourful souks and local artisan workshops',
      'See traditional thuya wood craftsmanship',
      'Enjoy fresh seafood or traditional Moroccan cuisine',
      'Relax on the beautiful Atlantic beach',
      'Experience the authentic atmosphere of coastal Morocco',
    ],
    fr: [
      'Découvrez Essaouira, la perle de la côte atlantique marocaine',
      'Explorez la médina historique classée à l’UNESCO',
      'Visitez le port de pêche et ses bateaux bleus',
      'Promenez-vous sur les remparts historiques de la Skala',
      'Découvrez les souks et les ateliers d’artisans locaux',
      'Découvrez l’artisanat traditionnel du bois de thuya',
      'Savourez des fruits de mer ou une cuisine marocaine traditionnelle',
      'Profitez de la magnifique plage atlantique',
      'Découvrez l’atmosphère authentique de la côte marocaine',
    ],
    es: [
      'Descubre Essaouira, la joya de la costa atlántica marroquí',
      'Explora la medina histórica declarada Patrimonio de la UNESCO',
      'Visita el puerto pesquero y sus barcos azules',
      'Pasea por las históricas murallas de la Skala',
      'Descubre los zocos y talleres de artesanos locales',
      'Conoce la artesanía tradicional de madera de tuya',
      'Disfruta de pescado fresco o gastronomía marroquí',
      'Relájate en la hermosa playa atlántica',
      'Vive el auténtico ambiente de la costa marroquí',
    ],
  },

  itinerary: [
    {
      time: '07:30',
      title: {
        en: 'Departure from Marrakech',
        fr: 'Départ de Marrakech',
        es: 'Salida desde Marrakech',
      },
      desc: {
        en: 'Meet your driver and begin the scenic journey across the Moroccan countryside towards the Atlantic coast.',
        fr: 'Retrouvez votre chauffeur et commencez le trajet panoramique à travers la campagne marocaine vers la côte atlantique.',
        es: 'Encuentra a tu conductor y comienza el viaje panorámico a través del campo marroquí hacia la costa atlántica.',
      },
    },
    {
      time: '10:30',
      title: {
        en: 'Arrival in Essaouira',
        fr: 'Arrivée à Essaouira',
        es: 'Llegada a Essaouira',
      },
      desc: {
        en: 'Arrive in this charming coastal town and enjoy your first views of the Atlantic Ocean.',
        fr: 'Arrivez dans cette charmante ville côtière et profitez des premières vues sur l’océan Atlantique.',
        es: 'Llega a esta encantadora ciudad costera y disfruta de las primeras vistas del océano Atlántico.',
      },
    },
    {
      time: '10:45',
      title: {
        en: 'Traditional Fishing Port',
        fr: 'Port de pêche traditionnel',
        es: 'Puerto pesquero tradicional',
      },
      desc: {
        en: 'Explore the colourful fishing harbour, see traditional blue boats and discover the daily life of local fishermen.',
        fr: 'Explorez le port de pêche coloré, admirez les bateaux bleus traditionnels et découvrez le quotidien des pêcheurs locaux.',
        es: 'Explora el colorido puerto pesquero, contempla los barcos azules tradicionales y descubre la vida diaria de los pescadores locales.',
      },
    },
    {
      time: '11:30',
      title: {
        en: 'Historic Medina & Souks',
        fr: 'Médina historique et souks',
        es: 'Medina histórica y zocos',
      },
      desc: {
        en: 'Walk through the historic Medina, explore traditional souks, discover local crafts and visit the famous thuya wood workshops.',
        fr: 'Parcourez la médina historique, explorez les souks traditionnels et découvrez l’artisanat local ainsi que les ateliers de bois de thuya.',
        es: 'Recorre la medina histórica, explora los zocos tradicionales y descubre la artesanía local y los talleres de madera de tuya.',
      },
    },
    {
      time: '13:00',
      title: {
        en: 'Traditional Moroccan Lunch',
        fr: 'Déjeuner marocain traditionnel',
        es: 'Almuerzo tradicional marroquí',
      },
      desc: {
        en: 'Enjoy a relaxing lunch at a local restaurant. Fresh seafood and traditional Moroccan dishes are popular choices.',
        fr: 'Profitez d’un déjeuner dans un restaurant local. Les fruits de mer frais et les plats marocains traditionnels sont très appréciés.',
        es: 'Disfruta de un almuerzo en un restaurante local. El pescado fresco y los platos tradicionales marroquíes son opciones populares.',
      },
    },
    {
      time: '14:15',
      title: {
        en: 'Skala Ocean Ramparts',
        fr: 'Remparts de la Skala',
        es: 'Murallas de la Skala',
      },
      desc: {
        en: 'Walk along the historic sea walls, discover the old cannons and enjoy spectacular Atlantic Ocean views.',
        fr: 'Promenez-vous sur les remparts historiques, découvrez les anciens canons et profitez de magnifiques vues sur l’Atlantique.',
        es: 'Pasea por las murallas históricas, descubre los antiguos cañones y disfruta de espectaculares vistas del Atlántico.',
      },
    },
    {
      time: '15:15',
      title: {
        en: 'Atlantic Beach & Free Time',
        fr: 'Plage atlantique et temps libre',
        es: 'Playa atlántica y tiempo libre',
      },
      desc: {
        en: 'Enjoy free time to relax by the ocean, take photographs, explore the beach or enjoy a coffee.',
        fr: 'Profitez de votre temps libre pour vous détendre au bord de l’océan, prendre des photos ou savourer un café.',
        es: 'Disfruta de tiempo libre para relajarte junto al océano, hacer fotografías, explorar la playa o tomar un café.',
      },
    },
    {
      time: '16:30',
      title: {
        en: 'Return to Marrakech',
        fr: 'Retour à Marrakech',
        es: 'Regreso a Marrakech',
      },
      desc: {
        en: 'Meet your driver and enjoy the return journey through the Moroccan countryside.',
        fr: 'Retrouvez votre chauffeur et profitez du trajet de retour à travers la campagne marocaine.',
        es: 'Encuentra a tu conductor y disfruta del viaje de regreso a través del campo marroquí.',
      },
    },
    {
      time: '19:30',
      title: {
        en: 'Arrival in Marrakech',
        fr: 'Arrivée à Marrakech',
        es: 'Llegada a Marrakech',
      },
      desc: {
        en: 'Arrive back in Marrakech after a memorable day discovering the Atlantic coast.',
        fr: 'Retour à Marrakech après une journée inoubliable à la découverte de la côte atlantique.',
        es: 'Regreso a Marrakech después de un día inolvidable descubriendo la costa atlántica.',
      },
    },
  ],

  included: {
    en: [
      'Round-trip transport from Marrakech according to selected package',
      'Professional driver',
      'Free time to explore Essaouira',
    ],
    fr: [
      'Transport aller-retour depuis Marrakech selon la formule choisie',
      'Chauffeur professionnel',
      'Temps libre pour découvrir Essaouira',
    ],
    es: [
      'Transporte de ida y vuelta desde Marrakech según el paquete elegido',
      'Conductor profesional',
      'Tiempo libre para descubrir Essaouira',
    ],
  },

  notIncluded: {
    en: [
      'Lunch and drinks',
      'Monument entrance tickets',
      'Optional local guide',
      'Personal expenses and shopping',
      'Tips and gratuities',
    ],
    fr: [
      'Déjeuner et boissons',
      'Billets d’entrée aux monuments',
      'Guide local en option',
      'Dépenses personnelles et achats',
      'Pourboires',
    ],
    es: [
      'Almuerzo y bebidas',
      'Entradas a monumentos',
      'Guía local opcional',
      'Gastos personales y compras',
      'Propinas',
    ],
  },

  

  rating: 4.4,
  reviewsCount: 23,
  featured: false,
},

...cyclingExperiences, 
// ...rugExperiences,
// ...warzazatExperiences,
// ...motoExperiences,

...quadExperiences,
// ...understartdinnerExperiences,
// ...parashutExperiences

// 
];

export const reviews = [
  { name: 'Sophie L.',gender:'male', country: 'France', rating: 5, text: { en: 'The cooking class with Fatima changed how I cook forever. Real, slow, generous.', fr: 'Le cours avec Fatima a changé ma cuisine pour toujours. Vrai, lent, généreux.', es: 'La clase con Fatima cambió mi forma de cocinar para siempre.' }, avatar: '/images/woman.jpg' },
  { name: 'James & Clara',gender:'female', country: 'UK', rating: 5, text: { en: 'Not touristy at all. We were in a real home. Our guide grew up there. Magic.', fr: "Pas touristique du tout. Dans une vraie maison. Guide né là. Magique.", es: 'Nada turístico. Estuvimos en una casa real. Guía criado allí. Mágico.' }, avatar: '/images/woman.jpg' },
  { name: 'Ana M.',gender:'female', country: 'Spain', rating: 5, text: { en: 'Waterfalls hike was perfect. Tea at the top with view of whole valley — unforgettable.', fr: 'Rando cascades parfaite. Thé au sommet avec vue vallée — inoubliable.', es: 'Caminata cascadas perfecta. Té en la cima con vistas al valle — inolvidable.' }, avatar: '/images/woman.jpg' },
 
  { name: 'Mouna',gender:'female', country: 'Morocco', rating: 5, text: { en: 'Full-day tour worth every dirham. Supports locals directly, you feel it.', fr: 'Journée complète vaut chaque dirham. Soutien direct aux locaux, on le sent.', es: 'Tour de día completo vale cada dirham. Apoya a locales directamente.' }, avatar: '/images/woman.jpg' },
];


