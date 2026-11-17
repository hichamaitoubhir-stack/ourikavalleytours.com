import React, { useState, useContext, useEffect, useMemo } from 'react';

import { BrowserRouter, Routes, Route, Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, Users, MapPin, ArrowUpRight, Menu, X, 
  Mountain, UtensilsCrossed, Droplets, Home as HomeIcon,
  Leaf, Heart, Quote, Check, Shield, Calendar,
  Mail, Phone, Instagram, Facebook, Youtube,
  ChevronRight, Play, Sparkles
} from 'lucide-react';
import { experiences, reviews as reviewsData } from './lib/data';
import { LangContext, dict, type Lang } from './lib/i18n';
import WinterPromotionBar from "./lib/WinterPromotionBar";

import Logo from "./lib/Logo";
import { UserRound,  Star} from 'lucide-react';
import LegalLinks from "./lib/LegalLinks";
import Privacy from "./lib/pages/Privacy";
import Terms from "./lib/pages/Terms";
import Imprint from "./lib/pages/Imprint";
import  Footer  from './lib/footer';







const WHATSAPP_NUMBER = '212606125022';
const WA_LINK = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// --- Lang Provider
function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangRaw] = useState<Lang>(() => (localStorage.getItem('ourika-lang') as Lang) || 'en');
  const setLang = (l: Lang) => { setLangRaw(l); localStorage.setItem('ourika-lang', l); };
  const t = dict[lang];
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

// --- Header

function Header() {
  const { lang, setLang, t } = useContext(LangContext);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();
  useEffect(()=>{ const h=()=>setScrolled(window.scrollY>20); window.addEventListener('scroll',h); return()=>window.removeEventListener('scroll',h); },[]);
  useEffect(()=>{ setOpen(false); },[loc.pathname]);

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/experiences', label: t.nav.experiences },
    { to: '/half-day-tours', label: t.nav.half },
    { to: '/full-day-tours', label: t.nav.full },
    { to: '/sahara-desert', label: 'Sahara-Desert',},   
     { to: '/blog', label: t.nav.blog },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled||open?'bg-[#FFFBF2]/90 backdrop-blur-xl shadow-[0_2px_30px_rgba(0,0,0,0.06)]':'bg-transparent'}`}>
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8 h-[72px] flex items-center justify-between ">
          <Logo/>

          <nav className="hidden lg:flex items-center gap-1  backdrop-blur  rounded-full p-3 " >
            {links.map(l=>(
              <Link key={l.to} to={l.to} className={`px-4 py-2 rounded-full text-[13.5px] font-[550] tracking-[-0.01em] transition ${loc.pathname===l.to?'bg-[#1A3A2F] text-white':'text-[#1A3A2F]/70 hover:text-[#1A3A2F] hover:bg-[#F5EBDC]'}`}>{l.label}</Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1 rounded-full bg-white border border-black/5 p-1">
              {(['en','fr','es'] as Lang[]).map(l=>(
                <button key={l} onClick={()=>setLang(l)} className={`w-8 h-8 rounded-full text-[11px] font-[700] uppercase tracking-wide transition ${lang===l?'bg-[#1A3A2F] text-white':'text-[#1A3A2F]/60 hover:bg-[#F5EBDC]'}`}>{l}</button>
              ))}
            </div>
           
            <a href={WA_LINK('Salam! I want to know about Ourika experiences')} target="_blank" className="hidden md:inline-flex h-10 px-4 items-center gap-2 rounded-full bg-[#D9773A] text-white text-[13px] font-[600] hover:bg-[#B85C24] transition">
              <span className="w-5 h-5 rounded-full bg-white/20 grid place-items-center">↗</span> {t.common.whatsapp}
            </a>
            <button onClick={()=>setOpen(!open)} className="lg:hidden w-10 h-10 grid place-items-center rounded-full bg-[#1A3A2F] text-white">
              {open?<X className="w-5 h-5"/>:<Menu className="w-5 h-5"/>}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }} className="lg:hidden border-t border-black/5 bg-[#FFFBF2]">
              <div className="px-6 py-6 grid gap-1">
                {links.map(l=>(
                  <Link key={l.to} to={l.to} className={`py-3 text-[18px] font-display font-[550] tracking-tight flex items-center justify-between border-b border-black/5 last:border-0 ${loc.pathname===l.to?'text-[#D9773A]':'text-[#1A3A2F]'}`}>{l.label}<ChevronRight className="w-4 h-4 opacity-40"/></Link>
                ))}
               
                            
<div className="flex items-center justify-center gap-4 pt-4">
  {([
    {
      code: 'en',
      label: 'English',
      flag: 'https://flagcdn.com/w80/gb.png',
    },
    {
      code: 'fr',
      label: 'Français',
      flag: 'https://flagcdn.com/w80/fr.png',
    },
    {
      code: 'es',
      label: 'Español',
      flag: 'https://flagcdn.com/w80/es.png',
    },
  ] as const).map((item) => (
    <button
      key={item.code}
      type="button"
      onClick={() => setLang(item.code)}
      aria-label={item.label}
      title={item.label}
      aria-pressed={lang === item.code}
      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-200 hover:scale-110 ${
        lang === item.code
          ? 'border-[#D9773A] bg-[#1A3A2F] shadow-md'
          : 'border-black/10 bg-white'
      }`}
    >
      <img
        src={item.flag}
        alt={item.label}
        className="h-6 w-6 rounded-full object-cover"
        loading="lazy"
      />
    </button>
  ))}
</div>


              {/* labguage */}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <div className="h-[72px]" />
       
    </>
  );
}
//this is footer
<footer/>


function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/10 text-[11px] font-[700] tracking-[0.08em] uppercase text-[#1A3A2F]">{children}</span>;
}

