
import { useContext } from "react";
import { LangContext } from "../i18n";

const translations = {
  en: {
    title: "Terms & Conditions",
    updated: "Last updated: December 2026",
    sections: [
      [
        "1. Reservations",
        "All reservations are subject to availability. Confirmation will be sent once we have received and reviewed your booking request."
      ],
      [
        "2. Prices and Payments",
        "Prices are displayed in the currency indicated on the website. Additional services, such as transportation and meals, may incur extra charges if they are not included in the experience."
      ],
      [
        "3. Cancellations",
        "Cancellation conditions are specified for each experience. Where free cancellation up to 24 hours before the activity is offered, this condition will apply to the relevant reservation."
      ],
      [
        "4. Changes to Activities",
        "Routes and activities may be modified due to weather conditions, safety considerations, or unforeseen circumstances. We will make reasonable efforts to inform participants of any changes."
      ],
      [
        "5. Participant Responsibilities",
        "Participants must follow the host's instructions, respect local customs, and act responsibly throughout the activities. Participants should also inform us in advance of any relevant requirements or limitations."
      ],
      [
        "6. Contact",
        "For any questions regarding a reservation, you can contact us through WhatsApp or the email address provided on our website."
      ]
    ]
  },

  fr: {
    title: "Conditions générales",
    updated: "Dernière mise à jour : décembre 2026",
    sections: [
      [
        "1. Réservations",
        "Toutes les réservations sont soumises à disponibilité. Une confirmation vous sera envoyée après réception et vérification de votre demande de réservation."
      ],
      [
        "2. Prix et paiements",
        "Les prix sont affichés dans la devise indiquée sur le site web. Les services supplémentaires, tels que le transport et les repas, peuvent entraîner des frais supplémentaires s'ils ne sont pas inclus dans l'expérience."
      ],
      [
        "3. Annulations",
        "Les conditions d'annulation sont précisées pour chaque expérience. Lorsqu'une annulation gratuite jusqu'à 24 heures avant l'activité est proposée, cette condition s'applique à la réservation concernée."
      ],
      [
        "4. Modifications des activités",
        "Les itinéraires et les activités peuvent être modifiés en raison des conditions météorologiques, de considérations de sécurité ou de circonstances imprévues. Nous ferons notre possible pour informer les participants de tout changement."
      ],
      [
        "5. Responsabilités des participants",
        "Les participants doivent suivre les instructions de l'hôte, respecter les coutumes locales et adopter un comportement responsable pendant les activités. Ils doivent également nous informer à l'avance de toute exigence ou limitation particulière."
      ],
      [
        "6. Contact",
        "Pour toute question concernant une réservation, vous pouvez nous contacter via WhatsApp ou à l'adresse e-mail indiquée sur notre site web."
      ]
    ]
  },

  es: {
    title: "Términos y condiciones",
    updated: "Última actualización: diciembre de 2026",
    sections: [
      [
        "1. Reservas",
        "Todas las reservas están sujetas a disponibilidad. La confirmación se enviará una vez que hayamos recibido y revisado tu solicitud."
      ],
      [
        "2. Precios y pagos",
        "Los precios se muestran en la moneda indicada en el sitio web. Los servicios adicionales, como el transporte y las comidas, pueden tener un coste extra si no están incluidos en la experiencia."
      ],
      [
        "3. Cancelaciones",
        "Las condiciones de cancelación se indican en cada experiencia. Cuando se ofrece cancelación gratuita hasta 24 horas antes de la actividad, se aplicará dicha condición a la reserva correspondiente."
      ],
      [
        "4. Cambios en las actividades",
        "Las rutas y actividades pueden modificarse debido a las condiciones meteorológicas, la seguridad o circunstancias imprevistas. Haremos todo lo posible para informar a los participantes de cualquier cambio."
      ],
      [
        "5. Responsabilidades de los participantes",
        "Los participantes deben seguir las indicaciones del anfitrión, respetar las costumbres locales y actuar con responsabilidad durante las actividades. También deben informarnos con antelación de cualquier necesidad o limitación relevante."
      ],
      [
        "6. Contacto",
        "Para cualquier consulta relacionada con una reserva, puedes contactarnos a través de WhatsApp o del correo electrónico indicado en nuestro sitio web."
      ]
    ]
  }
};

export default function Terms() {
  const { lang } = useContext(LangContext);
  const content = translations[lang] || translations.en;

  return (
    <main className="max-w-[900px] mx-auto px-6 py-16 text-[#1A3A2F]">
      <h1 className="font-display text-4xl font-bold mb-4">
        {content.title}
      </h1>

      <p className="text-sm text-gray-500 mb-10">
        {content.updated}
      </p>

      <div className="space-y-8 leading-relaxed">
        {content.sections.map(([heading, text], index) => (
          <section key={index}>
            <h2 className="text-xl font-bold mb-2">
              {heading}
            </h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
