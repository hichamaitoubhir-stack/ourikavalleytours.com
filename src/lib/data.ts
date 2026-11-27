
import { cyclingExperiences, motoExperiences , ballonExperiences , 
  parashutExperiences , camelExperiences ,
  quadExperiences , understartdinnerExperiences
 } from './data by category/nature';
import { rugExperiences, } from './data by category/culture';
 import { warzazatExperiences } from './data by category/sahara';
 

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
{
  // BASIC INFORMATION
  id: 'farming',
  slug: 'farming-experience-local-family',

  title: {
    en: 'Authentic Berber Farming Experience in Ourika Valley',
    fr: 'Expérience Agricole Authentique avec une Famille Berbère',
    es: 'Experiencia Agrícola Bereber en el Valle de Ourika',
  },

  shortDesc: {
    en: 'Discover traditional farming, work the land and experience rural Berber life in the Atlas Mountains',
    fr: 'Découvrez l’agriculture traditionnelle et la vie rurale berbère dans les montagnes de l’Atlas',
    es: 'Descubre la agricultura tradicional y la vida rural bereber en las montañas del Atlas',
  },

  longDesc: {
    en: 'Spend a day with a local farming family in the beautiful Ourika Valley, surrounded by the High Atlas Mountains. Discover traditional agriculture, walk through terraced fields and learn how local farmers grow vegetables, olives and seasonal crops using generations-old techniques. Depending on the season, you’ll plant, harvest, irrigate the land, feed farm animals and explore the family orchard. Enjoy a traditional countryside breakfast while discovering the connection between Berber communities, their land and mountain life. A hands-on rural experience that brings you closer to authentic Moroccan village life.',

    fr: 'Passez une journée avec une famille d’agriculteurs dans la magnifique vallée de l’Ourika, entourée des montagnes du Haut Atlas. Découvrez l’agriculture traditionnelle, parcourez les champs en terrasses et apprenez comment les agriculteurs cultivent les légumes, les olives et les cultures saisonnières. Selon la saison, participez aux plantations, aux récoltes, à l’irrigation et aux soins des animaux. Profitez d’un petit-déjeuner traditionnel à la campagne et découvrez la vie rurale berbère.',

    es: 'Pasa un día con una familia de agricultores en el hermoso valle de Ourika, rodeado por las montañas del Alto Atlas. Descubre la agricultura tradicional, camina por campos en terrazas y aprende cómo los agricultores cultivan verduras, aceitunas y productos de temporada utilizando técnicas transmitidas durante generaciones. Según la estación, participarás en la siembra, la cosecha, el riego y el cuidado de los animales. Disfruta de un desayuno tradicional en el campo y descubre la auténtica vida rural bereber.',
  },

  // EXPERIENCE DETAILS
  category: 'full-day',
  duration: '8 hours',
  price: 120,
  difficulty: 'Active',
  groupSize: '2-6 guests',

  // IMAGES
  image: '/images/experiencia_agrícola.webp',

  gallery: [
    '/images/ourikavalley.jpg',
    '/images/ourika-river.jpg',
    '/images/village2.jpg',
  ],

  // HIGHLIGHTS
  highlights: {
    en: [
      'Hands-on traditional farming with a local Berber family',
      'Explore terraced fields and ancient irrigation techniques',
      'Seasonal planting, harvesting and vegetable gardening',
      'Meet farm animals and discover traditional mountain agriculture',
      'Enjoy a countryside breakfast with fresh local products',
    ],

    fr: [
      'Découverte de l’agriculture traditionnelle avec une famille berbère',
      'Exploration des champs en terrasses et des anciens systèmes d’irrigation',
      'Plantation, récolte et jardinage selon les saisons',
      'Rencontre avec les animaux de la ferme et découverte de l’agriculture montagnarde',
      'Petit-déjeuner à la campagne avec des produits locaux',
    ],

    es: [
      'Agricultura tradicional con una familia bereber local',
      'Descubre los campos en terrazas y los antiguos sistemas de riego',
      'Siembra, cosecha y cultivo de verduras según la temporada',
      'Conoce los animales de la granja y la agricultura de montaña',
      'Disfruta de un desayuno rural con productos locales',
    ],
  },

  // ITINERARY
  itinerary: [
    {
      time: '08:00',

      title: {
        en: 'Farm Walk & Introduction to Mountain Agriculture',
        fr: 'Promenade à la ferme et découverte de l’agriculture',
        es: 'Paseo por la granja e introducción a la agricultura',
      },

      desc: {
        en: 'Meet your local farming family and explore their agricultural land. Discover traditional terraced fields, olive trees, vegetable gardens and ancient irrigation channels used to distribute mountain water.',
        fr: 'Rencontrez votre famille d’agriculteurs et explorez ses terres. Découvrez les champs en terrasses, les oliviers, les potagers et les anciens canaux d’irrigation.',
        es: 'Conoce a la familia de agricultores y explora sus tierras. Descubre los campos en terrazas, los olivos, los huertos y los antiguos canales de riego.',
      },
    },

    {
      time: '08:45',

      title: {
        en: 'Hands-on Traditional Farming',
        fr: 'Initiation aux travaux agricoles traditionnels',
        es: 'Participa en la agricultura tradicional',
      },

      desc: {
        en: 'Take part in real seasonal farm activities. Depending on the time of year, help plant vegetables, harvest olives, work the soil, irrigate fields using traditional methods or collect fresh produce from the garden.',
        fr: 'Participez aux activités agricoles selon la saison. Aidez à planter des légumes, récolter les olives, travailler la terre, irriguer les champs ou cueillir des produits frais du jardin.',
        es: 'Participa en las actividades agrícolas de temporada. Ayuda a plantar verduras, recoger aceitunas, trabajar la tierra, regar los campos o cosechar productos frescos del huerto.',
      },
    },

    {
      time: '10:30',

      title: {
        en: 'Traditional Farm Breakfast',
        fr: 'Petit-déjeuner traditionnel à la ferme',
        es: 'Desayuno tradicional en la granja',
      },

      desc: {
        en: 'Relax with a traditional countryside breakfast overlooking the valley. Enjoy homemade bread, olives, local olive oil, seasonal products and Moroccan mint tea while listening to stories about farming and family traditions.',
        fr: 'Profitez d’un petit-déjeuner traditionnel avec vue sur la vallée. Dégustez du pain maison, des olives, de l’huile d’olive locale et du thé à la menthe tout en découvrant les traditions agricoles.',
        es: 'Disfruta de un desayuno tradicional con vistas al valle. Prueba pan casero, aceitunas, aceite de oliva local y té marroquí mientras descubres las tradiciones agrícolas de la familia.',
      },
    },

    {
      time: '11:30',

      title: {
        en: 'Farm Animals & Rural Family Life',
        fr: 'Animaux de la ferme et vie rurale',
        es: 'Animales de granja y vida rural',
      },

      desc: {
        en: 'Meet the farm animals, discover how families care for their donkeys, chickens and other livestock, and learn about the important role animals play in traditional farming and everyday life in the Atlas Mountains.',
        fr: 'Rencontrez les animaux de la ferme et découvrez comment les familles s’occupent de leurs ânes, poules et autres animaux. Apprenez leur importance dans l’agriculture traditionnelle.',
        es: 'Conoce los animales de la granja y descubre cómo las familias cuidan de sus burros, gallinas y otros animales. Aprende su importancia en la agricultura tradicional.',
      },
    },

    {
      time: '13:00',

      title: {
        en: 'Harvest & Local Farm Experience',
        fr: 'Récolte et découverte de la vie agricole',
        es: 'Cosecha y experiencia agrícola local',
      },

      desc: {
        en: 'Continue exploring the family farm, discover seasonal crops and traditional food production, and take part in additional activities depending on the season. Enjoy the peaceful mountain surroundings before saying goodbye to your hosts.',
        fr: 'Continuez à explorer la ferme familiale, découvrez les cultures saisonnières et les méthodes de production traditionnelles. Participez à d’autres activités selon la saison avant de terminer cette expérience.',
        es: 'Continúa explorando la granja familiar, descubre los cultivos de temporada y los métodos tradicionales de producción. Participa en otras actividades según la estación antes de despedirte de tus anfitriones.',
      },
    },
  ],

  // WHAT'S INCLUDED
  included: {
    en: [
      'Local farming family guide',
      'Traditional farming activities',
      'Farm tools and equipment',
      'Traditional countryside breakfast',
    ],

    fr: [
      'Accompagnement par une famille d’agriculteurs',
      'Activités agricoles traditionnelles',
      'Outils et matériel agricole',
      'Petit-déjeuner traditionnel à la campagne',
    ],

    es: [
      'Acompañamiento de una familia de agricultores',
      'Actividades agrícolas tradicionales',
      'Herramientas y material agrícola',
      'Desayuno tradicional en el campo',
    ],
  },

  // WHAT'S NOT INCLUDED
  notIncluded: {
    en: ['Transport from Marrakech', 'Lunch'],
    fr: ['Transport depuis Marrakech', 'Déjeuner'],
    es: ['Transporte desde Marrakech', 'Almuerzo'],
  },

  // RATINGS & VISIBILITY
  rating: 4.92,
  reviewsCount: 94,
  featured: true,
},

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
{
    id: 'tea',
    slug: 'mint-tea-ceremony-hospitality',
    title: { en: 'Mint Tea Ceremony & Hospitality', fr: 'Cérémonie Thé à la Menthe & Hospitalité', es: 'Ceremonia Té Menta y Hospitalidad' },
    shortDesc: { en: 'The true art of Moroccan welcome, from pouring high to three glasses', fr: 'L’art du bienvenu marocain, du versage haut aux trois verres', es: 'El arte de la bienvenida marroquí, del vertido alto a los tres vasos' },
    longDesc: { en: 'Tea is not a drink, it’s a contract of friendship. Ahmed will show how to pick mint, how much gunpowder green to use, sugar rocks, the high pour for foam, and why you must drink three glasses.', fr: 'Le thé n’est pas une boisson, c’est un contrat d’amitié. Choix menthe, dosage, versage haut, trois verres.', es: 'El té no es bebida, es contrato de amistad. Elección de menta, dosis, vertido alto, tres vasos.' },
    category: 'cultural',
    duration: '1.5 hours',
    price: 10,
    difficulty: 'Easy',
    groupSize: '2-20 guests',
    image: '/images/mint-tea.jpg',
    gallery: ['/images/mint-tea.jpg', '/images/spices.jpg', '/images/berber-village.jpg'],
    highlights: { en: ['Mint garden', 'High-pour technique', 'Amazigh hospitality tales', 'Snacks included'], fr: ['Jardin menthe', 'Technique versage haut', 'Contes amazigh', 'Snacks inclus'], es: ['Jardín menta', 'Técnica vertido alto', 'Cuentos amazigh', 'Snacks incluidos'] },
    itinerary: [
      { time: 'Flexible', title: { en: 'Garden to Glass', fr: 'Jardin au Verre', es: 'Jardín a Vaso' }, desc: { en: 'Pick, brew, pour, taste with seasonal sweets', fr: 'Cueillir, brasser, verser, goûter', es: 'Recoger, infusionar, verter, probar' } },
    ],
    included: { en: ['Tea, nuts, sweets', 'Host storytelling', 'Scarf gift'], fr: ['Thé, noix, douceurs', 'Contes hôte', 'Foulard cadeau'], es: ['Té, frutos, dulces', 'Historias anfitrión', 'Pañuelo regalo'] },
    notIncluded: { en: [], fr: [], es: [] },
    rating: 4.98,
    reviewsCount: 189,
    featured: false,
},