function ExperienceCard({ exp }: { exp: typeof experiences[0] }) {
  const { lang, t } = useContext(LangContext);
  const l = lang as 'en'|'fr'|'es';
  return (
    <Link to={`/experiences/${exp.slug}`} className="group block bg-white rounded-[24px] border border-black/[0.06] overflow-hidden hover:shadow-[0_20px_60px_rgba(26,58,47,0.12)] transition-all duration-400 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={exp.image} alt={exp.title[l]} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.06] transition duration-[800ms] ease-[0.16,1,0.3,1]" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-2.5 py-1 rounded-full bg-[#FFFBF2] text-[10px] font-[800] tracking-[0.08em] uppercase text-[#1A3A2F]">{exp.category}</span>
          {exp.featured && <span className="px-2.5 py-1 rounded-full bg-[#D9773A] text-[10px] font-[800] tracking-[0.08em] uppercase text-white flex items-center gap-1"><Sparkles className="w-3 h-3"/>Featured</span>}
        </div>
        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#1A3A2F] text-white text-[12px] font-[700] flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-white"/>{exp.rating} · {exp.reviewsCount}</div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[19px] font-[600] leading-[1.15] tracking-[-0.02em] line-clamp-2 group-hover:text-[#D9773A] transition">{exp.title[l]}</h3>
          <div className="shrink-0 w-8 h-8 rounded-full bg-[#F5EBDC] grid place-items-center group-hover:bg-[#1A3A2F] group-hover:text-white transition"><ArrowUpRight className="w-4 h-4"/></div>
        </div>
        <p className="text-[13px] leading-[1.5] text-[#8A7D6B] mt-2 line-clamp-2">{exp.shortDesc[l]}</p>
        <div className="flex items-center gap-3 mt-4 text-[12px] text-[#1A3A2F]/70">
          <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5"/>{exp.duration}</span>
          <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5"/>{exp.groupSize}</span>
          <span className="inline-flex items-center gap-1"><Leaf className="w-3.5 h-3.5"/>{exp.difficulty}</span>
        </div>
        <div className="flex items-baseline justify-between mt-4 pt-4 border-t border-black/5">
          <div><span className="text-[12px] text-[#8A7D6B]">{t.common.from} </span><span className="font-display text-[22px] font-[700] tracking-tight text-[#1A3A2F]">€{exp.price}</span><span className="text-[12px] text-[#8A7D6B]">{t.common.perPerson}</span></div>
          {exp.originalPrice && <span className="text-[12px] line-through text-[#8A7D6B]">€{exp.originalPrice}</span>}
        </div>
      </div>
    </Link>
  );
}

// Booking Widget
function BookingWidget({ exp }: { exp: typeof experiences[0] }) {
  const { t, lang } = useContext(LangContext);
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [food, setFood] = useState(false);
  const [transport, setTransport] = useState(false);
  const [payMode, setPayMode] = useState<'now'|'later'>('now');
  const [success, setSuccess] = useState(false);
  const total = guests * exp.price +(food ? guests * 15 : 0) + (transport ? 80 : 0);

  

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="bg-white rounded-[24px] border border-black/5 p-6 text-center">
        <div className="w-14 h-14 rounded-full bg-[#8FBDA3]/20 text-[#1A3A2F] grid place-items-center mx-auto mb-4"><Check className="w-7 h-7"/></div>
        <h4 className="font-display text-[20px] font-[650]">Booking received — shukran!</h4>
        <p className="text-[13px] text-[#8A7D6B] mt-2">We’ll confirm on WhatsApp & email within 2 minutes. Free cancellation 24h before.</p>
        <a href={WA_LINK(`Hi! I just booked ${exp.title[lang as 'en'|'fr'|'es']} for ${guests} guests on ${date}`)} target="_blank" className="mt-4 inline-flex h-11 px-6 items-center justify-center rounded-full bg-[#1A3A2F] text-white text-[13px] font-[650] w-full">Open WhatsApp confirmation</a>
      </div>
    );
  }

  return (
    
<form onSubmit={submit} className="bg-white rounded-[28px] border border-[#E8DED0] shadow-[0_20px_60px_rgba(26,58,47,0.12)] overflow-hidden sticky top-[90px]">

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
        <span className="text-[12px] text-white/65">{t.common.from} </span>
        <div className="flex items-baseline gap-1.5">
          <span className="text-[34px] font-extrabold tracking-tight">€{exp.price}</span>
          <span className="text-[12px] text-white/65">{t.common.perPerson}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 bg-white/10 border border-white/10 px-3 py-2 rounded-full">
        <Star className="w-4 h-4 fill-[#E8B65A] text-[#E8B65A]" />
        <span className="text-sm font-bold">{exp.rating}</span>
        <span className="text-xs text-white/65">({exp.reviewsCount})</span>
      </div>
    </div>
  </div>

  {/* Form fields */}
  <div className="p-5 lg:p-6">

    <div className="grid grid-cols-2 gap-3">
      <label className="grid gap-2">
        <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#66594B]">
          {t.booking.date}
        </span>
        <input required type="date" value={date} onChange={e=>setDate(e.target.value)}
          className="h-12 min-w-0 rounded-xl border border-[#E8DED0] px-3 text-[13px] bg-[#FFFBF2] focus:outline-none focus:ring-2 focus:ring-[#D9773A]/20 focus:border-[#D9773A] transition"/>
      </label>

      <label className="grid gap-2">
        <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#66594B]">
          {t.booking.guests}
        </span>
        <select value={guests} onChange={e=>setGuests(Number(e.target.value))}
          className="h-12 min-w-0 rounded-xl border border-[#E8DED0] px-3 text-[13px] bg-[#FFFBF2] focus:outline-none focus:ring-2 focus:ring-[#D9773A]/20 focus:border-[#D9773A] transition">
          <option value={1}>1 guest</option>
          <option value={2}>2 guests</option>
          <option value={3}>3 guests</option>
          <option value={4}>4 guests</option>
          <option value={5}>5 guests</option>
          <option value={6}>6 guests</option>
          <option value={7}>7 guests</option>
          <option value={8}>8 guests</option>
          <option value={9}>9 guests</option>
          <option value={10}>10 guests</option>
          <option value={11}>+11 guests</option>
          
        </select>
      </label>
    </div>

    <div className="grid gap-3 mt-5">
      <input required placeholder={t.booking.name} value={name} onChange={e=>setName(e.target.value)}
        className="h-12 rounded-xl border border-[#E8DED0] px-4 text-[14px] bg-[#FFFBF2] placeholder:text-[#A99D8E] focus:outline-none focus:ring-2 focus:ring-[#D9773A]/20 focus:border-[#D9773A] transition"/>

      <input required type="email" placeholder={t.booking.email} value={email} onChange={e=>setEmail(e.target.value)}
        className="h-12 rounded-xl border border-[#E8DED0] px-4 text-[14px] bg-[#FFFBF2] placeholder:text-[#A99D8E] focus:outline-none focus:ring-2 focus:ring-[#D9773A]/20 focus:border-[#D9773A] transition"/>

      <textarea placeholder={t.booking.message} value={msg} onChange={e=>setMsg(e.target.value)} rows={3}
        className="rounded-xl border border-[#E8DED0] p-4 text-[14px] bg-[#FFFBF2] placeholder:text-[#A99D8E] focus:outline-none focus:ring-2 focus:ring-[#D9773A]/20 focus:border-[#D9773A] resize-none transition"/>
    </div>

    {/* Payment choice */}
    <div className="mt-5">
      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#66594B] mb-2">
        Payment preference
      </p>
      <div className="flex gap-2 p-1.5 rounded-xl bg-[#F5EBDC] border border-[#E8DED0]">
        <button type="button" onClick={()=>setPayMode('now')}
          className={`flex-1 min-h-[44px] rounded-lg text-[12px] font-bold transition-all ${payMode==='now'?'bg-[#1A3A2F] text-white shadow-md':'text-[#1A3A2F]/70 hover:bg-white/60'}`}>
          {t.booking.pay}
        </button>
        <button type="button" onClick={()=>setPayMode('later')}
          className={`flex-1 min-h-[44px] rounded-lg text-[12px] font-bold transition-all ${payMode==='later'?'bg-[#1A3A2F] text-white shadow-md':'text-[#1A3A2F]/70 hover:bg-white/60'}`}>
          {t.booking.payLater}
        </button>
      </div>
    </div>

    {/* Price summary */}
    <div className="mt-5 p-4 rounded-2xl bg-[#FFFBF2] border border-[#E8DED0]">
      <div className="flex items-center justify-between text-[13px]">
        <span className="text-[#8A7D6B]">{guests} x € {exp.price}</span>
        <span className="font-semibold text-[#1A3A2F]">€{total}</span>
      </div>
      <div className="h-px bg-[#E8DED0] my-3"/>
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-[#1A3A2F]">Total price</span>
        <span className="text-[25px] font-extrabold text-[#1A3A2F]">€{total}</span>
      </div>
    </div>

    {/* Main CTA */}
    <button type="submit"
      className="mt-5 w-full min-h-[54px] cursor-pointer rounded-full bg-[#D9773A] text-black font-extrabold text-[15px] tracking-wide hover:bg-[] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(217,119,58,0.25)]">
      <Shield className="w-4 h-4"/>
      {payMode==='now'?`Pay €${total} - confirm`:`Reserve for €${total}`}
    </button>

    {/* Alternative contact and cancellation */}
    <div className="grid grid-cols-2 gap-2 mt-3">
      <a href={WA_LINK(`Salam! Question about ${exp.title[lang as 'en'|'fr'|'es']} - ${guests} guests`)}
        target="_blank" rel="noopener noreferrer"
        className="min-h-[44px] rounded-full border border-[#D9E5DD] bg-[#F1F7F2] grid place-items-center text-[12px] font-bold text-[#1A3A2F] hover:bg-[#E2EFE5] transition">
        💬 WhatsApp 
      </a>
      <span className="min-h-[44px] rounded-full bg-[#F5EBDC] grid place-items-center text-[11px] font-semibold text-[#75634D]">
        ✓ Free cancel 24h
      </span>
    </div>

    <p className="text-[11px] leading-relaxed text-[#8A7D6B] mt-5 text-center">
      {t.formehead.span}
    </p>
  </div>
</form>

  );
    // <div className="mt-12">
    //         <h3 className="font-display text-[20px] font-[600]">You may also like</h3>
    //         <div className="mt-4 grid md:grid-cols-2 gap-4">{experiences.filter(e=>e.id!==exp.id).slice(0,2).map(e=><ExperienceCard key={e.id} exp={e}/>)}</div>
    //       </div> 
}

