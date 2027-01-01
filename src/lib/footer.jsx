import { 
 
  Clock, Users, MapPin, ArrowUpRight, Menu, X, 
   Mountain, UtensilsCrossed, Droplets, Home as HomeIcon,
   Leaf, Heart, Quote, Check, Shield, Calendar,
   Mail, Phone, Instagram, Facebook, Youtube,
   ChevronRight, Play, Sparkles

} from 'lucide-react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { useContext } from "react";
import { LangContext } from "../lib/i18n";
import Logo from "./Logo";



export default function Footer() {
  const { lang, t } = useContext(LangContext);

  return (
    <footer className="bg-[#1A3A2F] text-[#F5EBDC]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-10 pb-12 border-b border-white/10">

          {/* Brand */}
          <div>
            <Logo />
            <br />
            <p className="text-[14px] leading-[1.6] text-white/60 max-w-[32ch]">
              {t.footer.tagline}
            </p>

            <div className="flex gap-2 mt-6">
              {[Instagram].map((I, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 grid place-items-center hover:bg-[#D9773A] transition"
                >
                  <I className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-[12px] uppercase tracking-[0.15em] font-[700] mb-4 text-white/40">
              {t.footer.links}
            </h4>

            <div className="grid gap-2 text-[14px] text-white/70">
              <Link to="/experiences" className="hover:text-white">
                {t.footer.experiences}
              </Link>

              <Link to="/half-day-tours" className="hover:text-white">
                {t.footer.halfDayTours}
              </Link>

              <Link to="/full-day-tours-from-marrakesh" className="hover:text-white">
                {t.footer.fullDayTours}
              </Link>

              <Link to="/blog" className="hover:text-white">
                {t.footer.blog}
              </Link>

              {/* <Link to="/gallery" className="hover:text-white">
                {t.footer.gallery}
              </Link> */}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[12px] uppercase tracking-[0.15em] font-[700] mb-4 text-white/40">
              {t.footer.contact}
            </h4>

            <div className="grid gap-3 text-[14px] text-white/70">
              <div className="flex gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-[#D9773A] shrink-0" />
                <span>
                  {t.footer.destination}
                  <br />
                  {t.footer.location}
                </span>
              </div>

              <div className="flex gap-2">
                <Phone className="w-4 h-4 mt-0.5 text-[#D9773A] shrink-0" />
                <a href={`tel:${t.footer.phone.replace(/\s/g, '')}`} className="hover:text-white">
                  {t.footer.phone}
                </a>
              </div>

              <div className="flex gap-2">
                <Mail className="w-4 h-4 mt-0.5 text-[#D9773A] shrink-0" />
                <a href={`mailto:${t.footer.email}`} className="hover:text-white">
                  {t.footer.email}
                </a>
              </div>
            </div>
          </div>

          {/* Secure & Direct */}
          <div className="bg-white/[0.06] rounded-[20px] p-5 border border-white/10">
            <div className="flex items-center gap-2 text-[12px] font-[700] tracking-[0.12em] uppercase text-[#8FBDA3]">
              <Shield className="w-4 h-4" />
              {t.footer.secureDirect}
            </div>

            <p className="text-[13px] leading-[1.5] text-white/60 mt-3">
              {t.footer.paymentInfo}
            </p>

            <div className="flex flex-wrap gap-2 mt-4 text-[10px] font-[700] tracking-wide">
              <span className="px-2.5 py-1 rounded-full bg-white text-[#1A3A2F]">
                STRIPE
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white text-[#1A3A2F]">
                PAYPAL
              </span>
              <span className="px-2.5 py-1 rounded-full border border-white/20 text-white/60">
                CASH
              </span>
            </div>
          </div>

        </div> 

{/* Legal */}
<div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-[12px] text-white/40">
  <span>{new Date().getFullYear()} {t.footer.legal}</span>

  <span className="flex gap-4">
    <Link to="/privacy" className="hover:text-white/70 transition-colors">
      {lang === "fr" ? "Confidentialité" : lang === "es" ? "Privacidad" : "Privacy Policy"}
    </Link>

    <Link to="/terms" className="hover:text-white/70 transition-colors">
      {lang === "fr" ? "Conditions générales" : lang === "es" ? "Términos y condiciones" : "Terms"}
    </Link>

    <Link to="/imprint" className="hover:text-white/70 transition-colors">
      {lang === "fr" ? "Mentions légales" : lang === "es" ? "Aviso legal" : "Legal Notice"}
    </Link>
  </span>
</div>


      </div>
    </footer>
  );
}
