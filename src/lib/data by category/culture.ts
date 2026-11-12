

import type { Experience } from '../data';

export const rugExperiences: Experience[] = [
  {
    id: 'traditional-rug-weaving',
    slug: 'traditional-berber-rug-weaving-experience',

    title: {
      en: 'Traditional Berber Rug Weaving Experience',
      fr: 'Expérience traditionnelle de tissage de tapis berbères',
      es: 'Experiencia tradicional de tejido de alfombras bereberes',
    },

    shortDesc: {
      en: 'Discover the art of Berber rug weaving with local women artisans in an authentic mountain village.',
      fr: 'Découvrez l’art du tissage des tapis berbères avec des artisanes locales dans un authentique village de montagne.',
      es: 'Descubre el arte de tejer alfombras bereberes con artesanas locales en un auténtico pueblo de montaña.',
    },

    longDesc: {
      en: 'Step inside a traditional Berber home in the beautiful Ourika Valley and discover a craft passed down through generations. Meet local women artisans who will introduce you to the fascinating world of Moroccan rug weaving. Learn about traditional patterns, natural colours, wool preparation and the meaning behind different Amazigh symbols. Watch the artisans work on their looms and try weaving yourself. This is more than a workshop; it is an opportunity to connect with local women, discover their culture and support traditional craftsmanship. Enjoy Moroccan mint tea and warm hospitality while discovering the stories behind these handmade rugs.',
      fr: 'Entrez dans une maison berbère traditionnelle dans la magnifique vallée de l’Ourika et découvrez un savoir-faire transmis de génération en génération. Rencontrez des artisanes locales qui vous feront découvrir l’univers fascinant du tissage des tapis marocains. Apprenez-en davantage sur les motifs traditionnels, les couleurs naturelles, la préparation de la laine et la signification des symboles amazighs. Observez les artisanes travailler sur leurs métiers à tisser et essayez vous-même. Plus qu’un atelier, c’est une occasion de rencontrer des femmes locales, de découvrir leur culture et de soutenir l’artisanat traditionnel. Profitez d’un thé à la menthe et d’un accueil chaleureux.',
      es: 'Entra en una casa bereber tradicional en el hermoso Valle de Ourika y descubre un oficio transmitido de generación en generación. Conoce a artesanas locales que te introducirán en el fascinante mundo del tejido de alfombras marroquíes. Aprende sobre los diseños tradicionales, los colores naturales, la preparación de la lana y el significado de los símbolos amazigh. Observa cómo trabajan las artesanas en sus telares y prueba a tejer tú mismo. Es mucho más que un taller: una oportunidad para conectar con mujeres locales, descubrir su cultura y apoyar la artesanía tradicional. Disfruta de un té a la menta y de una cálida bienvenida.',
    },

    category: 'cultural',
    duration: '2-3 hours',
    price: 35,
    difficulty: 'Easy',
    groupSize: '2-8 guests',

    image: '/images/agafay/rug.webp',

    gallery: [
      '/images/rug-weaving.jpg',
      '/images/berber-woman-weaving.jpg',
      '/images/traditional-loom.jpg',
      '/images/moroccan-rug.jpg',
      '/images/natural-wool.jpg',
      '/images/berber-house.jpg',
      '/images/ourika-valley.jpg',
    ],

    highlights: {
      en: [
        'Visit a traditional Berber family home',
        'Meet local women rug artisans',
        'Discover traditional Amazigh weaving techniques',
        'Learn about Berber symbols and patterns',
        'Discover natural wool and traditional colours',
        'Try weaving on a traditional loom',
        'Enjoy Moroccan mint tea and local hospitality',
        'Support local women and traditional craftsmanship',
      ],
      fr: [
        'Visite d’une maison familiale berbère traditionnelle',
        'Rencontre avec des artisanes locales',
        'Découverte des techniques traditionnelles de tissage amazigh',
        'Apprentissage des symboles et motifs berbères',
        'Découverte de la laine naturelle et des couleurs traditionnelles',
        'Essayez le tissage sur un métier traditionnel',
        'Dégustation de thé à la menthe marocain',
        'Soutien aux femmes locales et à l’artisanat traditionnel',
      ],
      es: [
        'Visita a una casa familiar bereber tradicional',
        'Conoce a mujeres artesanas locales',
        'Descubre las técnicas tradicionales de tejido amazigh',
        'Aprende sobre los símbolos y diseños bereberes',
        'Descubre la lana natural y los colores tradicionales',
        'Prueba a tejer en un telar tradicional',
        'Disfruta de un té marroquí a la menta',
        'Apoya a las mujeres locales y la artesanía tradicional',
      ],
    },

    itinerary: [
      {
        time: '10:00',
        title: {
          en: 'Welcome to a Berber Home',
          fr: 'Bienvenue dans une maison berbère',
          es: 'Bienvenida a una casa bereber',
        },
        desc: {
          en: 'Meet your local hosts and the women artisans. Discover the traditional home and enjoy a warm Moroccan welcome with mint tea.',
          fr: 'Rencontrez vos hôtes locaux et les artisanes. Découvrez la maison traditionnelle et profitez d’un accueil marocain autour d’un thé à la menthe.',
          es: 'Conoce a tus anfitriones locales y a las artesanas. Descubre la casa tradicional y disfruta de una cálida bienvenida con té a la menta.',
        },
      },
      {
        time: '10:30',
        title: {
          en: 'Discover the Art of Rug Weaving',
          fr: 'Découvrez l’art du tissage des tapis',
          es: 'Descubre el arte de tejer alfombras',
        },
        desc: {
          en: 'Learn how local women prepare wool, choose colours and create traditional Berber patterns. Discover the meaning behind the symbols and designs found in Moroccan rugs.',
          fr: 'Découvrez comment les femmes locales préparent la laine, choisissent les couleurs et créent des motifs berbères traditionnels. Apprenez la signification des symboles présents sur les tapis marocains.',
          es: 'Aprende cómo las mujeres locales preparan la lana, eligen los colores y crean diseños bereberes tradicionales. Descubre el significado de los símbolos que aparecen en las alfombras marroquíes.',
        },
      },
      {
        time: '11:15',
        title: {
          en: 'Try Weaving Yourself',
          fr: 'Essayez le tissage vous-même',
          es: 'Prueba a tejer tú mismo',
        },
        desc: {
          en: 'Take part in a hands-on weaving activity. With guidance from the artisans, try working with wool and a traditional loom.',
          fr: 'Participez à une activité pratique de tissage. Avec l’aide des artisanes, essayez de travailler la laine sur un métier à tisser traditionnel.',
          es: 'Participa en una actividad práctica de tejido. Con la ayuda de las artesanas, prueba a trabajar con lana y un telar tradicional.',
        },
      },
      {
        time: '12:00',
        title: {
          en: 'Tea, Stories & Local Culture',
          fr: 'Thé, histoires et culture locale',
          es: 'Té, historias y cultura local',
        },
        desc: {
          en: 'Relax with Moroccan mint tea, exchange stories with the women and learn more about their daily lives and the importance of rug weaving in Amazigh culture.',
          fr: 'Détendez-vous autour d’un thé à la menthe marocain, échangez avec les artisanes et découvrez leur quotidien ainsi que l’importance du tissage dans la culture amazighe.',
          es: 'Relájate con un té marroquí a la menta, comparte historias con las artesanas y descubre su vida cotidiana y la importancia del tejido en la cultura amazigh.',
        },
      },
    ],

    included: {
      en: [
        'Local women weaving artisans',
        'Hands-on weaving introduction',
        'Traditional materials for the workshop',
        'Moroccan mint tea',
        'Visit to a traditional Berber home',
      ],
      fr: [
        'Rencontre avec des artisanes locales',
        'Initiation pratique au tissage',
        'Matériel traditionnel pour l’atelier',
        'Thé à la menthe marocain',
        'Visite d’une maison berbère traditionnelle',
      ],
      es: [
        'Encuentro con artesanas locales',
        'Introducción práctica al tejido',
        'Materiales tradicionales para el taller',
        'Té marroquí a la menta',
        'Visita a una casa bereber tradicional',
      ],
    },

    notIncluded: {
      en: [
        'Transport from Marrakech',
        'Purchase of handmade rugs',
        'Personal expenses',
      ],
      fr: [
        'Transport depuis Marrakech',
        'Achat de tapis artisanaux',
        'Dépenses personnelles',
      ],
      es: [
        'Transporte desde Marrakech',
        'Compra de alfombras artesanales',
        'Gastos personales',
      ],
    },

    rating: 4.98,
    reviewsCount: 0,
    featured: true,
  },
];