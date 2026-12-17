
import { useContext } from "react";
import { LangContext } from "./i18n";
import { Phone, Mail, Check } from "lucide-react";

const WHATSAPP_NUMBER = "212606125022";

const WA_LINK = (message = "") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export default function ContactPage() {
  const { t } = useContext(LangContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const people = formData.get("people");
    const email = formData.get("email");
    const date = formData.get("date");
    const message = formData.get("message");

    const whatsappMessage = `
Hello OURIKA VALLEY TOURS ! 🌿

I'd like to enquire about your experiences in Morocco.

👤 CUSTOMER DETAILS
Name: ${name}
Number of people: ${people}
Email: ${email}
Preferred date: ${date || "Flexible"}

💬 MY MESSAGE
${message}

Could you please provide more information about availability, pricing, and meeting arrangements?

I'm looking forward to discovering Morocco with local families!

Thank you!
OURIKA VALLEY TOURS  Customer
    `;

    window.open(WA_LINK(whatsappMessage), "_blank");
  };

  return (
    <main className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 grid lg:grid-cols-[1fr_0.9fr] gap-10">

      {/* LEFT SIDE */}
      <div>
        <span className="inline-flex px-3 py-1 rounded-full bg-[#1A3A2F] text-[white] text-xs font-bold">
          {t.contact.badge}
        </span>

        <h1 className="font-display text-[42px] font-[650] leading-[0.9] tracking-tight mt-4">
          {t.contact.title}
        </h1>

        <div className="mt-8 grid sm:grid-cols-2 gap-4">

          {/* WHATSAPP */}
          <div className="rounded-[18px] bg-white border border-black/5 p-5">
            <div className="text-[12px] font-[800] uppercase tracking-wide text-[#8A7D6B] flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#D9773A]" />
              {t.contact.phoneTitle}
            </div>

            <div className="font-[600] mt-2">
              +212 6 06 12 50 22
            </div>

            <a
              href={WA_LINK(t.contact.whatsappGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex h-9 px-4 rounded-full bg-[#1A3A2F] text-white text-[12px] font-[700] items-center"
            >
              {t.contact.whatsappBtn}
            </a>
          </div>

          {/* EMAIL */}
          <div className="rounded-[18px] bg-white border border-black/5 p-5">
            <div className="text-[12px] font-[800] uppercase tracking-wide text-[#8A7D6B] flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#D9773A]" />
              {t.contact.emailTitle} 
              
            </div>

           <div className="font-[600] mt-2">
              booking@ourikavalleytours.com
            </div>

            <div className="text-[12px] text-[#8A7D6B] mt-1">
              {t.contact.emailInfo}
            </div>
          </div>

        </div>

        {/* MAP */}
        <div className="mt-6 rounded-[18px] overflow-hidden border border-black/10">
          <iframe
            title={t.contact.mapTitle}
            src="https://www.openstreetmap.org/export/embed.html?bbox=-7.85%2C31.25%2C-7.68%2C31.38&layer=mapnik&marker=31.316%2C-7.78"
            className="w-full h-[320px] border-0"
            loading="lazy"
          />
        </div>

        {/* TRUST MESSAGE */}
        <div className="mt-5 rounded-[18px] bg-[#F5EBDC] p-5">
          <h3 className="font-display text-[19px] font-bold text-[#1A3A2F]">
            Travel differently. Discover Morocco locally.
          </h3>

          <p className="text-[13px] text-[#5A5348] leading-relaxed mt-2">
            We work directly with local families and guides to create
            authentic experiences. No unnecessary intermediaries,
            just genuine encounters and unforgettable memories.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE - CONTACT FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-[24px] border border-black/5 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.05)]"
      >
        <h3 className="font-display text-[20px] font-[650]">
          {t.contact.formTitle}
        </h3>

        <p className="text-[13px] text-[#8A7D6B] mt-2">
          {t.contact.planMessage}
        </p>

        <div className="mt-6 grid gap-4">

          <div className="grid grid-cols-2 gap-3">
            <input
              required
              name="name"
              placeholder={t.contact.name}
              className="min-w-0 h-11 rounded-full border border-black/10 px-4 text-[14px]"
            />

            <input
              required
              name="people"
              placeholder={t.contact.people}
              type="number"
              min="1"
              max="100"
              className="min-w-0 h-11 rounded-full border border-black/10 px-4 text-[14px]"
            />
          </div>

          <input
            required
            name="email"
            type="email"
            placeholder={t.contact.email}
            className="h-11 rounded-full border border-black/10 px-4 text-[14px]"
          />

          <input
            name="date"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            className="h-11 rounded-full border border-black/10 px-4 text-[14px]"
          />

          <textarea
            required
            name="message"
            placeholder={t.contact.message}
            rows={5}
            className="rounded-[16px] border border-black/10 p-4 text-[14px] resize-none"
          />

        </div>

        <button
          type="submit"
          className="mt-6 w-full h-[48px] rounded-full bg-[#25D366] text-white font-[700] text-[14px] hover:bg-[#B85C24] transition"
        >
          Send enquiry via WhatsApp ↗
        </button>

        <a
          href={WA_LINK("Hello OURIKA VALLEY TOURS ! I'd like to know more about your experiences in Morocco.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 w-full h-[48px] rounded-full border border-black/10 font-[600] text-[14px] grid place-items-center"
        >
          Chat with us directly
        </a>

        <div className="mt-5 flex items-start gap-2 text-[11px] text-[#8A7D6B] leading-relaxed">
          <Check className="w-4 h-4 shrink-0 text-[#1A3A2F]" />
          Your enquiry opens directly in WhatsApp. You can review
          your message before sending it.
        </div>

        <p className="text-[11px] text-[#8A7D6B] text-center mt-4">
          {t.contact.privacy}
        </p>
      </form>

    </main>
  );
}
