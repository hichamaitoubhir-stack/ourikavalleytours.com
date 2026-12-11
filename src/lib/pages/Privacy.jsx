
import { useContext } from "react";
import { LangContext } from "../i18n";

const translations = {
  en: {
    title: "Privacy Policy",
    updated: "Last updated: December 2026",
    sections: [
      ["1. Information We Collect", "We may collect your name, email address, phone number, and other information you voluntarily provide when contacting us or making a booking."],
      ["2. How We Use Your Information", "We use your information to manage reservations, confirm activities, respond to enquiries, communicate with you about your booking, and improve our services."],
      ["3. Payments", "If payments are processed through external payment providers, their own privacy policies and terms apply. We do not store complete bank card details on our website."],
      ["4. Data Protection and Sharing", "We do not sell your personal information. We only share information when necessary to organize your booking, provide the requested services, or comply with legal obligations."],
      ["5. Your Rights", "You may request access to, correction of, or deletion of your personal information, subject to applicable data protection laws."],
      ["6. Cookies and Analytics", "Our website may use cookies and analytics tools to understand website traffic, improve performance, and enhance your browsing experience."],
      ["7. Contact", "For questions or requests concerning your personal information, please contact us using the contact details provided on our website."]
    ]
  },

  fr: {
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour : décembre 2026",
    sections: [
      ["1. Informations collectées", "Nous pouvons collecter votre nom, votre adresse e-mail, votre numéro de téléphone et les autres informations que vous nous communiquez volontairement lorsque vous nous contactez ou effectuez une réservation."],
      ["2. Utilisation de vos informations", "Nous utilisons vos informations pour gérer les réservations, confirmer les activités, répondre à vos demandes, communiquer avec vous au sujet de votre réservation et améliorer nos services."],
      ["3. Paiements", "Si les paiements sont traités par des prestataires externes, leurs propres politiques de confidentialité et conditions s'appliquent. Nous ne stockons pas les informations complètes de votre carte bancaire sur notre site."],
      ["4. Protection et partage des données", "Nous ne vendons pas vos données personnelles. Nous partageons uniquement les informations nécessaires à l'organisation de votre réservation, à la fourniture des services demandés ou au respect de nos obligations légales."],
      ["5. Vos droits", "Vous pouvez demander l'accès à vos données personnelles, leur rectification ou leur suppression, conformément à la législation applicable en matière de protection des données."],
      ["6. Cookies et statistiques", "Notre site peut utiliser des cookies et des outils d'analyse afin de comprendre le trafic, d'améliorer les performances et de faciliter votre navigation."],
      ["7. Contact", "Pour toute question ou demande concernant vos données personnelles, veuillez nous contacter à l'aide des coordonnées indiquées sur notre site web."]
    ]
  },

  es: {
    title: "Política de privacidad",
    updated: "Última actualización: diciembre de 2026",
    sections: [
      ["1. Información que recopilamos", "Podemos recopilar tu nombre, correo electrónico, número de teléfono y otra información que nos facilites voluntariamente cuando nos contactes o realices una reserva."],
      ["2. Uso de la información", "Utilizamos tus datos para gestionar reservas, confirmar actividades, responder a consultas, comunicarnos contigo sobre tu reserva y mejorar nuestros servicios."],
      ["3. Pagos", "Si los pagos se procesan a través de proveedores externos, se aplicarán sus propias políticas de privacidad y condiciones. No almacenamos los datos completos de tu tarjeta bancaria en nuestro sitio web."],
      ["4. Protección y comunicación de datos", "No vendemos tus datos personales. Solo compartimos la información necesaria para organizar tu reserva, prestar los servicios solicitados o cumplir con nuestras obligaciones legales."],
      ["5. Tus derechos", "Puedes solicitar el acceso, la rectificación o la eliminación de tus datos personales, de acuerdo con la legislación aplicable en materia de protección de datos."],
      ["6. Cookies y análisis", "Nuestro sitio web puede utilizar cookies y herramientas de análisis para comprender el tráfico, mejorar el rendimiento y facilitar tu experiencia de navegación."],
      ["7. Contacto", "Para cualquier consulta o solicitud relacionada con tus datos personales, puedes contactarnos a través de los datos de contacto indicados en nuestro sitio web."]
    ]
  }
};

export default function Privacy() {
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
