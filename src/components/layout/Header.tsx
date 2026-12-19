import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Bell,
  X,
  ArrowRight,
  Facebook,
  Phone,
} from 'lucide-react';
import { CLASSES, SITE_INFO, UI_STRINGS } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

/** Clean Bangla-first button toggle (বাংলা | English). */
function LanguageSegmented({
  onDark = false,
  compact = false,
}: {
  onDark?: boolean;
  compact?: boolean;
}) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center p-0.5 rounded-lg text-[11.5px] font-semibold shrink-0 border ${
        onDark
          ? 'bg-white/10 border-[#E8D29B]/30'
          : 'bg-[#0B4D3A]/6 border-[#0B4D3A]/15'
      }`}
    >
      <button
        type="button"
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={`px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap leading-none ${
          lang === 'bn'
            ? onDark
              ? 'bg-[#C9A24B] text-[#073528] shadow-xs'
              : 'bg-[#0B4D3A] text-[#FAF7F0] shadow-xs'
            : onDark
              ? 'text-[#E8F1EC]/85 hover:text-white'
              : 'text-[#3F554C] hover:text-[#0B4D3A]'
        }`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap leading-none ${
          lang === 'en'
            ? onDark
              ? 'bg-[#C9A24B] text-[#073528] shadow-xs'
              : 'bg-[#0B4D3A] text-[#FAF7F0] shadow-xs'
            : onDark
              ? 'text-[#E8F1EC]/85 hover:text-white'
              : 'text-[#3F554C] hover:text-[#0B4D3A]'
        }`}
      >
        {compact ? 'EN' : 'English'}
      </button>
    </div>
  );
}