// agafay
{
  id: 'excursion-to-agafay',
  slug: 'agafay-desert-half-day-tour',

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
  price: 25,
  difficulty: 'Easy',
  groupSize: '2-25 guests',

  image: '/images/agafay/agafay-excursion.png',

  gallery: [
    '/images/agafay/agafay-excursion.png',
    '/images/agafay/agafay-landscape.jpg',
    '/images/agafay/agafay-camp.jpg',
    '/images/agafay/agafay-sunset.jpg'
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

  rating: 4.93,
  reviewsCount: 134,
  featured: false,
},

//ait ben hadou
{
  id: 'sahara-tour',
  slug: 'ait-ben-haddou-kasbah-full-day-tour',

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

  category: 'Sahara-Desert',
  duration: '12 hours',
  price: 15,
  difficulty: 'Easy',
  groupSize: '2-25 guests',

  image: '/images/agafay/ait-ben-haddou.jpg',

  gallery: [
    '/images/agafay/ait-ben-haddou.jpg',
    '/images/ait-ben-haddou-kasbah.jpg',
    '/images/atlas-mountains.jpg',
    '/images/tizi-n-tichka.jpg'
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

  rating: 4.93,
  reviewsCount: 134,
  featured: true,
},

//merzouga
{
  id: 'merzouga-desert',
  slug: 'three-days-sahara-highlights',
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
  price: 62,
  originalPrice: 75,
  difficulty: 'Easy',
  groupSize: '2-16 guests',
  image: '/images/sahara/desert-merzouga-camp.jpg',
  gallery: [
    '/images/sahara/desert-merzouga-camp.jpg',
    '/images/sahara/erg-chebbi-dunes.jpg',
    '/images/sahara/camel-trekking.jpg',
    '/images/sahara/desert-camp.jpg'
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
  reviewsCount: 523,
  featured: false,
},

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
  duration: '10-11 hours',

  price: 0, // Set your actual Standard selling price
  // originalPrice: 0, // Only use for a genuine discount

  difficulty: 'Moderate',
  groupSize: '2-15 guests',

  image: '/images/ozoudwaterfalls/Ozoudwaterfall1.jpg',

  gallery: [
   '/images/ozoudwaterfalls/Ozoudwaterfall1.jpg',
   '/images/ozoudwaterfalls/Ozoudwaterfall2.jpg',
   '/images/ozoudwaterfalls/Ozoudwaterfall3.jpg',
    '/images/ozoudwaterfalls/Ozoudwaterfall1.jpg',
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

  packages: {
    standard: {
      name: {
        en: 'Standard Experience',
        fr: 'Expérience Standard',
        es: 'Experiencia Estándar',
      },
      price: 0, // Set your Standard price
      description: {
        en: 'Discover Ouzoud Waterfalls with comfortable transport and free time to explore this spectacular natural destination.',
        fr: 'Découvrez les cascades d’Ouzoud avec un transport confortable et du temps libre pour explorer ce site naturel exceptionnel.',
        es: 'Descubre las cascadas de Ouzoud con transporte cómodo y tiempo libre para explorar este espectacular destino natural.',
      },
      features: {
        en: [
          'Round-trip shared transport',
          'Professional driver',
          'Free time at the waterfalls',
          'Optional local guide and boat ride',
        ],
        fr: [
          'Transport partagé aller-retour',
          'Chauffeur professionnel',
          'Temps libre aux cascades',
          'Guide local et balade en bateau en option',
        ],
        es: [
          'Transporte compartido de ida y vuelta',
          'Conductor profesional',
          'Tiempo libre en las cascadas',
          'Guía local y paseo en barco opcionales',
        ],
      },
    },

    premium: {
      name: {
        en: 'Premium Private Experience',
        fr: 'Expérience Privée Premium',
        es: 'Experiencia Privada Premium',
      },
      price: 0, // Set your Premium price
      description: {
        en: 'Enjoy Ouzoud your way with private transport, a personalized schedule and a more exclusive day in nature.',
        fr: 'Découvrez Ouzoud à votre rythme avec un transport privé, un programme personnalisé et une journée plus exclusive.',
        es: 'Descubre Ouzoud a tu ritmo con transporte privado, un itinerario personalizado y una jornada más exclusiva en plena naturaleza.',
      },
      features: {
        en: [
          'Private comfortable transport',
          'Flexible departure and return times',
          'Private local guide',
          'Personalized walking experience',
          'Priority planning for lunch with waterfall views',
          'Optional boat ride',
        ],
        fr: [
          'Transport privé confortable',
          'Horaires de départ et de retour flexibles',
          'Guide local privé',
          'Promenade personnalisée',
          'Organisation privilégiée du déjeuner avec vue sur les cascades',
          'Balade en bateau en option',
        ],
        es: [
          'Transporte privado y cómodo',
          'Horarios flexibles de salida y regreso',
          'Guía local privado',
          'Recorrido personalizado a pie',
          'Organización especial del almuerzo con vistas a las cascadas',
          'Paseo en barco opcional',
        ],
      },
    },
  },

  rating: 0, // Add genuine rating when available
  reviewsCount: 0, // Add genuine review count when available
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
  duration: '7-8 hours',

  price: 0, // Set actual Standard price

  difficulty: 'Easy',
  groupSize: '2-12 guests',

  image: '/images/marrakesh-tour/marrakesh1.jpg',

  gallery: [
   
    '/images/marrakesh-tour/marrakesh1.jpg',
    '/images/marrakesh-tour/palace-bahia.jpg',
    
    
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
      'Professional local guide',
      'Guided walking tour of the Medina',
      'Cultural and historical explanations',
      'Traditional Moroccan mint tea',
    ],
    fr: [
      'Guide local professionnel',
      'Visite guidée à pied de la médina',
      'Explications culturelles et historiques',
      'Thé à la menthe marocain traditionnel',
    ],
    es: [
      'Guía local profesional',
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

  packages: {
    standard: {
      name: {
        en: 'Standard Walking Tour',
        fr: 'Visite à pied Standard',
        es: 'Visita a pie Estándar',
      },
      price: 0,
      description: {
        en: 'Discover Marrakech on a guided walking tour with a small group and explore its most fascinating historic areas.',
        fr: 'Découvrez Marrakech lors d’une visite guidée à pied en petit groupe.',
        es: 'Descubre Marrakech con una visita guiada a pie en grupo pequeño.',
      },
      features: {
        en: [
          'Small-group walking tour',
          'Professional local guide',
          'Historic Medina and souks',
          'Cultural explanations',
          'Traditional mint tea',
        ],
        fr: [
          'Visite à pied en petit groupe',
          'Guide local professionnel',
          'Médina historique et souks',
          'Explications culturelles',
          'Thé à la menthe traditionnel',
        ],
        es: [
          'Visita a pie en grupo pequeño',
          'Guía local profesional',
          'Medina histórica y zocos',
          'Explicaciones culturales',
          'Té de menta tradicional',
        ],
      },
    },

    premium: {
      name: {
        en: 'Premium Private Experience',
        fr: 'Expérience Privée Premium',
        es: 'Experiencia Privada Premium',
      },
      price: 0,
      description: {
        en: 'Enjoy a personalized Marrakech discovery with your own private guide, a flexible itinerary and additional cultural experiences.',
        fr: 'Profitez d’une découverte personnalisée de Marrakech avec votre propre guide privé, un programme flexible et des expériences culturelles supplémentaires.',
        es: 'Disfruta de una visita personalizada por Marrakech con guía privado, itinerario flexible y experiencias culturales adicionales.',
      },
      features: {
        en: [
          'Private dedicated local guide',
          'Flexible itinerary and timing',
          'Personalized cultural explanations',
          'Traditional Moroccan tea experience',
          'Lunch reservation assistance',
          'Optional private hotel pickup',
        ],
        fr: [
          'Guide local privé dédié',
          'Programme et horaires flexibles',
          'Explications culturelles personnalisées',
          'Expérience de thé marocain traditionnel',
          'Aide à la réservation du déjeuner',
          'Prise en charge privée à l’hôtel en option',
        ],
        es: [
          'Guía local privado exclusivo',
          'Itinerario y horarios flexibles',
          'Explicaciones culturales personalizadas',
          'Experiencia de té marroquí tradicional',
          'Ayuda con la reserva del almuerzo',
          'Recogida privada en el hotel opcional',
        ],
      },
    },
  },

  rating: 0,
  reviewsCount: 0,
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

  price: 0, // Set your actual Standard price

  difficulty: 'Easy',
  groupSize: '2-15 guests',

  image: '/images/essouira-full-day-tour/essouira-tour.jpg',

  gallery: [
    '/images/essouira-full-day-tour/essouira-tour.jpg',
    '/images/essouira-full-day-tour/essouira-tour-fishing-port.jpg',
    '/images/essouira-full-day-tour/essouira-tour-old-medina.jpg',
    '/images/essouira-full-day-tour/essouira-tour.jpg',
    '/images/essaouira-medina.jpg',
    '/images/essaouira-port.jpg',
    '/images/essaouira-ramparts.jpg',
    '/images/essaouira-beach.jpg',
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

  packages: {
    standard: {
      name: {
        en: 'Standard Experience',
        fr: 'Expérience Standard',
        es: 'Experiencia Estándar',
      },
      price: 0, // Set your Standard price

      description: {
        en: 'Enjoy a comfortable shared day trip from Marrakech and discover Essaouira at your own pace.',
        fr: 'Profitez d’une excursion confortable en groupe depuis Marrakech et découvrez Essaouira à votre rythme.',
        es: 'Disfruta de una cómoda excursión compartida desde Marrakech y descubre Essaouira a tu propio ritmo.',
      },

      features: {
        en: [
          'Shared round-trip transport',
          'Professional driver',
          'Free time in Essaouira',
          'Explore the Medina, port and beach',
          'Flexible free-time activities',
        ],
        fr: [
          'Transport partagé aller-retour',
          'Chauffeur professionnel',
          'Temps libre à Essaouira',
          'Découverte de la médina, du port et de la plage',
          'Activités libres selon vos envies',
        ],
        es: [
          'Transporte compartido de ida y vuelta',
          'Conductor profesional',
          'Tiempo libre en Essaouira',
          'Descubre la medina, el puerto y la playa',
          'Actividades libres según tus preferencias',
        ],
      },
    },

    premium: {
      name: {
        en: 'Premium Private Experience',
        fr: 'Expérience Privée Premium',
        es: 'Experiencia Privada Premium',
      },
      price: 0, // Set your Premium price

      description: {
        en: 'Discover Essaouira in comfort with private transport, a flexible schedule and a personalized coastal experience.',
        fr: 'Découvrez Essaouira confortablement avec un transport privé, un programme flexible et une expérience côtière personnalisée.',
        es: 'Descubre Essaouira con comodidad, transporte privado, horarios flexibles y una experiencia costera personalizada.',
      },

      features: {
        en: [
          'Private comfortable vehicle',
          'Private departure and return schedule',
          'Flexible stops along the journey',
          'Personalized time in Essaouira',
          'Optional private local guide',
          'Assistance with restaurant reservations',
        ],
        fr: [
          'Véhicule privé confortable',
          'Horaires de départ et de retour privés',
          'Arrêts flexibles pendant le trajet',
          'Temps personnalisé à Essaouira',
          'Guide local privé en option',
          'Aide à la réservation du restaurant',
        ],
        es: [
          'Vehículo privado y cómodo',
          'Horarios privados de salida y regreso',
          'Paradas flexibles durante el viaje',
          'Tiempo personalizado en Essaouira',
          'Guía local privado opcional',
          'Ayuda con la reserva del restaurante',
        ],
      },
    },
  },

  rating: 0,
  reviewsCount: 0,
  featured: true,
},



 
  //marrakesh to essouira
  // agafay activities - quad , camel ride - dine uner starts in agafay  - moto experience - 
  
  
...cyclingExperiences, 
...rugExperiences,
...warzazatExperiences,
...motoExperiences,
...ballonExperiences,
...camelExperiences,
...quadExperiences,
...understartdinnerExperiences,
...parashutExperiences



];

export const reviews = [
  { name: 'Sophie L.',gender:'male', country: 'France', rating: 5, text: { en: 'The cooking class with Fatima changed how I cook forever. Real, slow, generous.', fr: 'Le cours avec Fatima a changé ma cuisine pour toujours. Vrai, lent, généreux.', es: 'La clase con Fatima cambió mi forma de cocinar para siempre.' }, avatar: '/images/woman.jpg' },
  { name: 'James & Clara',gender:'female', country: 'UK', rating: 5, text: { en: 'Not touristy at all. We were in a real home. Our guide grew up there. Magic.', fr: "Pas touristique du tout. Dans une vraie maison. Guide né là. Magique.", es: 'Nada turístico. Estuvimos en una casa real. Guía criado allí. Mágico.' }, avatar: '/images/woman.jpg' },
  { name: 'Ana M.',gender:'female', country: 'Spain', rating: 5, text: { en: 'Waterfalls hike was perfect. Tea at the top with view of whole valley — unforgettable.', fr: 'Rando cascades parfaite. Thé au sommet avec vue vallée — inoubliable.', es: 'Caminata cascadas perfecta. Té en la cima con vistas al valle — inolvidable.' }, avatar: '/images/woman.jpg' },
 
  { name: 'Mouna bK.',gender:'female', country: 'Morocco', rating: 5, text: { en: 'Full-day tour worth every dirham. Supports locals directly, you feel it.', fr: 'Journée complète vaut chaque dirham. Soutien direct aux locaux, on le sent.', es: 'Tour de día completo vale cada dirham. Apoya a locales directamente.' }, avatar: '/images/woman.jpg' },
];


