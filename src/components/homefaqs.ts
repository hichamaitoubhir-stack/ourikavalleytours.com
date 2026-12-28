
import type { FAQItem } from './FAQ';

export const HOME_FAQ_TITLES = {
  en: {
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know before booking your experience.',
  },
  fr: {
    title: 'Questions fréquentes',
    subtitle: 'Tout ce que vous devez savoir avant de réserver votre expérience.',
  },
  es: {
    title: 'Preguntas frecuentes',
    subtitle: 'Todo lo que necesitas saber antes de reservar tu experiencia.',
  },
};

export const HOME_FAQS: Record<'en' | 'fr' | 'es', FAQItem[]> = {
  en: [
    {
      question: 'What types of tours and experiences do you offer?',
      answer:
        'We offer private tours and experiences around Marrakech, the Ourika Valley, the Atlas Mountains, the Agafay Desert, and other destinations in Morocco.',
    },
    {
      question: 'Are your tours private or shared with other travellers?',
      answer:
        'All our tours and experiences are private. You enjoy your trip with your own group, without sharing it with other travellers.',
    },
    {
      question: 'Where do your tours start?',
      answer:
        'Most tours start with pickup in Marrakech. Pickup arrangements can vary depending on the experience and your accommodation.',
    },
    {
      question: 'How can I book a tour?',
      answer:
        'You can contact us directly on WhatsApp. Tell us which experience you are interested in, your preferred date, and the number of people.',
    },
    {
      question: 'Can tours be customized to our preferences?',
      answer:
        'Yes. We can discuss your interests and adapt the experience where possible to make your day more enjoyable.',
    },
  ],

  fr: [
    {
      question: 'Quels types d’excursions et d’expériences proposez-vous ?',
      answer:
        'Nous proposons des excursions et expériences privées autour de Marrakech, dans la vallée de l’Ourika, les montagnes de l’Atlas, le désert d’Agafay et d’autres destinations au Maroc.',
    },
    {
      question: 'Vos excursions sont-elles privées ou partagées ?',
      answer:
        'Toutes nos excursions et expériences sont privées. Vous profitez de votre sortie avec votre propre groupe, sans la partager avec d’autres voyageurs.',
    },
    {
      question: 'Où commencent vos excursions ?',
      answer:
        'La plupart des excursions commencent par une prise en charge à Marrakech. Les modalités dépendent de l’expérience et de votre hébergement.',
    },
    {
      question: 'Comment puis-je réserver une excursion ?',
      answer:
        'Vous pouvez nous contacter directement sur WhatsApp. Indiquez-nous l’expérience souhaitée, la date et le nombre de participants.',
    },
    {
      question: 'Peut-on personnaliser les excursions ?',
      answer:
        'Oui. Nous pouvons discuter de vos envies et adapter l’expérience dans la mesure du possible pour rendre votre journée encore plus agréable.',
    },
  ],

  es: [
    {
      question: '¿Qué tipos de excursiones y experiencias ofrecéis?',
      answer:
        'Ofrecemos excursiones y experiencias privadas por Marrakech, el valle de Ourika, las montañas del Atlas, el desierto de Agafay y otros destinos de Marruecos.',
    },
    {
      question: '¿Las excursiones son privadas o compartidas?',
      answer:
        'Todas nuestras excursiones y experiencias son privadas. Disfrutarás del viaje con tu propio grupo, sin compartirlo con otros viajeros.',
    },
    {
      question: '¿Dónde comienzan las excursiones?',
      answer:
        'La mayoría de las excursiones comienzan con la recogida en Marrakech. Los detalles dependen de la experiencia y de tu alojamiento.',
    },
    {
      question: '¿Cómo puedo reservar una excursión?',
      answer:
        'Puedes contactarnos directamente por WhatsApp. Dinos qué experiencia te interesa, la fecha preferida y cuántas personas sois.',
    },
    {
      question: '¿Se pueden personalizar las excursiones?',
      answer:
        'Sí. Podemos hablar sobre tus preferencias y adaptar la experiencia siempre que sea posible para que disfrutes aún más del día.',
    },
  ],
};