export function Header() {
  const { lang, t } = useLanguage();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const aboutLinks = [
    { to: '/about', label: t(UI_STRINGS.nav.aboutIntro) },
    { to: '/principal-message', label: t(UI_STRINGS.nav.principal) },
    { to: '/vision-mission', label: t(UI_STRINGS.nav.visionMission) },
  ];

  const admissionLinks = [
    { to: '/admission-process', label: t(UI_STRINGS.nav.admissionProcess) },
    { to: '/admission-form', label: t(UI_STRINGS.nav.admissionForm) },
    { to: '/faq', label: t(UI_STRINGS.nav.faq) },
  ];

  const whatsappHref = `https://wa.me/${SITE_INFO.whatsappNumber}`;

  return (
    <>
      {/* Top utility bar (scrolls naturally so mobile sticky chrome stays compact) */}
      <div className="bg-[#073528] text-[#FAF7F0] text-xs border-b border-[#C9A24B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0 truncate">
            <span className="inline-flex items-center gap-1.5 text-[#E8F1EC]/90 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#C9A24B] shrink-0" />
              <span className="truncate">
                {lang === 'bn' ? SITE_INFO.address : SITE_INFO.addressEn}
              </span>
            </span>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-[#E8F1EC]/90 hover:text-[#E8D29B] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#C9A24B]" />
              <span>{SITE_INFO.whatsappDisplay}</span>
            </a>
          </div>
          <div className="flex items-center gap-3.5 shrink-0">
            <Link
              to="/#notice"
              className="inline-flex items-center gap-1 text-[#E8D29B] hover:text-white transition-colors whitespace-nowrap"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>{t(UI_STRINGS.nav.notice)}</span>
            </Link>
            <a
              href={SITE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex items-center gap-1 text-[#E8F1EC]/90 hover:text-[#E8D29B] transition-colors whitespace-nowrap"
            >
              <Facebook className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Facebook</span>
            </a>
            <div className="hidden sm:block h-3.5 w-px bg-[#E8D29B]/25" aria-hidden="true" />
            <div className="hidden sm:block">
              <LanguageSegmented onDark />
            </div>
          </div>
        </div>
      </div>

      {/* Sticky main header */}
      <header
        ref={navRef}
        className={`sticky top-0 z-40 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[#FAF7F0]/95 backdrop-blur-md shadow-sm border-[#0B4D3A]/10'
            : 'bg-[#FAF7F0] border-[#C9A24B]/25'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 lg:h-[74px] flex items-center justify-between gap-2 sm:gap-4">
          {/* Refined Institutional Brand Logo Lockup */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3 shrink-0 group focus-visible:rounded-xl min-w-0"
          >
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white p-[3px] shadow-sm ring-1 ring-[#C9A24B]/55 flex items-center justify-center shrink-0 overflow-hidden group-hover:ring-[#0B4D3A] transition-all">
              <img
                src={SITE_INFO.logo}
                alt={t(SITE_INFO.name)}
                className="w-full h-full object-contain scale-[1.1] logo-blend"
              />
            </div>
            <div className="leading-tight whitespace-nowrap truncate">
              <span className="block font-display text-[14.5px] sm:text-lg font-bold text-[#0B4D3A] tracking-tight">
                {t(SITE_INFO.name)}
              </span>
              <span className="block text-[9.5px] sm:text-[11px] font-semibold text-[#A68232] tracking-wider">
                {lang === 'bn' ? 'UDAYAN ISLAMIC SCHOOL' : 'উদয়ন ইসলামিক স্কুল'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1 text-[13.5px] font-medium text-[#10261E]"
          >
            <Link
              to="/"
              className={`px-2.5 py-2 rounded-lg whitespace-nowrap shrink-0 transition-colors hover:text-[#0B4D3A] ${
                location.pathname === '/' ? 'text-[#0B4D3A] font-semibold' : ''
              }`}
            >
              {t(UI_STRINGS.nav.home)}
            </Link>

            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'about'}
                onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
                className="px-2.5 py-2 rounded-lg inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:text-[#0B4D3A] transition-colors cursor-pointer"
              >
                <span>{t(UI_STRINGS.nav.about)}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'about' ? 'rotate-180' : ''}`} />
              </button>
              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-1 w-56 z-50">
                  <div className="bg-white rounded-xl shadow-lg border border-[#0B4D3A]/10 py-1.5 modal-pop-in">
                    {aboutLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block px-4 py-2.5 text-sm text-[#10261E] hover:bg-[#E8F1EC] hover:text-[#0B4D3A] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Classes Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('classes')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'classes'}
                onClick={() => setOpenDropdown(openDropdown === 'classes' ? null : 'classes')}
                className="px-2.5 py-2 rounded-lg inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:text-[#0B4D3A] transition-colors cursor-pointer"
              >
                <span>{t(UI_STRINGS.nav.classes)}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'classes' ? 'rotate-180' : ''}`} />
              </button>
              {openDropdown === 'classes' && (
                <div className="absolute left-0 top-full pt-1 w-60 z-50">
                  <div className="bg-white rounded-xl shadow-lg border border-[#0B4D3A]/10 py-1.5 modal-pop-in">
                    {CLASSES.map((cls) => (
                      <Link
                        key={cls.id}
                        to={`/${cls.slug}`}
                        className="flex items-center justify-between px-4 py-2.5 text-sm text-[#10261E] hover:bg-[#E8F1EC] hover:text-[#0B4D3A] transition-colors"
                      >
                        <span>{t(cls.name)}</span>
                        <span className="text-[11px] text-[#3F554C]">
                          {cls.slug === 'after-school-maktab' ? 'PM' : 'AM'}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Admission Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('admission')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'admission'}
                onClick={() => setOpenDropdown(openDropdown === 'admission' ? null : 'admission')}
                className="px-2.5 py-2 rounded-lg inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:text-[#0B4D3A] transition-colors cursor-pointer"
              >
                <span>{t(UI_STRINGS.nav.admission)}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'admission' ? 'rotate-180' : ''}`} />
              </button>
              {openDropdown === 'admission' && (
                <div className="absolute left-0 top-full pt-1 w-56 z-50">
                  <div className="bg-white rounded-xl shadow-lg border border-[#0B4D3A]/10 py-1.5 modal-pop-in">
                    {admissionLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block px-4 py-2.5 text-sm text-[#10261E] hover:bg-[#E8F1EC] hover:text-[#0B4D3A] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/#facilities" className="px-2.5 py-2 rounded-lg whitespace-nowrap shrink-0 hover:text-[#0B4D3A] transition-colors">
              {t(UI_STRINGS.nav.facilities)}
            </Link>
            <Link to="/#video" className="px-2.5 py-2 rounded-lg whitespace-nowrap shrink-0 hover:text-[#0B4D3A] transition-colors">
              {t(UI_STRINGS.nav.video)}
            </Link>
            <Link to="/#gallery" className="px-2.5 py-2 rounded-lg whitespace-nowrap shrink-0 hover:text-[#0B4D3A] transition-colors">
              {t(UI_STRINGS.nav.gallery)}
            </Link>
            <Link to="/#notice" className="px-2.5 py-2 rounded-lg whitespace-nowrap shrink-0 hover:text-[#0B4D3A] transition-colors">
              {t(UI_STRINGS.nav.notice)}
            </Link>
            <Link to="/#contact" className="px-2.5 py-2 rounded-lg whitespace-nowrap shrink-0 hover:text-[#0B4D3A] transition-colors">
              {t(UI_STRINGS.nav.contact)}
            </Link>
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Bangla-first button toggle in mobile sticky header beside menu icon */}
            <div className="sm:hidden">
              <LanguageSegmented compact />
            </div>

            <Link
              to="/admission-form"
              className="btn-gold-shine hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C9A24B] text-[#073528] font-display text-sm font-bold hover:bg-[#B89038] transition-colors shadow-xs whitespace-nowrap shrink-0"
            >
              <span>{t(UI_STRINGS.nav.applyBtn)}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#0B4D3A]/15 text-[#0B4D3A] bg-white hover:bg-[#E8F1EC] transition-colors cursor-pointer shadow-xs"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Right-Side Slide-Over Mobile Navigation Drawer with Refined Logo Crest */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#05241B]/65 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />

          {/* Slide-in Panel from Right */}
          <aside className="drawer-slide-in absolute right-0 top-0 bottom-0 w-[86%] max-w-[340px] bg-[#FAF7F0] shadow-2xl flex flex-col border-l border-[#C9A24B]/30">
            {/* Refined Brand Crest Header inside drawer */}
            <div className="bg-[#0B4D3A] text-[#FAF7F0] px-5 pt-5 pb-4 bg-islamic-pattern-light border-b border-[#C9A24B]/35 shrink-0">
              <div className="flex items-start justify-between gap-3">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 min-w-0"
                >
                  <div className="w-13 h-13 rounded-full bg-white p-1 ring-2 ring-[#E8D29B] shadow-md flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src={SITE_INFO.logo}
                      alt={t(SITE_INFO.name)}
                      className="w-full h-full object-contain scale-[1.08] logo-blend"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold text-[#FAF7F0] leading-tight truncate">
                      {t(SITE_INFO.name)}
                    </p>
                    <p className="text-[11px] text-[#E8D29B] font-medium tracking-wide truncate mt-0.5">
                      {lang === 'bn' ? 'মিরপুর-২, ঢাকা' : 'Mirpur-2, Dhaka'}
                    </p>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full bg-white/10 text-[#E8D29B] hover:bg-[#C9A24B] hover:text-[#073528] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Clean Segmented Language Switcher inside drawer */}
              <div className="mt-4 pt-3 border-t border-[#E8D29B]/20 flex items-center justify-between">
                <span className="text-[11px] font-medium text-[#E8F1EC]/85">
                  {lang === 'bn' ? 'ভাষা নির্বাচন করুন' : 'Language'}
                </span>
                <LanguageSegmented onDark />
              </div>
            </div>

            {/* Scrollable Links */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              <Link
                to="/"
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  location.pathname === '/'
                    ? 'bg-[#0B4D3A]/10 text-[#0B4D3A]'
                    : 'text-[#10261E] hover:bg-[#E8F1EC]'
                }`}
              >
                {t(UI_STRINGS.nav.home)}
              </Link>

              {/* Accordion: About */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'about' ? null : 'about')}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#10261E] hover:bg-[#E8F1EC] transition-colors cursor-pointer"
                >
                  <span>{t(UI_STRINGS.nav.about)}</span>
                  <ChevronDown className={`w-4 h-4 text-[#C9A24B] transition-transform ${mobileAccordion === 'about' ? 'rotate-180' : ''}`} />
                </button>
                {mobileAccordion === 'about' && (
                  <div className="pl-4 pr-2 py-1 space-y-0.5">
                    {aboutLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block px-3.5 py-2 rounded-lg text-[13.5px] text-[#3F554C] hover:bg-[#E8F1EC] hover:text-[#0B4D3A]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Accordion: Classes */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'classes' ? null : 'classes')}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#10261E] hover:bg-[#E8F1EC] transition-colors cursor-pointer"
                >
                  <span>{t(UI_STRINGS.nav.classes)}</span>
                  <ChevronDown className={`w-4 h-4 text-[#C9A24B] transition-transform ${mobileAccordion === 'classes' ? 'rotate-180' : ''}`} />
                </button>
                {mobileAccordion === 'classes' && (
                  <div className="pl-4 pr-2 py-1 space-y-0.5">
                    {CLASSES.map((cls) => (
                      <Link
                        key={cls.id}
                        to={`/${cls.slug}`}
                        className="block px-3.5 py-2 rounded-lg text-[13.5px] text-[#3F554C] hover:bg-[#E8F1EC] hover:text-[#0B4D3A]"
                      >
                        {t(cls.name)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Accordion: Admission */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'admission' ? null : 'admission')}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#10261E] hover:bg-[#E8F1EC] transition-colors cursor-pointer"
                >
                  <span>{t(UI_STRINGS.nav.admission)}</span>
                  <ChevronDown className={`w-4 h-4 text-[#C9A24B] transition-transform ${mobileAccordion === 'admission' ? 'rotate-180' : ''}`} />
                </button>
                {mobileAccordion === 'admission' && (
                  <div className="pl-4 pr-2 py-1 space-y-0.5">
                    {admissionLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block px-3.5 py-2 rounded-lg text-[13.5px] text-[#3F554C] hover:bg-[#E8F1EC] hover:text-[#0B4D3A]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/#facilities" className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#10261E] hover:bg-[#E8F1EC]">
                {t(UI_STRINGS.nav.facilities)}
              </Link>
              <Link to="/#video" className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#10261E] hover:bg-[#E8F1EC]">
                {t(UI_STRINGS.nav.video)}
              </Link>
              <Link to="/#gallery" className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#10261E] hover:bg-[#E8F1EC]">
                {t(UI_STRINGS.nav.gallery)}
              </Link>
              <Link to="/#notice" className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#10261E] hover:bg-[#E8F1EC]">
                {t(UI_STRINGS.nav.notice)}
              </Link>
              <Link to="/#contact" className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#10261E] hover:bg-[#E8F1EC]">
                {t(UI_STRINGS.nav.contact)}
              </Link>
            </div>

            {/* Bottom CTA & Quick Call */}
            <div className="p-4 border-t border-[#C9A24B]/25 bg-white space-y-2.5 shrink-0">
              <Link
                to="/admission-form"
                className="btn-gold-shine w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#C9A24B] text-[#073528] font-display text-sm font-bold hover:bg-[#B89038] transition-colors shadow-sm"
              >
                <span>{t(UI_STRINGS.nav.applyBtn)}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${SITE_INFO.primaryPhoneTel}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-[#0B4D3A]/15 text-[#0B4D3A] text-xs font-semibold hover:bg-[#E8F1EC] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C9A24B]" />
                <span className="tabular-nums">01626-298149</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
