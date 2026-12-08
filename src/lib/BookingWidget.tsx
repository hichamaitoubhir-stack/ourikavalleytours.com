
import { useContext, useState, type FormEvent } from "react";
import { Shield, Star } from "lucide-react";

import { experiences } from "./data";
import { LangContext } from "./i18n";

// Your WhatsApp number
const WHATSAPP_NUMBER = "212606125022";

const WA_LINK = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

type BookingWidgetProps = {
  exp: (typeof experiences)[number];
};

export default function BookingWidget({ exp }: BookingWidgetProps) {
  const { t, lang } = useContext(LangContext);
  const l = lang as "en" | "fr" | "es";

  // Form state
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [food, setFood] = useState(false);
  const [transport, setTransport] = useState(false);

  // Minimum booking date: today
  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // Translations for additional fields
  const copy = {
    en: {
      phone: "Phone / WhatsApp number",
      extras: "Optional extras",
      food: "Traditional food and local snacks",
      foodDescription: "€15 per person",
      transport: "Private transportation",
      transportDescription: "€80 per booking",
      total: "Estimated total",
      send: "Send booking request on WhatsApp",
      note: "No online payment required. Your booking request will be sent directly to us on WhatsApp. We will contact you to confirm availability.",
      base: "Experience",
      foodPrice: "Food and snacks",
      transportPrice: "Transportation",
      additional: "Additional requests",
      yes: "Yes",
      no: "No",
    },
    fr: {
      phone: "Téléphone / WhatsApp",
      extras: "Options supplémentaires",
      food: "Repas traditionnel et collations locales",
      foodDescription: "15 € par personne",
      transport: "Transport privé",
      transportDescription: "80 € par réservation",
      total: "Total estimé",
      send: "Envoyer la demande sur WhatsApp",
      note: "Aucun paiement en ligne nécessaire. Votre demande sera envoyée directement sur WhatsApp. Nous vous contacterons pour confirmer la disponibilité.",
      base: "Expérience",
      foodPrice: "Repas et collations",
      transportPrice: "Transport",
      additional: "Demandes supplémentaires",
      yes: "Oui",
      no: "Non",
    },
    es: {
      phone: "Teléfono / WhatsApp",
      extras: "Opciones adicionales",
      food: "Comida tradicional y aperitivos locales",
      foodDescription: "15 € por persona",
      transport: "Transporte privado",
      transportDescription: "80 € por reserva",
      total: "Total estimado",
      send: "Enviar solicitud por WhatsApp",
      note: "No se requiere pago online. Tu solicitud se enviará directamente por WhatsApp. Nos pondremos en contacto contigo para confirmar la disponibilidad.",
      base: "Experiencia",
      foodPrice: "Comida y aperitivos",
      transportPrice: "Transporte",
      additional: "Solicitudes adicionales",
      yes: "Sí",
      no: "No",
    },
  }[l];

  // Calculate prices
  const baseTotal = guests * exp.price;
  const foodTotal = food ? guests * 15 : 0;
  const transportTotal = transport ? 80 : 0;
  const total = baseTotal + foodTotal + transportTotal;

  const experienceTitle = exp.title[l];

  const formatPrice = (price: number) => `€${price}`;

  // Send all booking information through WhatsApp
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const bookingMessage = [
      "Hello! I would like to request a booking.",
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "BOOKING DETAILS",
      "━━━━━━━━━━━━━━━━━━━━",
      `Experience: ${experienceTitle}`,
      `Preferred date: ${date}`,
      `Number of guests: ${guests}`,
      "",
      "GUEST INFORMATION",
      `Full name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      "",
      "EXTRAS",
      `Food and local snacks: ${food ? copy.yes : copy.no}`,
      `Private transportation: ${transport ? copy.yes : copy.no}`,
      "",
      "PRICE BREAKDOWN",
      `${copy.base}: ${formatPrice(baseTotal)}`,
      ...(food ? [`${copy.foodPrice}: ${formatPrice(foodTotal)}`] : []),
      ...(transport
        ? [`${copy.transportPrice}: ${formatPrice(transportTotal)}`]
        : []),
      `TOTAL: ${formatPrice(total)}`,
      "",
      `${copy.additional}:`,
      msg.trim() || "None",
      "",
      "Please confirm availability. Thank you!",
    ].join("\n");

    // Open WhatsApp with the completed booking message
    window.open(WA_LINK(bookingMessage), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white rounded-[28px] border border-[#E8DED0] shadow-[0_20px_60px_rgba(26,58,47,0.12)] overflow-hidden sticky top-[90px]"
    >
      {/* Booking header */}
      <div className="bg-[#1A3A2F] px-6 py-5 text-white">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/60 font-bold">
              {t.formehead.span}
            </p>

            <h3 className="text-[22px] font-bold mt-1">
              {t.formehead.title}
            </h3>
          </div>

          <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-[#D9773A]" />
          </div>
        </div>

        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-[12px] text-white/65">
              {t.common.from}
            </span>

            <div className="flex items-baseline gap-1.5">
              <span className="text-[34px] font-extrabold tracking-tight">
                €{exp.price}
              </span>

              <span className="text-[12px] text-white/65">
                {t.common.per} / Group
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-white/10 border border-white/10 px-3 py-2 rounded-full">
            <Star className="w-4 h-4 fill-[#E8B65A] text-[#E8B65A]" />
            <span className="text-sm font-bold">{exp.rating}</span>
            <span className="text-xs text-white/65">
              ({exp.reviewsCount})
            </span>
          </div>
        </div>
      </div>

      {/* Form fields */}
      <div className="p-5 lg:p-6">
        {/* Date and guests */}
        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-2">
            <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#66594B]">
              {t.booking.date}
            </span>

            <input
              required
              type="date"
              min={minDate}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-12 min-w-0 rounded-xl border border-[#E8DED0] px-3 text-[13px] bg-[#FFFBF2] focus:outline-none focus:ring-2 focus:ring-[#D9773A]/20 focus:border-[#D9773A] transition"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#66594B]">
              {t.booking.guests}
            </span>

            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="h-12 min-w-0 rounded-xl border border-[#E8DED0] px-3 text-[13px] bg-[#FFFBF2] focus:outline-none focus:ring-2 focus:ring-[#D9773A]/20 focus:border-[#D9773A] transition"
            >
              {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Guest information */}
        <div className="grid gap-3 mt-5">
          <input
            required
            type="text"
            autoComplete="name"
            placeholder={t.booking.name}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-12 rounded-xl border border-[#E8DED0] px-4 text-[14px] bg-[#FFFBF2] placeholder:text-[#A99D8E] focus:outline-none focus:ring-2 focus:ring-[#D9773A]/20 focus:border-[#D9773A] transition"
          />

          <input
            required
            type="email"
            autoComplete="email"
            placeholder={t.booking.email}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 rounded-xl border border-[#E8DED0] px-4 text-[14px] bg-[#FFFBF2] placeholder:text-[#A99D8E] focus:outline-none focus:ring-2 focus:ring-[#D9773A]/20 focus:border-[#D9773A] transition"
          />

          <input
            required
            type="tel"
            autoComplete="tel"
            placeholder={copy.phone}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-12 rounded-xl border border-[#E8DED0] px-4 text-[14px] bg-[#FFFBF2] placeholder:text-[#A99D8E] focus:outline-none focus:ring-2 focus:ring-[#D9773A]/20 focus:border-[#D9773A] transition"
          />

          <textarea
            placeholder={t.booking.message}
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            rows={3}
            className="rounded-xl border border-[#E8DED0] p-4 text-[14px] bg-[#FFFBF2] placeholder:text-[#A99D8E] focus:outline-none focus:ring-2 focus:ring-[#D9773A]/20 focus:border-[#D9773A] resize-none transition"
          />
        </div>

        {/* Extras */}
        <div className="mt-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#66594B] mb-3">
            {copy.extras}
          </p>

          <label className="flex items-start gap-3 p-3 rounded-xl border border-[#E8DED0] cursor-pointer mb-2 hover:border-[#D9773A] transition">
            <input
              type="checkbox"
              checked={food}
              onChange={(e) => setFood(e.target.checked)}
              className="mt-1 accent-[#D9773A]"
            />

            <span className="flex-1">
              <span className="block text-[13px] font-bold text-[#1A3A2F]">
                {copy.food}
              </span>
              <span className="block text-[11px] text-[#8A7D6B] mt-1">
                {copy.foodDescription}
              </span>
            </span>
          </label>

          <label className="flex items-start gap-3 p-3 rounded-xl border border-[#E8DED0] cursor-pointer hover:border-[#D9773A] transition">
            <input
              type="checkbox"
              checked={transport}
              onChange={(e) => setTransport(e.target.checked)}
              className="mt-1 accent-[#D9773A]"
            />

            <span className="flex-1">
              <span className="block text-[13px] font-bold text-[#1A3A2F]">
                {copy.transport}
              </span>
              <span className="block text-[11px] text-[#8A7D6B] mt-1">
                {copy.transportDescription}
              </span>
            </span>
          </label>
        </div>

        {/* Price summary */}
        <div className="mt-5 p-4 rounded-2xl bg-[#FFFBF2] border border-[#E8DED0]">
          <div className="space-y-3 text-[13px]">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#8A7D6B]">
                {copy.base} ({guests} × €{exp.price})
              </span>
              <span className="font-semibold text-[#1A3A2F]">
                {formatPrice(baseTotal)}
              </span>
            </div>

            {food && (
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#8A7D6B]">{copy.foodPrice}</span>
                <span className="font-semibold text-[#1A3A2F]">
                  {formatPrice(foodTotal)}
                </span>
              </div>
            )}

            {transport && (
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#8A7D6B]">
                  {copy.transportPrice}
                </span>
                <span className="font-semibold text-[#1A3A2F]">
                  {formatPrice(transportTotal)}
                </span>
              </div>
            )}

            <div className="h-px bg-[#E8DED0]" />

            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#1A3A2F]">
                {copy.total}
              </span>
              <span className="text-[25px] font-extrabold text-[#1A3A2F]">
                {formatPrice(total)}
              </span>
            </div>
          </div>
        </div>

        {/* WhatsApp button */}
        <button
          type="submit"
          className="mt-5 w-full min-h-[54px] cursor-pointer rounded-full bg-[#25D366] text-white font-extrabold text-[14px] tracking-wide hover:bg-[#1EBE5D] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 shadow-md"
        >
          <span className="text-xl">◉</span>
          {copy.send}
        </button>

        {/* Information */}
        <p className="text-[11px] leading-relaxed text-[#8A7D6B] mt-4 text-center">
          {copy.note}
        </p>
      </div>
    </form>
  );
}
