
import { useContext } from "react";
import { LangContext } from "../i18n";

const translations = {
  en: {
    title: "Legal Notice",
    updated: "Last updated: December 2026",
    sections: [
      [
        "1. Website Information",
        "This website presents the experiences, excursions, and cultural activities offered under the name OURIKA VALLEY TOURS  in Morocco."
      ],
      [
        "2. Website Operator",
        <>
          Trade name: OURIKA VALLEY TOURS<br />
          Responsible person: Hicham<br />
          Location: Ourika Valley, Morocco<br />
          Email: booking@ourikavalleytours.com<br />
          Phone / WhatsApp: +212 606125022
        </>
      ],
      [
        "3. Intellectual Property",
        "The texts, photographs, logos, and other content on this website may not be reproduced or used without prior authorization, except where permitted by law."
      ],
      [
        "4. Liability",
        "We make every effort to ensure that the information on this website is accurate and up to date. However, experience details may change depending on availability and local conditions."
      ],
      [
        "5. Contact",
        "For any questions regarding this website, you can contact us using the details provided above."
      ]
    ]
  },

  fr: {
    title: "Mentions légales",
    updated: "Dernière mise à jour : décembre 2026",
    sections: [
      [
        "1. Informations sur le site web",
        "Ce site web présente les expériences, excursions et activités culturelles proposées sous le nom OURIKA VALLEY TOURS  au Maroc."
      ],
      [
        "2. Responsable du site",
        <>
          Nom commercial : OURIKA VALLEY TOURS<br />
          Responsable : Hicham<br />
          Localisation : Vallée de l'Ourika, Maroc<br />
          E-mail : booking@ourikavalleytours.com<br />
          Téléphone / WhatsApp : +212 606125022
        </>
      ],
      [
        "3. Propriété intellectuelle",
        "Les textes, photographies, logos et autres contenus de ce site web ne peuvent être reproduits ou utilisés sans autorisation préalable, sauf dans les cas autorisés par la loi."
      ],
      [
        "4. Responsabilité",
        "Nous faisons tout notre possible pour maintenir les informations de ce site à jour et exactes. Toutefois, les détails des expériences peuvent varier en fonction des disponibilités et des conditions locales."
      ],
      [
        "5. Contact",
        "Pour toute question concernant ce site web, vous pouvez nous contacter en utilisant les coordonnées indiquées ci-dessus."
      ]
    ]
  },

  es: {
    title: "Aviso legal",
    updated: "Última actualización: diciembre de 2026",
    sections: [
      [
        "1. Información del sitio web",
        "Este sitio web presenta las experiencias, excursiones y actividades culturales ofrecidas bajo el nombre OURIKA VALLEY TOURS  en Marruecos."
      ],
      [
        "2. Responsable",
        <>
          Nombre comercial: OURIKA VALLEY TOURS<br />
          Responsable: Hicham<br />
          Ubicación: Valle de Ourika, Marruecos<br />
          Correo electrónico: booking@ourikavalleytours.com<br />
          Teléfono / WhatsApp: +212 606125022
        </>
      ],
      [
        "3. Propiedad intelectual",
        "Los textos, fotografías, logotipos y demás contenidos de este sitio web no pueden reproducirse ni utilizarse sin autorización previa, salvo en los casos permitidos por la ley."
      ],
      [
        "4. Responsabilidad",
        "Nos esforzamos por mantener la información de este sitio web actualizada y precisa. Sin embargo, los detalles de las experiencias pueden cambiar según la disponibilidad y las condiciones locales."
      ],
      [
        "5. Contacto",
        "Para cualquier consulta relacionada con este sitio web, puedes contactarnos mediante los datos indicados anteriormente."
      ]
    ]
  }
};

export default function Imprint() {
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
