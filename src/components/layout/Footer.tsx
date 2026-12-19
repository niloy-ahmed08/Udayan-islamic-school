import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp,
  Clock,
  Facebook,
  Headset,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { CLASSES, SITE_INFO, UI_STRINGS } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export function Footer() {
  const { lang, t } = useLanguage();
  const [showTop, setShowTop] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const supportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (supportRef.current && !supportRef.current.contains(e.target as Node)) {
        setSupportOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSupportOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const whatsappHref = `https://wa.me/${SITE_INFO.whatsappNumber}`;

  return (
    <>
      <footer className="bg-[#073528] text-[#FAF7F0] bg-islamic-pattern-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#C9A24B]/20">
            {/* Brand Column */}
            <div className="space-y-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-sm">
                  <img
                    src={SITE_INFO.logo}
                    alt={t(SITE_INFO.name)}
                    className="w-full h-full object-contain logo-blend"
                    loading="lazy"
                  />
                </div>
                <div>
                  <span className="block font-display text-lg font-bold text-[#FAF7F0]">
                    {t(SITE_INFO.name)}
                  </span>
                  <span className="block text-xs text-[#E8D29B]">
                    {lang === 'bn' ? 'UDAYAN ISLAMIC SCHOOL' : 'উদয়ন ইসলামিক স্কুল'}
                  </span>
                </div>
              </Link>
              <p className="text-sm text-[#E8F1EC]/80 leading-relaxed">
                {t(SITE_INFO.tagline)}।{' '}
                {lang === 'bn'
                  ? 'স্নেহশীল পরিবেশে প্লে থেকে পঞ্চম শ্রেণি ও নূরানী মক্তব/হিফজ বিভাগে আদর্শ শিক্ষা।'
                  : 'Dedicated to nurturing children from Play to Class 5 with Noorani Maktab and Hifz in a warm setting.'}
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={SITE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-lg bg-[#0B4D3A] border border-[#C9A24B]/30 flex items-center justify-center text-[#E8D29B] hover:bg-[#C9A24B] hover:text-[#073528] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-lg bg-[#0B4D3A] border border-[#C9A24B]/30 flex items-center justify-center text-[#E8D29B] hover:bg-[#C9A24B] hover:text-[#073528] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${SITE_INFO.primaryPhoneTel}`}
                  aria-label="Phone"
                  className="w-9 h-9 rounded-lg bg-[#0B4D3A] border border-[#C9A24B]/30 flex items-center justify-center text-[#E8D29B] hover:bg-[#C9A24B] hover:text-[#073528] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display text-base font-bold text-[#E8D29B] mb-4">
                {lang === 'bn' ? 'গুরুত্বপূর্ণ লিংক' : 'Quick Links'}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#E8F1EC]/85">
                <li>
                  <Link to="/" className="hover:text-[#E8D29B] transition-colors">
                    {t(UI_STRINGS.nav.home)}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#E8D29B] transition-colors">
                    {t(UI_STRINGS.nav.aboutIntro)}
                  </Link>
                </li>
                <li>
                  <Link to="/principal-message" className="hover:text-[#E8D29B] transition-colors">
                    {t(UI_STRINGS.nav.principal)}
                  </Link>
                </li>
                <li>
                  <Link to="/vision-mission" className="hover:text-[#E8D29B] transition-colors">
                    {t(UI_STRINGS.nav.visionMission)}
                  </Link>
                </li>
                <li>
                  <Link to="/#gallery" className="hover:text-[#E8D29B] transition-colors">
                    {t(UI_STRINGS.nav.gallery)}
                  </Link>
                </li>
                <li>
                  <Link to="/#contact" className="hover:text-[#E8D29B] transition-colors">
                    {t(UI_STRINGS.nav.contact)}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Admission & Classes */}
            <div>
              <h3 className="font-display text-base font-bold text-[#E8D29B] mb-4">
                {lang === 'bn' ? 'ভর্তি ও শ্রেণি' : 'Admission & Classes'}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#E8F1EC]/85">
                <li>
                  <Link to="/admission-process" className="hover:text-[#E8D29B] transition-colors">
                    {t(UI_STRINGS.nav.admissionProcess)}
                  </Link>
                </li>
                <li>
                  <Link to="/admission-form" className="hover:text-[#E8D29B] transition-colors">
                    {t(UI_STRINGS.nav.admissionForm)}
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-[#E8D29B] transition-colors">
                    {t(UI_STRINGS.nav.faq)}
                  </Link>
                </li>
                {CLASSES.slice(0, 4).map((cls) => (
                  <li key={cls.id}>
                    <Link to={`/${cls.slug}`} className="hover:text-[#E8D29B] transition-colors">
                      {t(cls.name)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-display text-base font-bold text-[#E8D29B] mb-4">
                {t(UI_STRINGS.nav.contact)}
              </h3>
              <ul className="space-y-3 text-sm text-[#E8F1EC]/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                  <span>{lang === 'bn' ? SITE_INFO.address : SITE_INFO.addressEn}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C9A24B] shrink-0" />
                  <span>{SITE_INFO.phone}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C9A24B] shrink-0" />
                  <span>{SITE_INFO.email}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                  <span>{t(SITE_INFO.classHours)}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E8F1EC]/70">
            <p>
              © {new Date().getFullYear()} {t(SITE_INFO.name)}।{' '}
              {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
            </p>
            <p className="font-arabic text-base text-[#E8D29B]/90">
              وَقُل رَّبِّ زِدْنِي عِلْمًا
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'bn' ? 'উপরে যান' : 'Scroll to top'}
          className="fixed bottom-23 right-5 z-40 w-11 h-11 rounded-full bg-white text-[#0B4D3A] border border-[#0B4D3A]/20 shadow-md flex items-center justify-center hover:bg-[#E8F1EC] transition-all cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Primary-color Floating Support Headset Hub (WhatsApp, Phone, Messenger) */}
      <div ref={supportRef} className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        {supportOpen && (
          <div
            role="menu"
            aria-label={lang === 'bn' ? 'দ্রুত যোগাযোগ' : 'Quick Contact'}
            className="w-68 bg-white rounded-2xl shadow-2xl border border-[#C9A24B]/40 overflow-hidden"
          >
            <div className="bg-[#0B4D3A] text-[#FAF7F0] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Headset className="w-4.5 h-4.5 text-[#E8D29B]" />
                <span className="font-display text-sm font-bold">
                  {lang === 'bn' ? 'দ্রুত যোগাযোগ করুন' : 'Quick Contact'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSupportOpen(false)}
                aria-label="Close"
                className="text-[#E8D29B] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2.5 space-y-1.5">
              {/* WhatsApp */}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-[#E8F1EC] transition-colors group"
              >
                <span className="w-10 h-10 rounded-xl bg-[#0B4D3A]/10 text-[#0B4D3A] group-hover:bg-[#0B4D3A] group-hover:text-[#E8D29B] flex items-center justify-center transition-colors shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#0B4D3A]">
                    {lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}
                  </p>
                  <p className="text-xs text-[#3F554C] truncate">{SITE_INFO.whatsappDisplay}</p>
                </div>
              </a>

              {/* Phone */}
              <a
                href={`tel:${SITE_INFO.primaryPhoneTel}`}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-[#E8F1EC] transition-colors group"
              >
                <span className="w-10 h-10 rounded-xl bg-[#0B4D3A]/10 text-[#0B4D3A] group-hover:bg-[#0B4D3A] group-hover:text-[#E8D29B] flex items-center justify-center transition-colors shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#0B4D3A]">
                    {lang === 'bn' ? 'সরাসরি কল করুন' : 'Call Us'}
                  </p>
                  <p className="text-xs text-[#3F554C] truncate">01626-298149</p>
                </div>
              </a>

              {/* Messenger */}
              <a
                href={SITE_INFO.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-[#E8F1EC] transition-colors group"
              >
                <span className="w-10 h-10 rounded-xl bg-[#0B4D3A]/10 text-[#0B4D3A] group-hover:bg-[#0B4D3A] group-hover:text-[#E8D29B] flex items-center justify-center transition-colors shrink-0">
                  <Send className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#0B4D3A]">
                    {lang === 'bn' ? 'মেসেঞ্জার' : 'Messenger'}
                  </p>
                  <p className="text-xs text-[#3F554C] truncate">
                    {lang === 'bn' ? 'ফেসবুক মেসেজ পাঠান' : 'Message on Facebook'}
                  </p>
                </div>
              </a>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setSupportOpen((o) => !o)}
          aria-expanded={supportOpen}
          aria-label={lang === 'bn' ? 'যোগাযোগ মেনু খুলুন' : 'Open contact options'}
          className="w-14 h-14 rounded-full bg-[#0B4D3A] text-[#E8D29B] border-2 border-[#C9A24B] shadow-xl flex items-center justify-center hover:bg-[#073528] hover:scale-105 transition-all cursor-pointer"
        >
          {supportOpen ? <X className="w-6 h-6" /> : <Headset className="w-6.5 h-6.5" />}
        </button>
      </div>
    </>
  );
}
