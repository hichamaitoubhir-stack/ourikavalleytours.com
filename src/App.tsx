import React, { useState, useContext, useEffect, useMemo } from 'react';

import { BrowserRouter, Routes, Route, Link, useParams, useNavigate,useSearchParams , useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, Users, MapPin, ArrowUpRight, Menu, X, Timer,CalendarClock,
  Mountain, UtensilsCrossed, Droplets, Home as HomeIcon,
  Leaf, Heart, Quote, Check, Shield, Calendar,
  Mail, Phone, Instagram, Facebook, Youtube,
  ChevronRight, Play, Sparkles,
Home,
  Compass,
  Sun,
  CalendarDays,
  BookOpen,
    
  ChevronLeft,
 
 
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
import BookingWidget from "./lib/BookingWidget";
import  ContactPage from './lib/contactpage';
import Blog from "./blog/Blog";
import './app.css';
import { FAQ } from './components/FAQ';
import { FAQS } from './components/datafaqs';
import { HOME_FAQS, HOME_FAQ_TITLES } from './components/homefaqs';
import WhyPrivateTour from './components/WhyPrivateTour';
import { blogArticles } from './blog/blogData';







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
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setLangOpen(false);
  }, [loc.pathname]);

const links = [
  { to: '/', label: t.nav.home, icon: Home },
  { to: '/experiences', label: 'Experiences', icon: Compass },
  { to: '/full-day-tours-from-marrakesh', label: 'Full Day', icon: CalendarDays },
  { to: '/desert-tours-from-marrakesh', label: 'Desert Tours', icon: Mountain },
  { to: '/blog', label: 'Blog', icon: BookOpen },
  { to: '/contact', label: 'Contact', icon: Mail },
];

  const languages = [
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
  ] as const;

  const currentLanguage = languages.find((l) => l.code === lang) || languages[0];
  const otherLanguages = languages.filter((l) => l.code !== lang);

  const isActive = (path: string) =>
    path === '/'
      ? loc.pathname === '/'
      : loc.pathname === path || loc.pathname.startsWith(path + '/');

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? 'bg-[#FFFBF2]/95 backdrop-blur-2xl shadow-[0_8px_35px_rgba(26,58,47,0.07)]'
            : 'bg-[#FFFBF2]/70 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">

          {/* Main navbar */}
          <div className="flex h-[76px] items-center justify-between">

            {/* Logo */}
            <div className="shrink-0">
              <Logo />
            </div>

            {/* Desktop navigation */}
            <nav className="hidden lg:flex items-center gap-1 rounded-full border border-[#1A3A2F]/[0.06] bg-white/65 p-1.5 shadow-sm">
              {links.map((l) => {
                const active = isActive(l.to);

                return (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={`relative px-3.5 py-2 rounded-full text-[12px] font-semibold tracking-wide transition-all duration-200 ${
                      active
                        ? 'bg-[#1A3A2F] text-white shadow-sm'
                        : 'text-[#1A3A2F]/65 hover:text-[#1A3A2F] hover:bg-[#F5EBDC]'
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2.5">

              {/* Language selector */}
              <div className="relative hidden lg:block">
                <button
                  type="button"
                  onClick={() => setLangOpen(!langOpen)}
                  className="flex items-center gap-2 rounded-full border border-[#1A3A2F]/10 bg-white/70 p-1.5 pr-3 hover:bg-white transition"
                  aria-label="Change language"
                >
                  <img
                    src={currentLanguage.flag}
                    alt={currentLanguage.label}
                    className="h-7 w-7 rounded-full object-cover"
                  />
                  <span className="text-[11px] font-bold uppercase text-[#1A3A2F]">
                    {lang}
                  </span>
                  <ChevronRight
                    className={`h-3 w-3 text-[#1A3A2F]/50 transition-transform ${
                      langOpen ? 'rotate-90' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      className="absolute right-0 top-full mt-3 w-44 rounded-2xl border border-[#1A3A2F]/10 bg-[#FFFBF2] p-2 shadow-xl"
                    >
                      {otherLanguages.map((item) => (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => {
                            setLang(item.code);
                            setLangOpen(false);
                          }}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#1A3A2F] hover:bg-[#F5EBDC] transition"
                        >
                          <img
                            src={item.flag}
                            alt={item.label}
                            className="h-7 w-7 rounded-full object-cover"
                          />
                          {item.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={WA_LINK('Salam! I want to know about Ourika experiences.')}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex h-11 items-center gap-2 rounded-full bg-[#D9773A] px-5 text-[12px] font-bold text-white shadow-[0_4px_14px_rgba(217,119,58,0.18)] hover:bg-[#B85C24] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                {t.common.whatsapp}
              </a>

              {/* Mobile menu button */}
              <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                className={`lg:hidden grid h-11 w-11 place-items-center rounded-full transition-all ${
                  open
                    ? 'bg-[#D9773A] text-white'
                    : 'bg-[#1A3A2F] text-white hover:bg-[#254B3D]'
                }`}
              >
                {open ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile navigation */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="xl:hidden overflow-hidden"
              >
                <div className="pb-5 pt-2">

                  {/* Menu links */}
                  <div className="lg:hidden rounded-[24px] border border-[#1A3A2F]/[0.06] bg-white/65 p-2">
                    {links.map((l, index) => {
                      const Icon = l.icon;
                      const active = isActive(l.to);

                      return (
                        <motion.div
                          key={l.to}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.025 }}
                        >
                          <Link
                            to={l.to}
                            className={`flex items-center justify-between rounded-xl px-3 py-3 transition ${
                              active
                                ? 'bg-[#1A3A2F] text-white'
                                : 'text-[#1A3A2F] hover:bg-[#F5EBDC]'
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <Icon className={`h-[17px] w-[17px] ${
                                active ? 'text-[#E9A46F]' : 'text-[#1A3A2F]/50'
                              }`} />
                              <span className="text-[14px] font-semibold">
                                {l.label}
                              </span>
                            </span>

                            <ChevronRight className={`h-4 w-4 ${
                              active ? 'text-white/50' : 'text-[#1A3A2F]/25'
                            }`} />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Mobile languages */}
                  <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#1A3A2F]/[0.06] bg-white/65 p-3">
                    <span className="text-[11px] font-bold  tracking-[0.12em] text-[#1A3A2F]/45">
                      Ourika Valley Tours - {new Date().getFullYear()}
                    </span>

                    <div className="flex items-center gap-2">
                      {languages.map((item) => (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => setLang(item.code)}
                          title={item.label}
                          aria-label={item.label}
                          aria-pressed={lang === item.code}
                          className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                            lang === item.code
                              ? 'bg-[#1A3A2F] ring-2 ring-[#D9773A] ring-offset-2 ring-offset-[#FFFBF2]'
                              : 'bg-white hover:scale-105'
                          }`}
                        >
                          <img
                            src={item.flag}
                            alt={item.label}
                            className="h-6 w-6 rounded-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mobile WhatsApp button */}
                  <a
                    href={WA_LINK('Salam! I want to know about Ourika experiences.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full bg-[#D9773A] text-sm font-bold text-white shadow-md hover:bg-[#B85C24] transition"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                    {t.common.whatsapp}
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Header spacing */}
      <div className="h-[76px]" />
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
  // Booking Widget
  <BookingWidget exp={exp} />
}




// Pages
function HomePage() {

  const { t, lang } = useContext(LangContext);
  const l = lang as 'en'|'fr'|'es';
  const currentLang = (['en', 'fr', 'es'].includes(lang) ? lang : 'en') as 'en' | 'fr' | 'es';
const faqContent = HOME_FAQ_TITLES[currentLang];
  const featured = experiences.filter(e=>e.featured);
  return (
    
    <main>
      {/* <WinterPromotionBar /> */}
      {/* HERO */}
      <section className="relative max-w-[1280px] mx-auto px-6 lg:px-8 pt-2">
        <div className="relative rounded-[28px] md:rounded-[32px] overflow-hidden bg-[#1A3A2F] min-h-[720px] md:min-h-[88vh] flex items-end">
          <img src="/images/ourika valley tours and excursions/merzouga-sahara-sunset-over-sand-dunes.avif" alt="Atlas Mountains Ourika Valley" fetchPriority="high" decoding="async" 
          className="absolute inset-0 w-full h-full object-cover object-[85%_center] sm:object-center opacity-[0.72]" loading="eager"/>
          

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
               <h1 className="font-display text-[clamp(2rem,9vw,4.5rem)] lg:text-[55px] font-[640] leading-[0.98] tracking-[-0.04em] text-white whitespace-pre-line">{t.hero.title}</h1>
              
              <p className="text-[16px] lg:text-[18px] leading-[1.5] text-white/75 max-w-[48ch] mt-6">{t.hero.subtitle}</p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link to="/experiences" className="h-12 px-7 rounded-full bg-[#FFFBF2] text-[#1A3A2F] font-[700] text-[14px] inline-flex items-center gap-2 hover:bg-white transition">{t.hero.ctaPrimary}<ArrowUpRight className="w-4 h-4"/></Link>
                {/* <a href="https://www.youtube.com/watch?v=GK8EHEZQlcE" target="_blank" className="h-12 px-6 rounded-full bg-white/10 backdrop-blur text-white border border-white/20 font-[600] text-[14px] inline-flex items-center gap-2 hover:bg-white/15 transition"><span className="w-7 h-7 rounded-full bg-white text-[#1A3A2F] grid place-items-center"><Play className="w-3.5 h-3.5 fill-[#1A3A2F] ml-[1px]"/></span>{t.hero.ctaSecondary}</a> */}
              </div>
            </div>
            <div className="lg:justify-self-end w-full lg:max-w-[360px]">
              <div className="rounded-[20px] bg-white/10 backdrop-blur-xl border border-white/15 p-5 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <img src="/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-camel-ridingtours.avif" alt="host" className="w-10 h-10 rounded-full object-cover"/>
                  <div><div className="text-[13px] font-[700] tracking-tight">Organized by local families</div><div className="text-[11px] text-white/60">Local guides • Since 2020</div></div>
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

  <h2 className="font-display text-[36px] lg:text-[42px] font-[620] leading-[0.95] tracking-[-0.03em] mt-3 whitespace-pre-line">
  {t.headlines.travel}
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
          <Link to="/full-day-tours-from-marrakesh" className="h-12 px-7 rounded-full bg-[#F5EBDC] border border-black/5 font-[600] text-[14px] inline-flex items-center gap-2"><Timer className="w-4 h-4" /> {t.fullHalf.button2}</Link>
          
        </div>
      </section>
      <section>
        {/* HOMEPAGE FAQ */}
<section className="py-16 bg-[#FFFBF2]">
  <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
    <FAQ
      title={faqContent.title}
      subtitle={faqContent.subtitle}
      items={HOME_FAQS[currentLang]}
    />
  </div>
</section>
      </section>

      {/* Split storytelling */}
      <section className="bg-white border-y border-black/5">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img src="/images/ourika valley tours and excursions/atlas-mountains-berber-villagelandscape.jpg" alt="Berber village" className="rounded-[28px] aspect-[4/3] object-cover w-full" loading="lazy"/>
            <div className="absolute -bottom-6 -right-6 bg-[#FFFBF2] rounded-[20px] p-4 border border-black/5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] max-w-[240px]">
              <div className="flex items-center gap-2 text-[11px] font-[800] uppercase tracking-wide text-[#D9773A]"><Heart className="w-4 h-4"/> Book With Confidence</div>
              <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                <div><div className="font-display text-[20px] font-[700]">2020</div><div className="text-[10px] text-[#8A7D6B]">hosting since</div></div>
                <div><div className="font-display text-[20px] font-[700]">24h</div><div className="text-[10px] text-[#8A7D6B]">free cancellation</div></div>
                <div><div className="font-display text-[20px] font-[700]">Pickup</div><div className="text-[10px] text-[#8A7D6B]">Marrakech</div></div>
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
 <section className="max-w-[1280px] mx-auto px-6 lg:px-8 py-16">

  {/* SECTION TITLE */}
  <div className="text-center mb-10">
    <span className="inline-block text-[#D9773A] text-[11px] sm:text-xs font-extrabold uppercase tracking-[3px] mb-3">
      Discover Morocco
    </span>

    <h2 className="font-display text-[#1A3A2F] text-[30px] sm:text-[38px] lg:text-[46px] font-bold tracking-tight leading-tight">
      OURIKA VALLEY TOURS
    </h2>

    <div className="w-16 h-[3px] bg-[#D9773A] mx-auto mt-4 rounded-full" />

   
  </div>

  {/* TOUR CARDS */}
  <div className="grid lg:grid-cols-2 gap-5">

    {/* HALF-DAY TOURS */}
    {/* FEATURED EXPERIENCE */}
    <Link
      to="/experiences/setti-fatma-waterfalls-day-trip-from-marrakech"
      className="group relative rounded-[28px] overflow-hidden min-h-[360px] flex items-end p-8 bg-[#1A3A2F]"
    >
      <img
        src="/images/Setti Fadma -ourika valley - Seven waterfalls/ourika-valley-waterfalls-mountains-hiking-berber-village.jpeg"
        alt="Ourika Valley and Seven Waterfalls guided tour"
        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-[1.03] transition duration-[1000ms]"
        loading="lazy"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"/>

      <div className="relative text-white">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/40 shadow-lg text-white text-[11px] font-[800] uppercase tracking-[1.5px]">
          <span className="w-2 h-2 rounded-full bg-[#F4B183]" />
          MOST BOOKED EXPERIENCE
        </div>

        <h3 className="font-display text-[32px] font-[600] leading-[0.95] mt-3">
          Ourika Valley
          <br />
          Seven Waterfalls
        </h3>

        <p className="text-white/80 text-[13px] mt-2 max-w-[32ch]">
          Discover the Atlas Mountains, traditional Berber villages
          and spectacular waterfalls with a local guide.
        </p>

        <div className="mt-4 h-10 px-5 rounded-full bg-white text-[#1A3A2F] inline-flex items-center gap-2 text-[13px] font-[700]">
          BOOK THIS EXPERIENCE
          <ArrowUpRight className="w-4 h-4"/>
        </div>
      </div>
    </Link>

    {/* FULL-DAY TOURS */}
    <Link
      to="/full-day-tours-from-marrakesh"
      className="group relative rounded-[28px] overflow-hidden min-h-[360px] flex items-end p-8 bg-[#D9773A]"
    >
      <img
        src="/images/ourika valley tours and excursions/essaouira-atlantic-ocean-beach-view.jpg"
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

  </div>
</section>

      {/* Reviews */}
      <section className="bg-[#F5EBDC] border-y border-black/5 py-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6 flex-wrap">
           <h2 className="font-display text-[32px] lg:text-[44px] font-[600] leading-[0.95] tracking-[-0.02em]">
  {t.section3.fullDay.titleSec.split(',')[0]},<br />
  {t.section3.fullDay.titleSec.split(',')[1]?.trim()}
</h2>
            <div className="flex items-center gap-2 text-[13px]"><span className="w-8 h-8 rounded-full bg-[#1A3A2F] text-white grid place-items-center"><Star className="w-4 h-4 fill-white"/></span>4.5 on Google</div>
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

  type Filter = 'all' | 'half-day' | 'full-day' | 'cultural' | 'Sahara-Desert';
  const [params, setParams] = useSearchParams();
  const filter = (params.get('filter') ?? 'all') as Filter;
  const setFilter = (f: Filter) => setParams({ filter: f }, { replace: true });

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? experiences
        : experiences.filter(e => e.category === filter),
    [filter]
  );

  const t = dict[l].experiencesPage;

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-[#FFFBF2]">

      {/* Heading and filters */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">

        <div>
          <Badge>{t.badge}</Badge>

          <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[56px] font-[650] leading-[1] tracking-[-0.04em] mt-4 text-[#1A3A2F]">
            {t.title.split(',')[0]},
            <br />
            {t.title.split(',')[1]?.trim()}
          </h1>
        </div>

        {/* Responsive filters */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              'all',
              'Sahara-Desert',
              'half-day',
              'full-day',
              'cultural',
           
            ] as const
          ).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={` px-4 h-9 rounded-full text-[11px] sm:text-[12px] font-bold uppercase tracking-wide transition ${
                filter === f
                  ? 'bg-[#1A3A2F] text-white'
                  : 'bg-[#F1EADF] text-[#756B5D] hover:bg-[#E9DCCB] hover:text-[#1A3A2F]'
              }`}
            >
              {t.filters[f]}
            </button>
          ))}
        </div>
      </div>

      {/* Experience cards */}
      <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {filtered.map(e => (
          <ExperienceCard key={e.id} exp={e} />
        ))}
      </div>

      {/* WhatsApp banner */}
      <div className="mt-10 sm:mt-12 rounded-[20px] bg-[#1A3A2F] text-[#F5EBDC] p-5 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">

        <div className="text-[13px] sm:text-[14px] leading-[1.6] max-w-[50ch]">
          {t.seoText}
        </div>

        <a
          href={WA_LINK(t.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 px-6 rounded-full bg-[#D9773A] text-white font-bold text-[12px] inline-flex items-center justify-center gap-2 hover:bg-[#B85C24] transition shrink-0"
        >
          {t.recommendationBtn}
          <ArrowUpRight className="w-4 h-4" />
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
      {/* HERO SECTION */}
      <div className="rounded-[28px] overflow-hidden bg-[#1A3A2F] relative min-h-[320px] flex items-end p-10">
        <img
          src="/images/ourika valley tours and excursions/setti-fatma-mountain-hiking-trail.jpg"
          alt="Ourika Valley half-day experiences"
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

      {/* EXPERIENCES OR EMPTY STATE */}
      {list.length > 0 ? (
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map(e => (
            <ExperienceCard key={e.id} exp={e} />
          ))}
        </div>
      ) : (
        <div className="mt-12 mb-16 flex flex-col items-center justify-center text-center px-6 py-16">

          <div className="w-16 h-16 rounded-full bg-[#F5EBDC] flex items-center justify-center mb-5">
            <CalendarClock className="w-4 h-4" />
          </div>

          <span className="text-[#D9773A] text-[11px] font-extrabold uppercase tracking-[0.2em] mb-3">
            Coming Soon
          </span>

          <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#1A3A2F] mb-3">
            No Half-Day Experiences Yet
          </h2>

          <p className="text-gray-500 text-sm leading-relaxed max-w-md">
            No experiences available for half-day yet.
            We're preparing new ways to explore Morocco. Stay tuned!
          </p>

        </div>
      )}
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
          src="/images/ourika valley tours and excursions/atlas-mountains-berber-villagelandscape.jpg"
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
          src="/images/Merzouga Sahara Desert Tour/merzouga-sahara-sunset-over-sand-dunes.avif"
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


// Keep your existing import lines here

function ExperienceDetailPage() {
  const { slug } = useParams();
  const { lang } = useContext(LangContext);
  const l = lang as 'en' | 'fr' | 'es';

  const exp = experiences.find(e => e.slug === slug);
  const navigate = useNavigate();

  const [activeImage, setActiveImage] = useState<number | null>(null);

  const nextImage = () => {
    if (!exp) return;

    setActiveImage(current =>
      current === null ? 0 : (current + 1) % exp.gallery.length
    );
  };

  const prevImage = () => {
    if (!exp) return;

    setActiveImage(current =>
      current === null
        ? 0
        : (current - 1 + exp.gallery.length) % exp.gallery.length
    );
  };

  // Keyboard navigation and prevent background scrolling
  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveImage(null);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeImage]);

  if (!exp) {
    return (
      <div className="p-20 text-center">
        Experience not found.{' '}
        <Link to="/experiences" className="underline">
          Back to experiences
        </Link>
      </div>
    );
  }

  const faqItems = FAQS[exp.slug] ?? [];
  const shots = Math.min(exp.gallery.length, 5);

  // Fills the desktop mosaic for any number of photos
  const tileClass = (i: number) => {
    if (i >= 5) return 'md:hidden';
    if (i === 0) {
      return `col-span-2 md:row-span-2 ${shots === 1 ? 'md:col-span-4' : ''}`;
    }
    if (shots === 2) return 'md:col-span-2 md:row-span-2';
    if (shots === 3 || (shots === 4 && i === 3)) return 'md:col-span-2';
    return '';
  };

  return (
    <main className="max-w-[1280px] mx-auto px-6 lg:px-8 py-8">
      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-2 text-[13px] font-[600] text-[#8A7D6B] hover:text-[#1A3A2F]"
      >
        <ChevronRight className="w-4 h-4 rotate-180" />
        Back
      </button>

      {/* HEADER */}
      <header>
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge>{exp.category}</Badge>
          <Badge>
            <Clock className="w-3 h-3" />
            {exp.duration}
          </Badge>
          <Badge>
            <Users className="w-3 h-3" />
            {exp.groupSize}
          </Badge>
        </div>

        <h1 className="font-display text-[36px] lg:text-[52px] font-[680] leading-[0.95] tracking-[-0.04em] max-w-[20ch]">
          {exp.title[l]}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
          <span className="flex items-center gap-1 font-[700]">
            <Star className="w-4 h-4 fill-[#1A3A2F]" />
            {exp.rating} ({exp.reviewsCount} reviews)
          </span>
          <span className="text-[#5A5348]">
            Difficulty: <strong>{exp.difficulty}</strong>
          </span>
          <span className="text-[#5A5348]">
            <strong>€{exp.price}</strong>/PGR
          </span>
        </div>
      </header>

      {/* GALLERY */}
      <div className="relative mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-2 md:h-[440px] md:rounded-[20px] md:overflow-hidden">
          {exp.gallery.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`${exp.title[l]} ${i + 1}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              onClick={() => setActiveImage(i)}
              className={`w-full min-h-0 object-cover cursor-pointer hover:opacity-90 transition rounded-[14px] md:rounded-none md:h-full md:aspect-auto ${
                i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'
              } ${tileClass(i)}`}
            />
          ))}
        </div>

        <button
          onClick={() => setActiveImage(0)}
          className="absolute bottom-3 right-3 rounded-full bg-white px-4 py-2 text-[13px] font-[700] shadow"
        >
          Show all {exp.gallery.length} photos
        </button>
      </div>

      {/* TWO COLUMNS */}
      <div className="mt-10 grid lg:grid-cols-[minmax(0,1fr)_380px] gap-10 lg:gap-14">
        {/* LEFT */}
        <div className="min-w-0 divide-y divide-black/10 [&>section]:py-8 [&>section:first-child]:pt-0">
          <section>
            <p className="text-[16px] leading-[1.7] text-[#5A5348] max-w-[65ch]">
              {exp.longDesc[l]}
            </p>
          </section>

          <section>
            <h2 className="font-display text-[22px] font-[650] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#D9773A]" />
              Highlights
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {exp.highlights[l].map((h, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-full bg-white border border-black/10 text-[13px]"
                >
                  {h}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-[22px] font-[650]">Itinerary</h2>
            <ol className="mt-4">
              {exp.itinerary.map((it, i) => (
                <li key={i} className="grid grid-cols-[72px_1fr] gap-4 py-3">
                  <span className="text-[12px] font-[800] uppercase text-[#D9773A]">
                    {it.time}
                  </span>
                  <div>
                    <div className="font-[700] text-[14px]">{it.title[l]}</div>
                    <div className="text-[13px] text-[#8A7D6B] mt-1">
                      {it.desc[l]}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid md:grid-cols-2 gap-4">
            <div className="rounded-[18px] bg-[#F5EBDC] border border-black/5 p-5">
              <h3 className="font-[750] text-[15px] flex items-center gap-2">
                <Check className="w-4 h-4 text-[#1A3A2F]" />
                Included
              </h3>
              <ul className="mt-3 grid gap-1.5 text-[13px] text-[#5A5348]">
                {exp.included[l].map((x, i) => (
                  <li key={i}>• {x}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[18px] bg-white border border-black/10 p-5">
              <h3 className="font-[750] text-[15px] text-[#8A7D6B]">
                Not included
              </h3>
              <ul className="mt-3 grid gap-1.5 text-[13px] text-[#8A7D6B]">
                {exp.notIncluded[l].map((x, i) => (
                  <li key={i}>• {x}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* RIGHT BOOKING SIDEBAR */}
        <aside className="lg:sticky lg:top-[90px] lg:self-start">
          <BookingWidget exp={exp} />

          <div className="mt-4 rounded-[18px] bg-[#1A3A2F] text-white p-4 flex gap-3 text-[12px] leading-[1.5]">
            <Quote className="w-5 h-5 shrink-0 text-[#D9773A]" />
            “{exp.shortDesc[l]} — small groups, direct support to families, free cancellation 24h before.”
          </div>
        </aside>
      </div>

    {/* FAQ */}
{faqItems.length > 0 && (
  <section className="mt-10 mb-12 px-3 md:px-6">
    <div className="max-w-4xl mx-auto">
      <FAQ
        title="Frequently Asked Questions"
        subtitle={`Everything you need to know about ${exp.title[l]} before booking.`}
        items={faqItems}
      />
    </div>
  </section>
)}
<WhyPrivateTour slug={slug ?? ''} />
      {/* YOU MAY ALSO LIKE - EXPERIENCES */}
<section className="mt-12">
  <h2 className="font-display text-[22px] font-[650]">
    You may also like
  </h2>

  <div className="mt-4 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
    {experiences
      .filter(e => e.id !== exp.id)
      .slice(0, 3)
      .map(e => (
        <ExperienceCard key={e.id} exp={e} />
      ))}
  </div>
</section>

{/* RELATED BLOG ARTICLES */}
<section className="mt-14">
  <div className="flex items-center justify-between gap-4">
    <div>
      <h2 className="font-display text-[22px] font-[650]">
        Explore more about Morocco
      </h2>
      <p className="text-sm text-gray-500 mt-1">
        Travel guides, local tips and inspiration for your journey.
      </p>
    </div>

    <Link
      to="/blog"
      className="text-sm font-semibold text-[#D9773A] hover:underline whitespace-nowrap"
    >
      View all articles →
    </Link>
  </div>

  <div className="mt-5 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
    {blogArticles.slice(1, 4).map(post => (
      <Link
        key={post.slug}
        to={`/blog/${post.slug}`}
        className="group overflow-hidden rounded-xl border border-black/10 bg-white hover:shadow-md transition-all duration-300"
      >
        <div className="aspect-[16/10] overflow-hidden bg-[#F5EBDC]">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>

        <div className="p-4">
          <h3 className="font-display text-lg font-semibold text-[#1A3A2F] group-hover:text-[#D9773A] transition-colors line-clamp-2">
            {post.title}
          </h3>

          <p className="mt-2 text-sm text-gray-600 leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>

          <span className="inline-block mt-4 text-sm font-semibold text-[#D9773A]">
            Read article →
          </span>
        </div>
      </Link>
    ))}
  </div>
</section>

      {/* FULLSCREEN IMAGE LIGHTBOX */}
      {activeImage !== null && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setActiveImage(null)}
        >
          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-5 right-5 z-50 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
            aria-label="Close gallery"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={e => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-3 md:left-8 z-50 text-white bg-white/10 hover:bg-white/25 rounded-full p-3 transition"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          <img
            src={exp.gallery[activeImage]}
            alt={`${exp.title[l]} - ${activeImage + 1}`}
            onClick={e => e.stopPropagation()}
            className="max-w-full max-h-[85vh] object-contain rounded-lg select-none"
          />

          <button
            onClick={e => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-3 md:right-8 z-50 text-white bg-white/10 hover:bg-white/25 rounded-full p-3 transition"
            aria-label="Next image"
          >
            <ChevronRight className="w-7 h-7" />
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white text-sm bg-white/10 px-4 py-2 rounded-full">
            {activeImage + 1} / {exp.gallery.length}
          </div>
        </div>
      )}
    </main>
  );
}

   <ContactPage/>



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
                          
                          <Route path="/full-day-tours-from-marrakesh" element={<FullDayPage />} />
                          <Route path="/desert-tours-from-marrakesh" element={<SaharaDesertPage />} />
                          <Route path="/sahara-desert" element={<SaharaDesertPage />} />

                           <Route path="/contact" element={<ContactPage />} />
                           <Route path="/blog" element={<Blog />} />
                            <Route path="/blog/:slug" element={<Blog />} />
                           

                            <Route path="/privacy" element={<Privacy />} />
                            <Route path="/terms" element={<Terms />} />
                            <Route path="/imprint" element={<Imprint />} />
                        </Routes>

                        <Footer />

                        {/* WhatsApp floating button */}
                        <a
                          href={WA_LINK("Salam! I found you on OURIKA VALLEY TOURS to website")}
                        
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