// Pages
function HomePage() {
  const { t, lang } = useContext(LangContext);
  const l = lang as 'en'|'fr'|'es';
  const featured = experiences.filter(e=>e.featured);
  return (
    
    <main>
      <WinterPromotionBar />
      {/* HERO */}
      <section className="relative max-w-[1280px] mx-auto px-6 lg:px-8 pt-2">
        <div className="relative rounded-[28px] md:rounded-[32px] overflow-hidden bg-[#1A3A2F] min-h-[720px] md:min-h-[88vh] flex items-end">
          <img src="/images/cookingClass.png" alt="Atlas Mountains Ourika Valley" fetchPriority="high" decoding="async" className="absolute inset-0 
          w-full h-full object-cover opacity-[0.72]" loading="eager"/>

          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(75% 0.183 55.934)] via-[oklch(93.8% 0.127 124.321)]/30 to-transparent" />
          
<div className="absolute top-6 left-6 right-6 flex items-center justify-between">
  <Badge>
    <span className="w-2 h-2 rounded-full bg-[#D9773A] animate-pulse"/>
    {t.hero.badge}
  </Badge>
  <div className="hidden md:flex items-center gap-4 text-[11px] text-white/70">
    <MapPin className="w-3.5 h-3.5"/>
    31.316°N, 7.780°W • Tnine Ourika
  </div>
</div>

          {/* changer */}
            
          {/* <div className="relative p-8 lg:p-12 w-full grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-end"> */}
          <div className="relative z-10 p-5 pt-32 sm:p-8 sm:pt-32 lg:p-12 w-full grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-10 items-end">
          
            <div>
              {/* <h1 className="font-display text-[42px] lg:text-[72px] font-[640] leading-[0.9] tracking-[-0.04em] text-white whitespace-pre-line">{t.hero.title}</h1> */}
               <h1 className="font-display text-[clamp(2.5rem,9vw,4.5rem)] lg:text-[72px] font-[640] leading-[0.98] tracking-[-0.04em] text-white whitespace-pre-line">{t.hero.title}</h1>
              
              <p className="text-[16px] lg:text-[18px] leading-[1.5] text-white/75 max-w-[48ch] mt-6">{t.hero.subtitle}</p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link to="/experiences" className="h-12 px-7 rounded-full bg-[#FFFBF2] text-[#1A3A2F] font-[700] text-[14px] inline-flex items-center gap-2 hover:bg-white transition">{t.hero.ctaPrimary}<ArrowUpRight className="w-4 h-4"/></Link>
                <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" className="h-12 px-6 rounded-full bg-white/10 backdrop-blur text-white border border-white/20 font-[600] text-[14px] inline-flex items-center gap-2 hover:bg-white/15 transition"><span className="w-7 h-7 rounded-full bg-white text-[#1A3A2F] grid place-items-center"><Play className="w-3.5 h-3.5 fill-[#1A3A2F] ml-[1px]"/></span>{t.hero.ctaSecondary}</a>
              </div>
            </div>
            <div className="lg:justify-self-end w-full lg:max-w-[360px]">
              <div className="rounded-[20px] bg-white/10 backdrop-blur-xl border border-white/15 p-5 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <img src="/images/woman.jpg" alt="host" className="w-10 h-10 rounded-full object-cover"/>
                  <div><div className="text-[13px] font-[700] tracking-tight">Organizado por Hicham, Fatima & Hossain</div><div className="text-[11px] text-white/60">Berber families • Since 2014</div></div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {t.hero.stats.map((s:any,i:number)=>(
                    <div key={i} className="rounded-[14px] bg-white/10 p-3 border border-white/10"><div className="font-display text-[18px] font-[700] leading-none">{s.k}</div><div className="text-[10px] text-white/60 mt-1 leading-[1.2]">{s.v}</div></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* trust strip */}
        <div className="mt-4 rounded-full border border-black/5 bg-white px-6 py-3 flex flex-wrap gap-x-6 gap-y-2 items-center justify-between text-[12px] text-[#8A7D6B]">
          <span className="flex items-center gap-2"><span className="w-6 h-6 rounded-full bg-[#F5EBDC] grid place-items-center text-[#1A3A2F]"><Check className="w-3.5 h-3.5"/></span>{t.headlines.badge1}</span>
          <span className="flex items-center gap-2"><Star className="w-4 h-4 fill-[#D9773A] text-[#D9773A]"/>{t.headlines.badge2}</span>
        </div>
      </section>

      {/* Experiences */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
  <div className="flex items-center gap-2 text-[11px] font-[800] tracking-[0.14em] uppercase text-[#D9773A]">
    <Leaf className="w-4 h-4" /> {t.headlines.experience}
  </div>

  <h2 className="font-display text-[36px] lg:text-[52px] font-[620] leading-[0.95] tracking-[-0.03em] mt-3">
    {t.headlines.travel.split(',')[0]},<br />
    {t.headlines.travel.split(',')[1]?.trim()}
  </h2>
</div>
          <p className="max-w-[36ch] text-[14px] leading-[1.6] text-[#8A7D6B]">
           {t.headlines.description}
            </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map(exp=><ExperienceCard key={exp.id} exp={exp}/>)}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/experiences" className="h-12 px-7 rounded-full bg-[#1A3A2F] text-white font-[650] text-[14px] inline-flex items-center gap-2">{t.common.viewAll}<ArrowUpRight className="w-4 h-4"/></Link>
          <Link to="/half-day-tours" className="h-12 px-7 rounded-full bg-white border border-black/10 font-[600] text-[14px] inline-flex items-center gap-2"><Clock className="w-4 h-4"/> {t.fullHalf.button1}</Link>
          <Link to="/full-day-tours" className="h-12 px-7 rounded-full bg-[#F5EBDC] border border-black/5 font-[600] text-[14px] inline-flex items-center gap-2"><Mountain className="w-4 h-4"/> {t.fullHalf.button2}</Link>
        </div>
      </section>

      {/* Split storytelling */}
      <section className="bg-white border-y border-black/5">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img src="/images/asguine_pueblo_atlas_mountains.png" alt="Berber village" className="rounded-[28px] aspect-[4/3] object-cover w-full" loading="lazy"/>
            <div className="absolute -bottom-6 -right-6 bg-[#FFFBF2] rounded-[20px] p-4 border border-black/5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] max-w-[240px]">
              <div className="flex items-center gap-2 text-[11px] font-[800] uppercase tracking-wide text-[#D9773A]"><Heart className="w-4 h-4"/> Community Impact</div>
              <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                <div><div className="font-display text-[20px] font-[700]">27</div><div className="text-[10px] text-[#8A7D6B]">families</div></div>
                <div><div className="font-display text-[20px] font-[700]">€182k</div><div className="text-[10px] text-[#8A7D6B]">to locals</div></div>
                <div><div className="font-display text-[20px] font-[700]">100%</div><div className="text-[10px] text-[#8A7D6B]">direct</div></div>
              </div>
            </div>
          </div>
          <div>
  <Badge>{t.section2.badge}</Badge>

  <h2 className="font-display text-[36px] lg:text-[48px] font-[600] leading-[0.95] tracking-[-0.03em] mt-4">
    {t.section2.title}
  </h2>

  <p className="text-[15px] leading-[1.7] text-[#5A5348] mt-5">
    {t.section2.description}
  </p>

  <div className="grid sm:grid-cols-2 gap-4 mt-8">
    {[
      { icon: HomeIcon, ...t.section2.features[0] },
      { icon: Leaf, ...t.section2.features[1] },
      { icon: UtensilsCrossed, ...t.section2.features[2] },
      { icon: Droplets, ...t.section2.features[3] },
    ].map((f, i) => (
      <div
        key={i}
        className="rounded-[18px] bg-[#FFFBF2] border border-black/5 p-4"
      >
        <f.icon className="w-5 h-5 text-[#D9773A]" />
        <div className="font-[700] text-[14px] mt-2">{f.title}</div>
        <div className="text-[12px] leading-[1.5] text-[#8A7D6B] mt-1">
          {f.description}
        </div>
      </div>
    ))}
  </div>
</div>
        </div>
      </section>

      {/* Half vs Full */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-5">

  {/* HALF-DAY TOURS */}
  <Link to="/half-day-tours" className="group relative rounded-[28px] overflow-hidden min-h-[360px] flex items-end p-8 bg-[#1A3A2F]">
    <img
      src="/images/farm.jpg"
      alt="Half-day tour"
      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-[1.03] transition duration-[1000ms]"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"/>

    <div className="relative text-white">
      <div className="inline-flex px-3 py-1 rounded-full bg-white text-[#1A3A2F] text-[11px] font-[800] uppercase">
        {t.section3.halfDay.badge}
      </div>

      <h3 className="font-display text-[32px] font-[600] leading-[0.95] mt-3">
        {t.section3.halfDay.title}<br/>
        {t.section3.halfDay.subtitle}
      </h3>

      <p className="text-white/70 text-[13px] mt-2 max-w-[32ch]">
        {t.section3.halfDay.description}
      </p>

      <div className="mt-4 h-10 px-5 rounded-full bg-white text-[#1A3A2F] inline-flex items-center gap-2 text-[13px] font-[700]">
        {t.section3.halfDay.button}
        <ArrowUpRight className="w-4 h-4"/>
      </div>
    </div>
  </Link>

  {/* FULL-DAY TOURS */}
  <Link to="/full-day-tours" className="group relative rounded-[28px] overflow-hidden min-h-[360px] flex items-end p-8 bg-[#D9773A]">
    <img
      src="/images/hiking.jpg"
      alt="Full-day tour"
      className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-[1.03] transition duration-[1000ms]"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"/>

    <div className="relative text-white">
      <div className="inline-flex px-3 py-1 rounded-full bg-[#1A3A2F] text-white text-[11px] font-[800] uppercase">
        {t.section3.fullDay.badge}
      </div>

      <h3 className="font-display text-[32px] font-[600] leading-[0.95] mt-3">
        {t.section3.fullDay.title}<br/>
        {t.section3.fullDay.subtitle}
      </h3>

      <p className="text-white/80 text-[13px] mt-2 max-w-[32ch]">
        {t.section3.fullDay.description}
      </p>

      <div className="mt-4 h-10 px-5 rounded-full bg-[#1A3A2F] text-white inline-flex items-center gap-2 text-[13px] font-[700]">
        {t.section3.fullDay.button}
        <ArrowUpRight className="w-4 h-4"/>
      </div>
    </div>
  </Link>

</section>

      {/* Reviews */}
      <section className="bg-[#F5EBDC] border-y border-black/5 py-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6 flex-wrap">
           <h2 className="font-display text-[32px] lg:text-[44px] font-[600] leading-[0.95] tracking-[-0.02em]">
  {t.section3.fullDay.titleSec.split(',')[0]},<br />
  {t.section3.fullDay.titleSec.split(',')[1]?.trim()}
</h2>
            <div className="flex items-center gap-2 text-[13px]"><span className="w-8 h-8 rounded-full bg-[#1A3A2F] text-white grid place-items-center"><Star className="w-4 h-4 fill-white"/></span>4.94/5 from 2,400+ reviews on Google</div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {reviewsData.map((r,i)=>(
              <div key={i} className="bg-white rounded-[20px] border border-black/5 p-5">
                <div className="flex items-center gap-1 text-[#D9773A]">{Array.from({length:5}).map((_,j)=><Star key={j} className="w-4 h-4 fill-[#D9773A]"/>)}</div>
                <p className="text-[14px] leading-[1.5] mt-3">“{r.text[l as 'en'] ?? r.text.en}”</p>
                <div className="flex items-center gap-2 mt-4">
                  {/* <div className="w-8 h-8 rounded-full bg-[#F5EBDC] overflow-hidden"><img src={r.avatar} alt={r.name} className="w-full h-full object-cover"/></div> */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  r.gender === 'female'
                    ? 'bg-[#F5EBDC] text-[#D9773A]'
                    : 'bg-[#E8EFE9] text-[#1A3A2F]'
                }`}>
                  <UserRound className="w-4 h-4" />
                </div>
                  
                  <div><div className="text-[13px] font-[700]">{r.name}</div><div className="text-[11px] text-[#8A7D6B]">{r.country}</div></div></div>
              </div>
            ))}
          </div>
        </div>
        
      </section>

      {/* Map & Contact strip */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 py-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
        <div className="rounded-[24px] overflow-hidden border border-black/10 bg-white">
       
          <iframe title="Ourika Valley map" src="https://www.openstreetmap.org/export/embed.html?bbox=-7.85%2C31.25%2C-7.68%2C31.38&layer=mapnik&marker=31.316%2C-7.78" className="w-full h-[420px] border-0" loading="lazy"/>
          <div className="p-4 flex items-center justify-between text-[12px]"><span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#D9773A]"/>{t.map.badge}</span><a href="https://maps.google.com/?q=Ourika+Valley" target="_blank" className="px-3 py-1.5 rounded-full bg-[#1A3A2F] text-white font-[600]">{t.map.btn3}</a></div>
        </div>
        <div>
          <h3 className="font-display text-[30px] font-[600] leading-[1] tracking-tight">{t.map.title.split(',')[0]},<br />{t.map.title.split(',')[1]?.trim()}</h3>

          <p className="text-[14px] leading-[1.6] text-[#8A7D6B] mt-4">{t.map.description}</p>
          <div className="mt-6 grid gap-3">
            <a href={WA_LINK('Hi! Can you help me choose between half-day and full-day?')} target="_blank" className="h-14 rounded-full bg-[#1A3A2F] text-white flex items-center justify-between px-6 font-[650] text-[14px]"><span className="flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-white/15 grid place-items-center">💬</span>{t.map.btn1}</span><ArrowUpRight className="w-5 h-5"/></a>
            <Link to="/contact" className="h-14 rounded-full bg-white border border-black/10 flex items-center justify-between px-6 font-[600] text-[14px]"><span>{t.map.btn2}</span><Mail className="w-5 h-5"/></Link>
          </div>
        </div>
         {/* <FAQSection /> */}
      </section>
    </main>
  );
}


function ExperiencesPage() {
  const { lang } = useContext(LangContext);
  const l = lang as 'en' | 'fr' | 'es';

  const [filter, setFilter] = useState<
    'all' | 'half-day' | 'full-day' | 'cultural' | 'nature' | 'Sahara-Desert'>('all');

  // const filtered = useMemo(
  //   () =>
  //     filter === 'all'
  //       ? experiences
  //       : experiences.filter(e => e.category.includes(filter)),[filter]
    
  //);
   const filtered = useMemo(()=> filter==='all'? experiences : experiences.filter(e=>e.category===filter), [filter]);
  const t = dict[l].experiencesPage;

  return (
    <main className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Badge>{t.badge}</Badge>

          <h1 className="font-display text-[40px] lg:text-[56px] font-[650] leading-[0.9] tracking-[-0.04em] mt-4">
            {t.title.split(',')[0]},<br />
            {t.title.split(',')[1]?.trim()}
          </h1>
        </div>

        <div className="flex gap-2 flex-wrap p-1 rounded-full bg-white border border-black/5">
          {(
            [
              'all',
              'half-day',
              'full-day',
              'cultural',
              'nature',
              'Sahara-Desert',
            ] as const
          ).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 h-9 rounded-full text-[12px] font-[700] uppercase tracking-[0.06em] transition ${
                filter === f
                  ? 'bg-[#1A3A2F] text-white'
                  : 'text-[#8A7D6B] hover:bg-[#F5EBDC] hover:text-[#1A3A2F]'
              }`}
            >
              {t.filters[f]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(e => (
          <ExperienceCard key={e.id} exp={e} />
        ))}
      </div>

      <div className="mt-12 rounded-[20px] bg-[#1A3A2F] text-[#F5EBDC] p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="text-[14px] leading-[1.5] max-w-[50ch]">
          <strong className="text-white"></strong> {t.seoText}
        </div>

        <a
          href={WA_LINK(t.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 px-6 rounded-full bg-[#D9773A] text-white font-[650] text-[13px] inline-flex items-center gap-2"
        >
          {t.recommendationBtn}
        </a>
      </div>
    </main>
  );
}


// HALF-DAY PAGE
function HalfDayPage() {
  const list = experiences.filter(e =>
    e.category.includes('half-day')
  );

  const { t } = useContext(LangContext);

  return (
    <main className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">
      <div className="rounded-[28px] overflow-hidden bg-[#1A3A2F] relative min-h-[320px] flex items-end p-10">
        <img
          src="/images/ourika_valley_mountains.png"
          alt="medio día"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="relative text-white max-w-[60ch]">
          <Badge>{t.halfDaypage.badge}</Badge>

          <h1 className="font-display text-[44px] font-[640] leading-[0.9] tracking-tight mt-4">
            {t.halfDaypage.title}
          </h1>

          <p className="text-white/70 text-[15px] leading-[1.5] mt-4">
            {t.halfDaypage.description}
          </p>
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map(e => (
          <ExperienceCard key={e.id} exp={e} />
        ))}
      </div>
    </main>
  );
}


// FULL-DAY PAGE
function FullDayPage() {
  // const list = experiences.filter(e =>
  //   e.category.includes('full-day')
  // );
   const list = experiences.filter(e=>e.category==='full-day')

  const { t } = useContext(LangContext);

  return (
    <main className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">
      <div className="rounded-[28px] overflow-hidden bg-[#1A3A2F] relative min-h-[320px] flex items-end p-10">
        <img
          src="/images/fullhero.jpg"
          alt="día completo"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <div className="relative text-white max-w-[60ch]">
          <Badge>{t.fullDayPage.badge}</Badge>

          <h1 className="font-display text-[44px] font-[640] leading-[0.9] tracking-tight mt-4">
            {t.fullDayPage.title}
          </h1>

          <p className="text-white/80 text-[15px] leading-[1.5] mt-4">
            {t.fullDayPage.description}
          </p>
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map(e => (
          <ExperienceCard key={e.id} exp={e} />
        ))}
      </div>
    </main>
  );
}


// SAHARA DESERT PAGE
function SaharaDesertPage() {
  const { t } = useContext(LangContext);

  // const list = experiences.filter(e =>
  //   e.category.includes('Sahara-Desert')
  // );
  const list = experiences.filter(
    e => e.category === 'Sahara-Desert'
  );
  return (
    <main className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">
      <div className="rounded-[28px] overflow-hidden bg-[#D9773A] relative min-h-[320px] flex items-end p-10">
        <img
          src="/images/sahara/fulldaytours.jpg"
          alt="desierto del Sáhara"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <div className="relative text-white max-w-[60ch]">
          <Badge>{t.saharaPage.badge}</Badge>

          <h1 className="font-display text-[44px] font-[640] leading-[0.9] tracking-tight mt-4">
            {t.saharaPage.title}
          </h1>

          <p className="text-white/80 text-[15px] leading-[1.5] mt-4">
            {t.saharaPage.description}
          </p>
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map(e => (
          <ExperienceCard key={e.id} exp={e} />
        ))}
      </div>
    </main>
  );
}

//sahara desert card

function ExperienceDetailPage() {
  const { slug } = useParams();
  const { lang } = useContext(LangContext);
  const l = lang as 'en'|'fr'|'es';
  const exp = experiences.find(e=>e.slug===slug);
  const navigate = useNavigate();
  if (!exp) return <div className="p-20 text-center">Experience not found. <Link to="/experiences" className="underline">Back to experiences</Link></div>;

  return (
    <main className="max-w-[1280px] mx-auto px-6 lg:px-8 py-8">
      <button onClick={()=>navigate(-1)} className="mb-6 inline-flex items-center gap-2 text-[13px] font-[600] text-[#8A7D6B] hover:text-[#1A3A2F]"><ChevronRight className="w-4 h-4 rotate-180"/>Back</button>

      <div className="grid lg:grid-cols-[1.45fr_0.9fr] gap-8 items-start">
        <div>
          <div className="flex flex-wrap gap-2 mb-4"><Badge>{exp.category}</Badge><Badge><Clock className="w-3 h-3"/>{exp.duration}</Badge><Badge><Users className="w-3 h-3"/>{exp.groupSize}</Badge></div>
          <h1 className="font-display text-[36px] lg:text-[52px] font-[680] leading-[0.92] tracking-[-0.04em]">{exp.title[l]}</h1>
          <p className="text-[16px] leading-[1.6] text-[#5A5348] mt-4 max-w-[60ch]">{exp.longDesc[l]}</p>

          <div className="mt-6 grid grid-cols-3 gap-3 max-w-[520px]">
            <div className="rounded-[16px] bg-white border border-black/5 p-3"><div className="text-[11px] uppercase tracking-wide font-[700] text-[#8A7D6B]">Rating</div><div className="flex items-center gap-1 mt-1 font-[700]"><Star className="w-4 h-4 fill-[#1A3A2F]"/>{exp.rating} ({exp.reviewsCount})</div></div>
            <div className="rounded-[16px] bg-white border border-black/5 p-3"><div className="text-[11px] uppercase tracking-wide font-[700] text-[#8A7D6B]">Difficulty</div><div className="mt-1 font-[700] text-[14px]">{exp.difficulty}</div></div>
            <div className="rounded-[16px] bg-[#F5EBDC] border border-black/5 p-3"><div className="text-[11px] uppercase tracking-wide font-[700] text-[#8A7D6B]">Price</div><div className="mt-1 font-display font-[750] text-[18px]">€{exp.price}/pp</div></div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {exp.gallery.map((img,i)=>(
              <img key={i} src={img} alt={`${exp.title[l]} ${i}`} loading="lazy" className={`rounded-[18px] object-cover w-full ${i===0?'col-span-3 aspect-[16/9]':'aspect-[4/3]'}`}/>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="font-display text-[22px] font-[650] flex items-center gap-2"><Sparkles className="w-5 h-5 text-[#D9773A]"/>Highlights</h3>
            <div className="mt-4 flex flex-wrap gap-2">{exp.highlights[l].map((h,i)=><span key={i} className="px-3 py-1.5 rounded-full bg-white border border-black/10 text-[13px]">{h}</span>)}</div>
          </div>

          <div className="mt-10">
            <h3 className="font-display text-[22px] font-[650]">Itinerary</h3>
            <div className="mt-4 grid gap-3">
              {exp.itinerary.map((it,i)=>(
                <div key={i} className="flex gap-4 bg-white rounded-[16px] border border-black/5 p-4">
                  <div className="shrink-0 w-16 text-[12px] font-[800] tracking-wide uppercase text-[#D9773A]">{it.time}</div>
                  <div><div className="font-[700] text-[14px]">{it.title[l]}</div><div className="text-[13px] text-[#8A7D6B] mt-1">{it.desc[l]}</div></div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <div className="rounded-[18px] bg-[#F5EBDC] border border-black/5 p-5"><h4 className="font-[750] text-[13px] uppercase tracking-wide flex items-center gap-2"><Check className="w-4 h-4 text-[#1A3A2F]"/>Included</h4><ul className="mt-3 grid gap-1.5 text-[13px] text-[#5A5348]">{exp.included[l].map((x,i)=><li key={i} className="flex gap-2"><span className="text-[#1A3A2F]">•</span>{x}</li>)}</ul></div>
            <div className="rounded-[18px] bg-white border border-black/10 p-5"><h4 className="font-[750] text-[13px] uppercase tracking-wide text-[#8A7D6B]">Not included</h4><ul className="mt-3 grid gap-1.5 text-[13px] text-[#8A7D6B]">{exp.notIncluded[l].map((x,i)=><li key={i}>• {x}</li>)}</ul></div>
          </div>

          
        </div>

        <div className="lg:sticky top-[90px]">
          <BookingWidget exp={exp}/>
          <div className="mt-4 rounded-[18px] bg-[#1A3A2F] text-white p-4 flex gap-3 text-[12px] leading-[1.5]"><Quote className="w-5 h-5 shrink-0 text-[#D9773A]"/>“{exp.shortDesc[l]} — small groups, direct support to families, free cancellation 24h before.”</div>
        </div>
        <div className="mt-12">
             <h3 className="font-display text-[20px] font-[600]">You may also like</h3>
             <div className="mt-4 grid md:grid-cols-2 gap-4">{experiences.filter(e=>e.id!==exp.id).slice(0,2).map(e=><ExperienceCard key={e.id} exp={e}/>)}</div>
           </div> 
      </div>
    </main>
  );
}

// function GalleryPage() {
//   const imgs = [,"/images/cooking.jpg","/images/waterfall.jpg","/images/mint-tea.jpg","/images/bread.jpg","/images/cooperative.jpg","/images/hiking.jpg","/images/ourika-river.jpg","/images/farm.jpg","/images/spices.jpg","/images/village2.jpg",];
//   return (
//     <main className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">
//       <h1 className="font-display text-[42px] font-[650] leading-[0.9] tracking-tight">Gallery — Atlas light, Berber life.</h1>
//       <p className="text-[14px] text-[#8A7D6B] mt-3 max-w-[50ch]">All photos by travelers & families (no stock staging). Optimized WebP, lazy-loaded, shot on iPhone & Fuji.</p>
//       <div className="mt-8 masonry">
//         {imgs.map((src,i)=><img key={i} src={src} alt={`Ourika gallery ${i}`} loading="lazy" className="w-full rounded-[18px] border border-black/5"/>)}
//       </div>
//     </main>
//   );
// }




function ContactPage() {
  const [sent,setSent]=useState(false);
   const { t, lang } = useContext(LangContext);
  return (
    <main className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 grid lg:grid-cols-[1fr_0.9fr] gap-10">

<div>
  <Badge>{t.contact.badge}</Badge>

  <h1 className="font-display text-[42px] font-[650] leading-[0.9] tracking-tight mt-4">
    {t.contact.title}
  </h1>

  <div className="mt-8 grid sm:grid-cols-2 gap-4">

    {/* WhatsApp / Phone */}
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

    {/* Email */}
    <div className="rounded-[18px] bg-white border border-black/5 p-5">
      <div className="text-[12px] font-[800] uppercase tracking-wide text-[#8A7D6B] flex items-center gap-2">
        <Mail className="w-4 h-4 text-[#D9773A]" />
        {t.contact.emailTitle}
      </div>

      <div className="font-[600] mt-2">
        hola@atlas-desierto.com
      </div>

      <div className="text-[12px] text-[#8A7D6B] mt-1">
        {t.contact.emailInfo}
      </div>
    </div>

  </div>

  {/* Map */}
  <div className="mt-6 rounded-[18px] overflow-hidden border border-black/10">
    <iframe
      title={t.contact.mapTitle}
      src="https://www.openstreetmap.org/export/embed.html?bbox=-7.85%2C31.25%2C-7.68%2C31.38&layer=mapnik&marker=31.316%2C-7.78"
      className="w-full h-[320px] border-0"
      loading="lazy"
    />
  </div>
</div>


  
<form
  onSubmit={e => {
    e.preventDefault();
    setSent(true);
  }}
  className="bg-white rounded-[24px] border border-black/5 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.05)]"
>
  {sent ? (
    <div className="text-center py-16">
      <div className="w-14 h-14 rounded-full bg-[#8FBDA3]/20 grid place-items-center mx-auto mb-4">
        <Check className="w-7 h-7 text-[#1A3A2F]" />
      </div>

      <h3 className="font-display text-[22px] font-[650]">
        {t.contact.successTitle}
      </h3>

      <p className="text-[13px] text-[#8A7D6B] mt-2">
        {t.contact.successText}
      </p>
    </div>
  ) : (
    <>
      <h3 className="font-display text-[20px] font-[650]">
        {t.contact.formTitle}
      </h3>

      <div className="mt-6 grid gap-4">
        <div className="grid grid-cols-2 gap-3">
          <input
            required
            placeholder={t.contact.name}
            className="h-11 rounded-full border border-black/10 px-4 text-[14px]"
          />

          <input
            required
            placeholder={t.contact.people}
            type="number"
            min={1}
            className="h-11 rounded-full border border-black/10 px-4 text-[14px]"
          />
        </div>

        <input
          required
          type="email"
          placeholder={t.contact.email}
          className="h-11 rounded-full border border-black/10 px-4 text-[14px]"
        />

        <input
          placeholder={t.contact.date}
          type="date"
          className="h-11 rounded-full border border-black/10 px-4 text-[14px]"
        />

        <textarea
          required
          placeholder={t.contact.message}
          rows={5}
          className="rounded-[16px] border border-black/10 p-4 text-[14px] resize-none"
        />
      </div>

      <button
        type="submit"
        className="mt-6 w-full h-[48px] rounded-full bg-[#D9773A] text-white font-[700] text-[14px] hover:bg-[#B85C24] transition"
      >
        {t.contact.submit}
      </button>

      <a
        href={WA_LINK(t.contact.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 w-full h-[48px] rounded-full border border-black/10 font-[600] text-[14px] grid place-items-center"
      >
        {t.contact.whatsappLink}
      </a>

      <p className="text-[11px] text-[#8A7D6B] text-center mt-4">
        {t.contact.privacy}
      </p>
    </>
  )}
</form>

</main>
  );
}

function ScrollTop() {
  const loc = useLocation();
  useEffect(()=>{ window.scrollTo(0,0); },[loc.pathname]);
  return null;
}

export default function App() {
                return (
                  <LangProvider>
                    <BrowserRouter>
                      <ScrollTop />

                      <div className="min-h-screen bg-[#FFFBF2] text-[#1A3A2F] selection:bg-[#D9773A]/20">

                        <Header />

                        {/* Main pages */}
                        <Routes>
                          <Route path="/" element={<HomePage />} />
                          <Route path="/experiences" element={<ExperiencesPage />} />
                          <Route path="/experiences/:slug" element={<ExperienceDetailPage />} />
                          <Route path="/half-day-tours" element={<HalfDayPage />} />
                          <Route path="/full-day-tours" element={<FullDayPage />} />
                          <Route path="/sahara-desert" element={<SaharaDesertPage />} />
                        </Routes>

                        <Footer />

                        {/* WhatsApp floating button */}
                        <a
                          href={WA_LINK("Salam! I found you on Atlas & Desierto website")}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="WhatsApp"
                          className="fixed bottom-5 right-5 z-[60] w-[56px] h-[56px] rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(0,0,0,0.25)] grid place-items-center hover:scale-[1.05] transition"
                        >
                          <span className="text-[24px]">💬</span>
                        </a>

                      </div>
                    </BrowserRouter>
                  </LangProvider>
                );
              }
