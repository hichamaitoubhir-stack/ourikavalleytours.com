import { createContext } from 'react';

export type Lang = 'es' | 'en' | 'fr';

export const dict: Record<Lang, any> = {
  en: {
    nav: {
      home: 'Home',
      experiences: 'Experiences',
      half: 'Half-Day',
      full: 'Full-Day',
      about: 'About Us',
      gallery: 'Gallery',
      blog: 'Blog',
      contact: 'Contact',
    },

    hero: {
      badge: '40 min from Marrakech • Atlas Mountains ',
     title: 'Ourika Valley from Marrakesh,\nWhere the Atlas Breathes',
      subtitle: 'Authentic Berber experiences with the families who have shaped these terraces for centuries. No staged tours — just real kitchens, real trails, real welcome.',
      ctaPrimary: 'Explore Experiences',
      ctaSecondary: 'Watch Story',
      stats: [
        { k: '4.9/5', v: '2,400+ reviews' },
        { k: '100%', v: 'Local families' },
        { k: 'Since 2014', v: 'Community-led' },
      ],
    },

    headlines: {
      travel: 'Travel at your own pace.\nDiscover the best of Marrakech.',
      badge1: 'Ourika Valley excursions • Atlas Mountains hiking • Things to do near Marrakech',
      badge2: 'Average rating of 4.94/5 from over 2,400 travelers • ',
      experience: 'Authentic Amazigh Experiences',
      description: "Discover Morocco's authentic Amazigh (Berber) culture through traditional cooking, ancient mountain trails, homemade bread and unforgettable encounters with local families in the Ourika Valley and Atlas Mountains.",
    },

    // section 2
    //section3
    section3: {
      halfDay: {
        badge: 'Most booked experiences',
        title: 'Discover the OURIKA VALLEY TOURS ',
        subtitle: 'from Marrakech',
        description: '5 hours • 9:00 AM pickup • Village, waterfalls and lunch by the river. Ideal for short stays.',
        button: 'Explore Half-Day Tours',
      },

      fullDay: {
        badge: 'Complete Experience',
        title: 'Immerse Yourself in the Ourika Valley and Atlas Mountains ',
        subtitle: 'A Full-Day Experience',
        description: '8 hours • Hiking, farming, traditional bread-making, cooking, a cooperative visit and sunset tea. Our complete story.',
        button: 'Explore Full-Day Tours',
        titleSec: 'Authentic Travels, Real Stories',
      },
    },

    //section3
    section2: {
      badge: 'Berber • Amazigh Culture • Atlas & Desert Heritage',

      title: 'More than mountains and villages, there are breathtaking landscapes and a hospitality that touches the heart.',

      description: 'The Ourika Valley is more than a destination: it is a world of 32 villages, ancestral terraces and over 3,000 years of Amazigh culture. Here, traditions remain alive, from handmade bread to the flavours and knowledge passed down by local families. We are not simply tour operators; we are neighbours who proudly share our land and our way of life.',

      features: [
        {
          title: 'Authentic Homes',
          description: 'No houses staged for tourists. Just tea in the living room and children playing around you.',
        },
        {
          title: 'Tradition & Natural Rhythms',
          description: 'What is grown, harvested and cooked depends on the season: olives in November, barley in May.',
        },
        {
          title: 'Hands in the Dough',
          description: 'You knead, flip the bread and might even burn your fingers. That is exactly what makes it authentic!',
        },
        {
          title: 'Stories of Water',
          description: 'Discover the 12th-century irrigation system that still brings life to the agricultural terraces.',
        },
      ],
    },

    common: {
      bookNow: 'Book Now',
      viewAll: 'View All Experiences',
      from: 'from',
      perPerson: '/group',
      duration: 'Duration',
      group: 'Group',
      diff: 'Level',
      rating: 'Rating',
      included: 'Included',
      notIncluded: 'Not included',
      itinerary: 'Itinerary',
      highlights: 'Highlights',
      secure: 'Secure payment',
      whatsapp: 'WhatsApp',
      needHelp: 'Need help choosing?',
      freeCancel: 'Free cancellation 24h before',
      instantConf: 'Instant confirmation',
    },

    booking: {
      title: 'Check Availability',
      date: 'Date',
      guests: 'Guests',
      name: 'Full name',
      email: 'Email',
      message: 'Message (allergies, pickup)',
      pay: 'Pay now & confirm',
      payLater: 'Reserve & pay on site',
      wa: 'Ask on WhatsApp first',
    },

  footer: {
  tagline: 'Community-led tourism in the Atlas Mountains and Desert. Every booking directly supports local families.',
  secureDirect: 'Secure & Direct',
  links: 'Explore',
  contact: 'Contact',

  experiences: 'Experiences',
  halfDayTours: 'Half-Day Tours',
  fullDayTours: 'Full-Day Tours',
  blog: 'Travel Journal',
  gallery: 'Gallery',

  destination: 'Sahara Desert, Ourika valley & Atlas Mountains',
  location: 'From Marrakech',
  phone: '+212 6 06 12 50 22',
  email: 'booking@ourikavalley.com',

  paymentInfo: 'Payments processed securely through Stripe and PayPal. Free cancellation up to 24 hours before your experience. 100% of profits go directly to local families, with no intermediaries.',

  legal: '© 2026 Ourika Valley Tours.',
},
   fullDayPage: {
  badge: 'Full-day tours • 8 hours • Authentic Immersion • All meals',
  title: 'One day to discover it all: hike, farm, bake and cook.',
  description: 'Our most complete experience: 2 hours of hiking, agricultural activities, traditional bread-making in a tabouna oven, lunch with a cooking class, a visit to a cooperative, and mint tea at sunset overlooking the terraces. 100% of the income goes directly to local families.',
},
  saharaPage: {
    badge: 'Excursions • 8 h to 72 h • Authentic Immersion • Meals and transport included',
    title: 'Desert excursions: half-day, full-day and 3 days',
    description: 'Discover the magic of the Sahara, its golden dunes and the authentic essence of Morocco with our unforgettable desert excursions.',
},
  halfDaypage: {
  badge: 'Half-Day Excursions • 4–5 h • Pickup in Marrakech',
  title: 'Half a day, big emotions. Ideal if you’re short on time.',
  description: 'Leave Marrakech at 9:00 AM and return at 2:00 PM. Ideal for families and first-time visitors: a Berber home, Setti Fatma waterfalls, tagine by the river and a women’s cooperative.',
},
  fullHalf:{
    button1 :'Half-Day from Marrakech',
    button2:'Full-Day Immersion'
  },
  map : {
  badge:'Pickup from Marrakech included on all tours and experiences.',
  title : 'Come for the mountains, stay for the culture.',
  description : 'Direct transport or Marrakech pickup included. Small groups, instant booking, and 100% free cancellation up to 24 hours prior.',
  btn1 : 'Chat on WhatsApp — 2-min response',
  btn2 : 'Send us a message',
  btn3:'Open google maps'
},
contact: {
  badge: 'Contact • We usually reply within 5 minutes • WhatsApp preferred',
  title: 'Salam! How can we help you discover Morocco?',
  phoneTitle: 'WhatsApp / Phone',
  whatsappBtn: 'Message us now',
  emailTitle: 'Email',
  emailInfo: 'We reply within 1 minute, from 8:00 AM to 9:00 PM (Morocco time)',
  successTitle: 'Message sent! Shukran!',
  successText: 'We’ll get back to you very soon by email or WhatsApp.',
  formTitle: 'Send us a message',
  name: 'Full name',
  people: 'Number of people',
  email: 'Email address',
  date: 'Preferred date',
  message: 'Tell us what you would like to do: cooking, hiking, village visit, waterfalls...',
  submit: 'Send message',
  whatsappLink: 'Or message us on WhatsApp',
  privacy: 'Your information is protected. We do not send spam or share your email address. We will inform you about the free cancellation conditions.',
  whatsappMessage: 'Hello, Atlas team. I have a question about your experiences.',
  planMessage :'Tell us a little about your plans. Well help you organize your Moroccan experience.'
},
experiencesPage: {
  badge: '20+ Experiences • Direct Booking • No Middlemen',
  title: 'All experiences, created together with local families.',
  filters: {
    all: 'All',
    'half-day': 'Half-Day',
    'full-day': 'Full-Day',
    cultural: 'Cultural',
    nature: 'Nature',
    'Sahara-Desert': 'Sahara Desert',
  },
  seoTitle: 'SEO keywords:',
  seoText: 'Ourika Valley tours,Atlas tours , Desert tours , things to do near Marrakech, Ourika cooking classes, Atlas Mountains hiking, authentic Berber experiences — all naturally included because that’s what we are.',
  recommendationBtn: 'Ask for a local recommendation',
  whatsappMessage: 'Hi! Which experience do you recommend for 2 days in Ourika?',
},
formehead:{
  span:'Your adventure starts here',
  title:'Book this experience',
  para:'Secure checkout via Stripe • Instant confirmation • No hidden fees'
}
  },

  fr: {
    nav: {
      home: 'Accueil',
      experiences: 'Expériences',
      half: 'Demi-journée',
      full: 'Journée ',
      about: 'À propos',
      gallery: 'Galerie',
      blog: 'Journal',
      contact: 'Contact',

    },

    hero: {
      badge: 'À 40 min de Marrakech • Haut Atlas',
      title: 'Vallée d’Ourika depuis Marrakech,\nLà où l’Atlas Respire',
      subtitle: 'Expériences berbères authentiques avec les familles qui façonnent ces terrasses depuis des siècles. Pas de folklore — de vraies cuisines, vrais sentiers.',
      ctaPrimary: 'Voir les expériences',
      ctaSecondary: 'Voir la vidéo',
      stats: [
        { k: '4.9/5', v: '2400+ avis' },
        { k: '100%', v: 'Familles locales' },
        { k: 'Depuis 2014', v: 'Communautaire' },
      ],
    },

    headlines: {
      travel: 'Voyagez sans vous presser,\n créez de vraies rencontres.',
      badge1: 'Excursions dans la vallée de l’Ourika • Randonnée dans le Haut Atlas • Activités près de Marrakech',
      badge2: 'Note moyenne de 4,94/5 sur plus de 2 400 voyageurs • ',
      experience: 'Expériences amazighes authentiques',
      description: 'Découvrez la culture amazighe (berbère) authentique du Maroc à travers la cuisine traditionnelle, les anciens sentiers de montagne, le pain fait maison et des rencontres inoubliables avec les familles locales de la vallée de l’Ourika et du Haut Atlas.',
    },

    // section 2
    section2: {
      badge: 'Culture berbère • Amazighe • Patrimoine de l’Atlas et du désert',

      title: 'Bien plus que des montagnes et des villages : des paysages à couper le souffle et une hospitalité qui touche le cœur.',

      description: 'La vallée de l’Ourika est bien plus qu’une destination : c’est un monde de 32 villages, de terrasses ancestrales et de plus de 3 000 ans de culture amazighe. Ici, les traditions restent vivantes, du pain fait maison aux saveurs et aux savoir-faire transmis par les familles locales. Nous ne sommes pas de simples tour-opérateurs ; nous sommes des habitants qui partagent fièrement leur terre et leur mode de vie.',

      features: [
        {
          title: 'Des maisons authentiques',
          description: 'Pas de maisons mises en scène pour les touristes. Simplement du thé dans le salon et des enfants qui jouent autour de vous.',
        },
        {
          title: 'Traditions et rythme naturel',
          description: 'Ce qui est cultivé, récolté et cuisiné dépend des saisons : les olives en novembre, l’orge en mai.',
        },
        {
          title: 'Les mains dans la pâte',
          description: 'Vous pétrissez, retournez le pain et vous risquez même de vous brûler les doigts. C’est ça, l’authenticité !',
        },
        {
          title: 'Les histoires de l’eau',
          description: 'Découvrez le système d’irrigation du XIIe siècle qui donne encore vie aux terrasses agricoles.',
        },
      ],
    },

    //section 2
    //sectio3
    section3: {
      halfDay: {
        badge: 'Le plus réservé',
        title: 'Découvrez l’Atlas et le désert',
        subtitle: 'au départ de Marrakech',
        description: '5 heures • Prise en charge à 9 h • Village, cascades et déjeuner au bord de la rivière. Idéal pour les courts séjours.',
        button: 'Découvrir les excursions d’une demi-journée',
      },

      fullDay: {
        badge: 'Expérience complète',
        title: 'Plongez au cœur de l’Atlas et du désert',
        subtitle: 'Une expérience d’une journée complète',
        description: '8 heures • Randonnée, agriculture, préparation du pain traditionnel, cuisine, visite d’une coopérative et thé au coucher du soleil. Toute notre histoire en une journée.',
        button: 'Découvrir les excursions d’une journée complète',
        titleSec: 'Voyages authentiques, histoires vraies',
      },
    },

    common: {
      bookNow: 'Réserver',
      viewAll: 'Toutes les expériences',
      from: 'dès',
      perPerson: '/groupe',
      duration: 'Durée',
      group: 'Groupe',
      diff: 'Niveau',
      rating: 'Note',
      included: 'Inclus',
      notIncluded: 'Non inclus',
      itinerary: 'Programme',
      highlights: 'Points forts',
      secure: 'Paiement sécurisé',
      whatsapp: 'WhatsApp',
      needHelp: 'Besoin d’aide ?',
      freeCancel: 'Annulation gratuite 24h avant',
      instantConf: 'Confirmation instantanée',
    },

    booking: {
      title: 'Vérifier dispo',
      date: 'Date',
      guests: 'Invités',
      name: 'Nom complet',
      email: 'Email',
      message: 'Message (allergies, ramassage)',
      pay: 'Payer & confirmer',
      payLater: 'Réserver & payer sur place',
      wa: 'Demander sur WhatsApp',
    },

   footer: {
  tagline: 'Un tourisme communautaire au cœur des montagnes de l’Atlas et du désert. Chaque réservation soutient directement les familles locales.',
  secureDirect: 'Sécurisé & Direct',
  links: 'Explorer',
  contact: 'Contact',

  experiences: 'Expériences',
  halfDayTours: 'Excursions d’une demi-journée',
  fullDayTours: 'Excursions d’une journée',
  blog: 'Carnet de voyage',
  gallery: 'Galerie',

  destination: 'Désert du Sahara, Ourika Valley  & Montagnes de l’Atlas',
  location: 'Au départ de Marrakech',
  phone: '+212 6 06 12 50 22',
  email: 'booking@ourikavalley.com',

  paymentInfo: 'Paiements sécurisés via Stripe et PayPal. Annulation gratuite jusqu’à 24 heures avant l’expérience. 100 % des bénéfices sont directement reversés aux familles locales, sans intermédiaires.',

  legal: '© 2026 Ourika Valley Tours.. Créé au cœur de l’Atlas.',
},
   fullDayPage: {
        badge: 'Excursions à la journée • 8 heures • Immersion authentique • Tous les repas',
        title: 'Une journée pour tout découvrir randonnée, agriculture et cuisine.',
        description: 'Notre expérience la plus complète : 2 heures de randonnée, des activités agricoles, la préparation du pain traditionnel dans un four tabouna, un déjeuner avec un cours de cuisine, la visite d’une coopérative et un thé à la menthe au coucher du soleil avec vue sur les terrasses. 100 % des revenus sont directement reversés aux familles locales.',
},
    saharaPage: {
      badge: 'Excursions • 8 h à 72 h • Immersion authentique • Repas et transport inclus',
      title: 'Excursions dans le désert : demi-journée, journée complète et 3 jours',
      description: 'Découvrez la magie du Sahara, ses dunes dorées et l’essence authentique du Maroc lors de nos inoubliables excursions dans le désert.',
},
    halfDaypage: {
      badge: 'Excursions d’une demi-journée • 4–5 h • Prise en charge à Marrakech',
      title: 'Une demi-journée, de grandes émotions. Idéal si vous avez peu de temps.',
      description: 'Partez de Marrakech à 9 h et revenez à 14 h. Idéal pour les familles et les visiteurs qui découvrent la région : maison berbère, cascades de Setti Fatma, tajine au bord de la rivière et coopérative de femmes.',
    },
    fullHalf: {
    button1: 'Demi-journée au départ de Marrakech',
    button2: 'Immersion d’une journée complète',
},
map : {
  badge :'Prise en charge à Marrakech incluse sur tous les circuits et expériences',
  
  title : 'Venez pour la montagne, restez pour les rencontres.',
  description : 'Départ direct avec votre véhicule ou prise en charge à Marrakech. Groupes réduits, confirmation immédiate et annulation gratuite jusqu\'à 24h avant.',
  btn1 : 'Contactez-nous sur WhatsApp (réponse en 2 min)',
  btn2 : 'Envoyez-nous un message',
  btn3:'Voir google maps'
},
contact: {
  badge: 'Contact • Nous répondons généralement en 5 minutes • Nous privilégions WhatsApp',
  title: 'Salam ! Comment pouvons-nous vous aider à découvrir le Maroc ?',
  phoneTitle: 'WhatsApp / Téléphone',
  whatsappBtn: 'Écrivez-nous maintenant',
  emailTitle: 'E-mail ',
  emailInfo: 'Nous répondons sous 1 minute, de 8 h à 21 h (heure du Maroc)',
  successTitle: 'Message envoyé ! Shukran !',
  successText: 'Nous vous répondrons très bientôt par e-mail ou WhatsApp.',
  formTitle: 'Envoyez-nous un message',
  name: 'Nom complet',
  people: 'Nombre de personnes',
  email: 'Adresse e-mail',
  date: 'Date souhaitée',
  message: 'Dites-nous ce que vous aimeriez faire : cuisine, randonnée, visite d’un village, cascades...',
  submit: 'Envoyer le message',
  whatsappLink: 'Ou écrivez-nous sur WhatsApp',
  privacy: 'Vos données sont protégées. Nous n’envoyons pas de spam et ne partageons pas votre adresse e-mail. Nous vous informerons des conditions d’annulation gratuite.',
  whatsappMessage: 'Bonjour, équipe Atlas. J’ai une question concernant vos expériences.',
planMessage: "Parlez-nous un peu de vos projets. Nous vous aiderons à organiser votre expérience au Maroc."},
experiencesPage: {
  badge: 'Plus de 20 expériences • Réservation directe • Sans intermédiaires',
  title: 'Toutes nos expériences, créées avec les familles locales.',
  filters: {
    all: 'Toutes',
    'half-day': 'Demi-journée',
    'full-day': 'Journée complète',
    cultural: 'Culture',
    nature: 'Nature',
    'Sahara-Desert': 'Désert du Sahara',
  },
  seoTitle: 'Mots-clés SEO :',
  seoText: 'Excursions dans la vallée de l’Ourika, activités près de Marrakech, cours de cuisine à Ourika, randonnée dans les montagnes de l’Atlas, expériences berbères authentiques — tout est naturellement inclus, car c’est ce que nous sommes.',
  recommendationBtn: 'Demander une recommandation locale',
  whatsappMessage: 'Bonjour ! Quelle expérience me recommandez-vous pour 2 jours à Ourika ?',
},
formehead: {
  span: 'Votre aventure commence ici',
  title: 'Réservez cette expérience',
  para: 'Paiement sécurisé avec Stripe • Confirmation immédiate • Aucun frais caché'
}
  },

  es: {
    nav: {
      home: 'Inicio',
      experiences: 'Experiencias',
      half: 'Medio día',
      full: 'Día completo',
      about: 'Nosotros',
      gallery: 'Galería',
      blog: 'Blog',
      contact: 'Contacto',
    },

    hero: {
      badge: 'Aventura entre montañas y desierto • Marruecos',
      title: 'Valle de Ourika desde Marrakech,\nDonde el Atlas Respira',
      subtitle: 'Experiencias bereberes auténticas con las familias que han dado forma a estas terrazas durante siglos. Sin montajes — cocinas reales, senderos reales.',
      ctaPrimary: 'Ver experiencias',
      ctaSecondary: 'Ver historia',
      stats: [
        { k: '4.9/5', v: '2400+ reseñas' },
        { k: '100%', v: 'Familias locales' },
        { k: 'Desde 2014', v: 'Comunitario' },
      ],
    },

    headlines: {
      travel: 'Viaja sin prisas, \ncrea conexiones reales.',
      badge1: 'Excursiones al valle de Ourika • Senderismo en las montañas del Atlas • Qué hacer cerca de Marrakech',
      badge2: 'Valoración media de 4,94/5 entre más de 2.400 viajeros •',
      experience: 'Experiencias amazighes auténticas',
      description: 'Descubre la auténtica cultura amazigh (bereber) de Marruecos a través de la cocina tradicional, antiguos senderos de montaña, pan casero y encuentros inolvidables con familias locales en el valle de Ourika y las montañas del Atlas.',
    },

    // section 2
    section2: {
      badge: 'Cultura Bereber • Amazigh • Patrimonio del Atlas y desierto',

      title: 'No son solo montañas y pueblos, son paisajes que enamoran y una hospitalidad que se siente en el corazón.',

      description: 'El valle de Ourika no es solo un destino: es un mundo de 32 pueblos, terrazas ancestrales y más de 3.000 años de cultura amazigh. Aquí, las tradiciones siguen vivas, desde el pan artesanal hasta los sabores y saberes de las familias locales. No somos simples operadores turísticos; somos vecinos que compartimos con orgullo nuestra tierra y nuestra forma de vivir.',

      features: [
        {
          title: 'Hogares auténticos',
          description: 'Sin casas preparadas para turistas. Té en el salón y niños jugando a tu alrededor.',
        },
        {
          title: 'Tradición y ritmo natural',
          description: 'Lo que se cosecha, recoge y cocina depende de la temporada: aceitunas en noviembre, cebada en mayo.',
        },
        {
          title: 'Manos a la masa',
          description: 'Amasas, volteas y hasta te quemas los dedos. ¡De eso se trata!',
        },
        {
          title: 'Historias del agua',
          description: 'Descubre el sistema de riego del siglo XII que todavía da vida a las terrazas agrícolas.',
        },
      ],
    },

    //section 2
    //section3
    section3: {
      halfDay: {
        badge: 'La más reservada',
        title: 'Descubre el Atlas y el desierto',
        subtitle: 'desde Marrakech',
        description: '5 horas • Recogida a las 9:00 • Pueblo, cascadas y almuerzo junto al río. Ideal para estancias cortas.',
        button: 'Explorar excursiones de medio día',
      },

      fullDay: {
        badge: 'Experiencia completa',
        title: 'Sumérgete en el Atlas y el desierto',
        subtitle: 'Una experiencia de día completo',
        description: '8 horas • Senderismo, agricultura, elaboración de pan tradicional, cocina, visita a una cooperativa y té al atardecer. Nuestra historia completa.',
        button: 'Explorar excursiones de día completo',
        titleSec: 'Viajes auténticos,Historias Reales',
      },
    },

    common: {
      bookNow: 'Reservar',
      viewAll: 'Ver todo',
      from: 'desde',
      perPerson: '/grupo',
      duration: 'Duración',
      group: 'Grupo',
      diff: 'Nivel',
      rating: 'Valoración',
      included: 'Incluido',
      notIncluded: 'No incluido',
      itinerary: 'Itinerario',
      highlights: 'Destacado',
      secure: 'Pago seguro',
      whatsapp: 'WhatsApp',
      needHelp: '¿Necesitas ayuda?',
      freeCancel: 'Cancelación gratis 24h antes',
      instantConf: 'Confirmación instantánea',
    },

    booking: {
      title: 'Ver disponibilidad',
      date: 'Fecha',
      guests: 'Personas',
      name: 'Nombre completo',
      email: 'Email',
      message: 'Mensaje (alergias, recogida)',
      pay: 'Pagar y confirmar',
      payLater: 'Reservar y pagar allí',
      wa: 'Preguntar por WhatsApp',
    },

   footer: {
  tagline: 'Turismo comunitario en las montañas del Atlas y el desierto. Cada reserva apoya directamente a las familias locales.',
  secureDirect: 'Seguro y Directo',
  links: 'Explorar',
  contact: 'Contacto',

  experiences: 'Experiencias',
  halfDayTours: 'Excursiones de medio día',
  fullDayTours: 'Excursiones de día completo',
  blog: 'Diario de viaje',
  gallery: 'Galería',

  destination: 'Desierto del Sáhara y Montañas del Atlas',
  location: 'Desde Marrakech',
  phone: '+212 6 06 12 50 22',
  email: 'booking@ourikavalley.com',
 

  paymentInfo: 'Pagos procesados de forma segura a través de Stripe y PayPal. Cancelación gratuita hasta 24 horas antes de la experiencia. El 100 % de los beneficios se destina directamente a las familias locales, sin intermediarios.',

  legal: '© 2026 Ourika Valley Tours.. Creado en el corazón del Atlas.',
},
    fullDayPage: {
      badge: 'Excursiones de día completo • 8 horas • Inmersión auténtica • Todas las comidas',
      title: 'Un día para descubrirlo todo: senderismo, agricultura, pan y cocina.',
      description: 'Nuestra experiencia más completa: 2 horas de senderismo, actividades agrícolas, elaboración de pan tradicional en un horno de tabouna, almuerzo con una clase de cocina, visita a una cooperativa y té a la menta al atardecer con vistas a las terrazas. El 100 % de los ingresos se destina directamente a las familias locales.',
},
    saharaPage :{
      badge :'Excursiones • 8 h a 72 h • Inmersión auténtica • Comidas y transporte incluidos',
      title :'Excursiones al desiertomedio día, día completo y 3 días',
      description :'Descubre la magia del Sáhara, sus dunas doradas y la auténtica esencia de Marruecos con nuestras inolvidables excursiones por el desierto.',
},
  halfDaypage :{
    badge: 'Excursiones de medio día • 4-5 h • Recogida en Marrakech',
    title: 'Medio día, grandes emociones.Ideal si tienes poco tiempo.',
    description:'Sal de Marrakech a las 9:00 y regresa a las 14:00. Ideal para familias y quienes visitan la zona por primera vez: casa bereber, cascadas de Setti Fatma, tajín junto al río y cooperativa de mujeres',
  },
  fullHalf: {
  button1: 'Medio día desde Marrakech',
  button2: 'Inmersión de día completo',
},
map : {
  badge:'Recogida en Marrakech incluida en todos los tours y experiencias.',
  title :'Ven por las montañas,quédate por su gente.',
  description :'Salida directa con transporte propio o recogida en Marrakech. Grupos reducidos, confirmación inmediata y cancelación gratuita hasta 24 horas antes.',
  btn1 :'Hablar por Whatsapp , respondemos en 2 minutos',
  btn2:'Envianos un mensaje',
  btn3:'abrir google mapa'
},
contact: {
  badge: 'Contacto • Respondemos normalmente en 5 minutos • Preferimos WhatsApp',
  title: '¡Salam! ¿Cómo podemos ayudarte a descubrir Marruecos?',
  phoneTitle: 'WhatsApp / Teléfono',
  whatsappBtn: 'Escríbenos ahora',
  emailTitle: 'Correo electrónico',
  emailInfo: 'Respondemos en un plazo de 1 minuto, de 8:00 a 21:00 (hora de Marruecos)',
  successTitle: '¡Mensaje enviado! ¡Shukran!',
  successText: 'Te responderemos muy pronto por correo electrónico o WhatsApp.',
  formTitle: 'Envíanos un mensaje',
  name: 'Nombre completo',
  people: 'Número de personas',
  email: 'Correo electrónico',
  date: 'Fecha deseada',
  message: 'Cuéntanos qué te gustaría hacer: cocina, senderismo, visita a un pueblo, cascadas...',
  submit: 'Enviar mensaje',
  whatsappLink: 'O escríbenos por WhatsApp',
  privacy: 'Tus datos están protegidos. No enviamos spam ni compartimos tu correo electrónico. Te informaremos sobre las condiciones de cancelación gratuita.',
  whatsappMessage: 'Hola, equipo de Atlas. Tengo una pregunta sobre las experiencias.',
  planMessage: "Cuéntanos un poco sobre tus planes. Te ayudaremos a organizar tu experiencia en Marruecos."
},
experiencesPage: {
  badge: 'Más de 20 experiencias • Reservas directas • Sin intermediarios',
  title: 'Todas las experiencias, creadas junto a familias locales.',
  filters: {
    all: 'Todas',
    'half-day': 'Medio día',
    'full-day': 'Día completo',
    cultural: 'Cultural',
    nature: 'Naturaleza',
    'Sahara-Desert': 'Desierto del Sáhara',
  },
  seoTitle: 'Palabras clave SEO:',
  seoText: 'Tours por el valle de Ourika, cosas que hacer cerca de Marrakech, clases de cocina en Ourika, senderismo en las montañas del Atlas, experiencias bereberes auténticas — todo está incluido de forma natural porque eso es lo que somos.',
  recommendationBtn: 'Pedir una recomendación local',
  whatsappMessage: '¡Hola! ¿Qué experiencia me recomiendas para 2 días en Ourika?',
},
formehead: {
  span: 'Tu aventura comienza aquí',
  title: 'Reserva esta experiencia',
  para: 'Pago seguro con Stripe • Confirmación inmediata • Sin cargos ocultos'
}
  
},
};

export const LangContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: any;
}>({
  lang: 'en',
  setLang: () => {},
  t: dict.en,
});