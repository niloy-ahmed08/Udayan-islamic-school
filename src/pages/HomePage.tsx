import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpenCheck,
  Calendar,
  CheckCircle2,
  Clock,
  Facebook,
  HeartHandshake,
  Landmark,
  Languages,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Mic,
  Palette,
  PenTool,
  Phone,
  Play,
  School,
  Send,
  UsersRound,
  ZoomIn,
} from 'lucide-react';
import {
  ABOUT_SECTION,
  ACADEMIC_CALENDAR,
  ADMISSION_FLYERS,
  ADMISSION_STEPS,
  CLASSES,
  FACILITIES,
  FAQS,
  GALLERY_ITEMS,
  HERO_CONTENT,
  LATEST_NOTICES,
  PHOTO_STRIP_ITEMS,
  SITE_INFO,
  SPECIAL_PROGRAMS,
  UI_STRINGS,
  VIDEO_SECTION,
  VISION_MISSION_CARDS,
} from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { PageSEO } from '../components/layout/PageSEO';
import { NoticeTicker } from '../components/sections/NoticeTicker';
import { SectionTitle } from '../components/ui/SectionTitle';
import { ClassCard } from '../components/sections/ClassCard';
import { StepCard } from '../components/sections/StepCard';
import { FAQ } from '../components/sections/FAQ';
import { Lightbox, type LightboxImage } from '../components/media/Lightbox';
import { SchoolVideoPlayer } from '../components/media/SchoolVideoPlayer';
import { HeroInlineVideo } from '../components/media/HeroInlineVideo';
import { Reveal } from '../components/ui/Reveal';
import { GeometricDivider } from '../components/ui/GeometricDivider';

const facilityIconMap: Record<string, React.ReactNode> = {
  school: <School className="w-6 h-6" strokeWidth={1.85} />,
  'book-open-check': <BookOpenCheck className="w-6 h-6" strokeWidth={1.85} />,
  mic: <Mic className="w-6 h-6" strokeWidth={1.85} />,
  languages: <Languages className="w-6 h-6" strokeWidth={1.85} />,
  'heart-handshake': <HeartHandshake className="w-6 h-6" strokeWidth={1.85} />,
  award: <Award className="w-6 h-6" strokeWidth={1.85} />,
};

const programIconMap: Record<string, React.ReactNode> = {
  'book-open-check': <BookOpenCheck className="w-6 h-6" strokeWidth={1.85} />,
  landmark: <Landmark className="w-6 h-6" strokeWidth={1.85} />,
  'book-marked': <BookMarked className="w-6 h-6" strokeWidth={1.85} />,
  'message-square-text': <MessageSquareText className="w-6 h-6" strokeWidth={1.85} />,
  'pen-tool': <PenTool className="w-6 h-6" strokeWidth={1.85} />,
  palette: <Palette className="w-6 h-6" strokeWidth={1.85} />,
  lightbulb: <Lightbulb className="w-6 h-6" strokeWidth={1.85} />,
  'users-round': <UsersRound className="w-6 h-6" strokeWidth={1.85} />,
};

export function HomePage() {
  const { lang, t } = useLanguage();
  const [flyerIndex, setFlyerIndex] = useState<number | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'campus' | 'quran' | 'activities'>('all');
  const [heroVideoScene, setHeroVideoScene] = useState<'tilawat' | 'english' | null>(null);
  const [heroPlaySignal, setHeroPlaySignal] = useState(0);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const whatsappHref = `https://wa.me/${SITE_INFO.whatsappNumber}`;

  const flyerLightboxImages: LightboxImage[] = ADMISSION_FLYERS.map((f) => ({
    src: f.src,
    title: t(f.title),
    caption: t(f.caption),
  }));

  const filteredGallery =
    galleryFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const galleryLightboxImages: LightboxImage[] = filteredGallery.map((g) => ({
    src: g.src,
    title: t(g.title),
  }));

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.phone.trim() || !contactForm.message.trim()) {
      setContactError(
        lang === 'bn'
          ? 'অনুগ্রহ করে নাম, ফোন নম্বর এবং বার্তা পূরণ করুন।'
          : 'Please fill in your name, phone number, and message.'
      );
      return;
    }
    setContactError('');
    setContactSent(true);
    setContactForm({ name: '', phone: '', message: '' });
  };

  return (
    <>
      <PageSEO
        title={
          lang === 'bn'
            ? 'উদয়ন ইসলামিক স্কুল – মিরপুর-২, ঢাকা | ভর্তি চলছে ২০২৭'
            : 'Udayan Islamic School – Mirpur-2, Dhaka | Admission Open 2027'
        }
        description={
          lang === 'bn'
            ? 'উদয়ন ইসলামিক স্কুল, মিরপুর-২: প্লে – পঞ্চম শ্রেণি, নূরানী মক্তব, কায়দা আমপারা, হিফজ, Spoken English ও Free Handwriting। শিক্ষাবর্ষ ২০২৭-এর ভর্তি চলছে।'
            : 'Udayan Islamic School, Mirpur-2, Dhaka: Play – Class 5, Noorani Maktab, Qaida Ampara, Hifz, Spoken English & Free Handwriting. Admission open for 2027.'
        }
      />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#073528]">
        <img
          src={HERO_CONTENT.image}
          alt={t(SITE_INFO.name)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#06291F]/95 via-[#0B4D3A]/85 to-[#0B4D3A]/55"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 text-[#FAF7F0]">
              {/* Admission badge */}
              <p className="hero-enter hero-delay-1 inline-block text-xs sm:text-sm font-semibold text-[#073528] bg-[#E8D29B] px-4 py-1.5 rounded-full mb-5 shadow-sm">
                {t(SITE_INFO.admissionBadge)}
              </p>

              {/* Arabic Quranic Verse */}
              <p className="hero-enter hero-delay-2 font-arabic text-2xl sm:text-3xl text-[#E8D29B] leading-relaxed mb-1.5">
                {HERO_CONTENT.arabicVerse}
              </p>
              <p className="hero-enter hero-delay-2 text-xs sm:text-sm text-[#E8F1EC]/80 mb-5 max-w-xl">
                {t(HERO_CONTENT.verseTranslation)}
              </p>

              {/* School Name & Tagline */}
              <h1 className="hero-enter hero-delay-3 font-display text-3xl sm:text-5xl font-bold text-[#FAF7F0] leading-tight tracking-tight mb-3">
                {t(SITE_INFO.name)}
              </h1>
              <p className="hero-enter hero-delay-4 text-base sm:text-xl text-[#E8F1EC] font-medium mb-7 max-w-xl">
                {t(SITE_INFO.tagline)}
              </p>

              {/* Action Buttons (always side-by-side in one row for both Bangla & English) */}
              <div className="hero-enter hero-delay-5 flex items-center gap-2.5 sm:gap-3.5">
                <Link
                  to="/admission-form"
                  className="btn-gold-shine inline-flex items-center justify-center gap-1.5 sm:gap-2 h-12 sm:h-[54px] px-4 sm:px-6 rounded-xl bg-[#C9A24B] text-[#073528] font-display text-[13.5px] sm:text-base font-bold hover:bg-[#D8B45E] transition-colors shadow-md whitespace-nowrap shrink-0"
                >
                  {lang === 'bn' ? (
                    <>
                      <span className="sm:hidden">অনলাইনে আবেদন</span>
                      <span className="hidden sm:inline">{t(HERO_CONTENT.primaryCta)}</span>
                    </>
                  ) : (
                    <span>{t(HERO_CONTENT.primaryCta)}</span>
                  )}
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setHeroVideoScene('tilawat');
                    setHeroPlaySignal((n) => n + 1);
                    const el = document.getElementById('hero-live-video');
                    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className="inline-flex items-center justify-center gap-2 sm:gap-2.5 h-12 sm:h-[54px] pl-2 pr-3.5 sm:pr-5 rounded-xl border border-[#E8D29B]/60 bg-[#06291F]/45 text-[#FAF7F0] font-display text-[13.5px] sm:text-base font-semibold hover:bg-[#FAF7F0]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="video-pulse-ring w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#E8D29B] text-[#073528] flex items-center justify-center shrink-0">
                    <Play className="w-3.5 h-3.5 fill-[#073528] ml-0.5 relative z-10" />
                  </span>
                  <span>{t(HERO_CONTENT.secondaryCta)}</span>
                </button>
              </div>
            </div>

            {/* Live Inline Hero Video (Quran Tilawat + Spoken English — NO popup!) */}
            <div className="lg:col-span-6 hero-enter hero-delay-3">
              <HeroInlineVideo
                externalScene={heroVideoScene}
                playSignal={heroPlaySignal}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCROLLING NOTICE TICKER */}
      <NoticeTicker />

      {/* 3. PHOTO STRIP (3 IMAGES) */}
      <section className="py-12 md:py-16 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PHOTO_STRIP_ITEMS.map((item, idx) => (
              <Reveal key={idx} delayMs={idx * 80}>
                <figure className="group rounded-2xl overflow-hidden border border-[#0B4D3A]/10 bg-white shadow-xs hover:shadow-md transition-shadow">
                  <div className="aspect-[10/7] overflow-hidden bg-[#E8F1EC]">
                    <img
                      src={item.src}
                      alt={t(item.caption)}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-center font-display text-sm font-semibold text-[#0B4D3A]">
                    {t(item.caption)}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT SECTION + 4 STAT COUNTERS */}
      <section id="about" className="py-16 md:py-20 bg-white bg-islamic-pattern border-y border-[#C9A24B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="font-arabic text-3xl sm:text-4xl text-[#C9A24B] mb-2 leading-relaxed">
                {ABOUT_SECTION.verseArabic}
              </p>
              <p className="text-sm text-[#3F554C] italic mb-6">
                {t(ABOUT_SECTION.verseTranslation)}
              </p>
              <SectionTitle
                eyebrow={lang === 'bn' ? 'আমাদের পরিচিতি' : 'About Our School'}
                title={
                  lang === 'bn'
                    ? 'উদয়ন ইসলামিক স্কুলে স্বাগতম'
                    : 'Welcome to Udayan Islamic School'
                }
                subtitle={t(ABOUT_SECTION.intro)}
              />
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0B4D3A] hover:text-[#A68232] transition-colors"
              >
                <span>{t(UI_STRINGS.common.readMore)}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* 4 Stat Counters */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {ABOUT_SECTION.stats.map((stat, idx) => (
              <Reveal key={idx} delayMs={idx * 70}>
                <div className="bg-[#FAF7F0] rounded-2xl border border-[#C9A24B]/30 p-6 text-center h-full shadow-xs">
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#0B4D3A] tabular-nums mb-1.5">
                    {t(stat.value)}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#3F554C]">
                    {t(stat.label)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VIDEO SECTION */}
      <section id="video" className="py-16 md:py-22 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Playable Interactive Video Showcase */}
            <Reveal className="lg:col-span-7">
              <SchoolVideoPlayer />
            </Reveal>

            {/* Video Highlights & Social Buttons */}
            <Reveal className="lg:col-span-5" delayMs={100}>
              <p className="text-xs font-semibold tracking-wider text-[#A68232] mb-2">
                {lang === 'bn' ? 'ভিডিও পরিচিতি' : 'Campus Showcase'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B4D3A] mb-3">
                {t(VIDEO_SECTION.title)}
              </h2>
              <p className="text-sm sm:text-base text-[#3F554C] leading-relaxed mb-6">
                {t(VIDEO_SECTION.subtitle)}
              </p>

              <ul className="space-y-3 mb-7">
                {VIDEO_SECTION.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#10261E]">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#0B4D3A] shrink-0 mt-0.5" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B4D3A] text-[#FAF7F0] text-sm font-semibold hover:bg-[#073528] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E8D29B]" />
                  <span>{t(UI_STRINGS.common.whatsapp)}</span>
                </a>
                <a
                  href={SITE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#0B4D3A]/25 bg-white text-[#0B4D3A] text-sm font-semibold hover:bg-[#E8F1EC] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                  <span>{t(UI_STRINGS.common.facebook)}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. PRINCIPAL'S MESSAGE */}
      <section className="py-16 md:py-20 bg-white border-y border-[#C9A24B]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-[#FAF7F0] rounded-3xl border border-[#C9A24B]/30 p-6 sm:p-10 shadow-xs">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-4">
                  <div className="aspect-[5/6] rounded-2xl overflow-hidden border-2 border-[#C9A24B]/40 bg-[#E8F1EC] max-w-[260px] mx-auto">
                    <img
                      src={SITE_INFO.principal.photo}
                      alt={SITE_INFO.principal.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="md:col-span-8">
                  <p className="text-xs font-semibold tracking-wider text-[#A68232] mb-2">
                    {t(UI_STRINGS.nav.principal)}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B4D3A] mb-4">
                    {lang === 'bn' ? 'অধ্যক্ষের শুভেচ্ছা বাণী' : 'Message from the Principal'}
                  </h2>
                  <p className="text-sm sm:text-base text-[#10261E] leading-relaxed mb-5">
                    {t(SITE_INFO.principal.messageShort)}
                  </p>
                  <div className="mb-4">
                    <p className="font-display text-lg font-bold text-[#0B4D3A]">
                      {SITE_INFO.principal.name}
                    </p>
                    <p className="text-xs sm:text-sm text-[#3F554C]">
                      {t(SITE_INFO.principal.designation)}
                    </p>
                  </div>
                  <p className="text-xs text-[#A68232] italic mb-5">
                    * {t(SITE_INFO.principal.sampleNote)}
                  </p>
                  <Link
                    to="/principal-message"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0B4D3A] hover:text-[#A68232] transition-colors"
                  >
                    <span>{t(UI_STRINGS.common.readMore)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. CLASSES GRID (PLAY – CLASS 5 & AFTER-SCHOOL MAKTAB) */}
      <section id="classes" className="py-16 md:py-22 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            arabic="طَلَبُ الْعِلْمِ"
            eyebrow={lang === 'bn' ? 'পাঠ্যক্রম ও শ্রেণিসমূহ' : 'Academic Programs'}
            title={
              lang === 'bn'
                ? 'আমাদের শ্রেণিসমূহ (প্লে – পঞ্চম শ্রেণি)'
                : 'Our Classes (Play – Class 5 & Maktab)'
            }
            subtitle={
              lang === 'bn'
                ? 'প্লে গ্রুপ থেকে পঞ্চম শ্রেণি পর্যন্ত পূর্ণাঙ্গ প্রাথমিক শিক্ষা এবং বিকালের বিশেষ আফটার-স্কুল মক্তব বিভাগ।'
                : 'Complete early and primary schooling from Play Group to Class 5, plus our dedicated After-School Maktab program.'
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {CLASSES.map((cls, idx) => (
              <Reveal key={cls.id} delayMs={idx * 45}>
                <ClassCard cls={cls} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7B. SPECIAL EDUCATION PROGRAMS (8 PROGRAMS FROM OFFICIAL FLYER) */}
      <section id="special-programs" className="py-16 md:py-22 bg-white border-t border-[#C9A24B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            arabic="بَرَامِجُنَا الْخَاصَّةُ"
            eyebrow={lang === 'bn' ? 'ইসলামী ও আধুনিক দক্ষতা' : 'Islamic & Modern Enrichment'}
            title={
              lang === 'bn'
                ? 'আমাদের বিশেষ শিক্ষা কার্যক্রম'
                : 'Our Special Education Programs'
            }
            subtitle={
              lang === 'bn'
                ? 'নিয়মিত শ্রেণির পাশাপাশি শিশুদের দ্বীনি, ভাষাগত ও সৃজনশীল দক্ষতা বিকাশে আমাদের ৮টি বিশেষ কার্যক্রম।'
                : 'Eight signature programs nurturing Quranic mastery, communication, creativity, and personal growth.'
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {SPECIAL_PROGRAMS.map((prog, idx) => {
              const isQuran = prog.category === 'quran';
              return (
                <Reveal key={prog.id} delayMs={idx * 45}>
                  <div className="bg-[#FAF7F0] rounded-2xl border border-[#0B4D3A]/10 overflow-hidden h-full hover:border-[#C9A24B] hover:shadow-md hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                    {/* Photo + calligraphy overlay header */}
                    <div className="h-28 sm:h-32 relative overflow-hidden bg-[#0B4D3A]">
                      <img
                        src={prog.image}
                        alt={t(prog.title)}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.06] transition-transform duration-500"
                      />
                      <div
                        className={`absolute inset-0 ${
                          isQuran
                            ? 'bg-gradient-to-t from-[#05241B]/90 via-[#0B4D3A]/35 to-transparent'
                            : 'bg-gradient-to-t from-[#073528]/85 via-[#0B4D3A]/25 to-transparent'
                        }`}
                        aria-hidden="true"
                      />
                      <p className="absolute right-3 top-2.5 font-arabic text-2xl text-[#E8D29B] drop-shadow">
                        {prog.arabic}
                      </p>
                      <div
                        className={`absolute left-3 bottom-2.5 w-10 h-10 rounded-xl flex items-center justify-center border shadow-sm ${
                          isQuran
                            ? 'bg-[#0B4D3A]/90 text-[#E8D29B] border-[#C9A24B]/60'
                            : 'bg-white/95 text-[#0B4D3A] border-[#C9A24B]/50'
                        }`}
                      >
                        {programIconMap[prog.icon]}
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 flex-1">
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#0B4D3A] mb-1.5">
                        {t(prog.title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#3F554C] leading-relaxed">
                        {t(prog.subtitle)}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. VISION, MISSION & POLICIES */}
      <section className="py-16 md:py-22 bg-[#0B4D3A] text-[#FAF7F0] bg-islamic-pattern-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            variant="dark"
            eyebrow={lang === 'bn' ? 'আমাদের আদর্শ' : 'Our Foundation'}
            title={
              lang === 'bn' ? 'ভিশন, মিশন ও নীতিমালা' : 'Vision, Mission & Policies'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VISION_MISSION_CARDS.map((card, idx) => (
              <Reveal key={card.id} delayMs={idx * 80}>
                <div className="bg-[#073528]/80 rounded-2xl border border-[#C9A24B]/35 p-7 h-full flex flex-col">
                  <p className="font-arabic text-3xl text-[#E8D29B] mb-2">{card.arabic}</p>
                  <h3 className="font-display text-xl font-bold text-[#FAF7F0] mb-3">
                    {t(card.title)}
                  </h3>
                  <p className="text-sm text-[#E8F1EC]/85 leading-relaxed">
                    {t(card.desc)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/vision-mission"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#E8D29B] hover:text-white transition-colors"
            >
              <span>{t(UI_STRINGS.common.readMore)}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. WHY US / FACILITIES (6 PROFESSIONAL REAL ICON CARDS) */}
      <section id="facilities" className="py-16 md:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow={lang === 'bn' ? 'কেন আমাদের বেছে নেবেন' : 'Why Choose Us'}
            title={
              lang === 'bn'
                ? 'আমাদের বিশেষ সুবিধাসমূহ'
                : 'Our Key Facilities & Strengths'
            }
            subtitle={
              lang === 'bn'
                ? 'শিশুর সার্বিক বিকাশ, নৈতিকতা ও আধুনিক দক্ষতা নিশ্চিত করতে আমাদের ৬টি মূল বৈশিষ্ট্য।'
                : 'Six thoughtful pillars that nurture your child’s faith, fluency, character, and academic joy.'
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACILITIES.map((fac, idx) => (
              <Reveal key={fac.id} delayMs={idx * 60}>
                <div className="bg-[#FAF7F0] rounded-2xl border border-[#0B4D3A]/10 overflow-hidden h-full hover:border-[#C9A24B]/70 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                  {/* Photo header for each facility */}
                  <div className="h-36 sm:h-40 relative overflow-hidden bg-[#0B4D3A]">
                    <img
                      src={fac.image}
                      alt={t(fac.title)}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.06] transition-transform duration-500"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#05241B]/75 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    {/* Double-ringed professional icon badge */}
                    <div className="absolute left-4 bottom-3 w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B4D3A] to-[#126950] p-0.5 shadow-md">
                      <div className="w-full h-full rounded-[10px] border border-[#E8D29B]/55 flex items-center justify-center text-[#E8D29B]">
                        {facilityIconMap[fac.icon]}
                      </div>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6 flex-1">
                    <h3 className="font-display text-lg font-bold text-[#0B4D3A] mb-2">
                      {t(fac.title)}
                    </h3>
                    <p className="text-sm text-[#3F554C] leading-relaxed">
                      {t(fac.desc)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. ADMISSION NOTICE (2 CLICKABLE FLYERS + APPLY CTA) */}
      <section id="notice" className="py-16 md:py-22 bg-[#FAF7F0] bg-islamic-pattern border-y border-[#C9A24B]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow={lang === 'bn' ? 'ভর্তি বিজ্ঞপ্তি ২০২৭' : 'Admission Circular 2027'}
            title={
              lang === 'bn'
                ? 'ভর্তি পোস্টার ও বিজ্ঞপ্তি'
                : 'Admission Notices & Flyers'
            }
            subtitle={
              lang === 'bn'
                ? 'বড় করে দেখতে যেকোনো পোস্টারে ক্লিক করুন।'
                : 'Click any flyer below to view it full-size in the lightbox.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {ADMISSION_FLYERS.map((flyer, idx) => (
              <Reveal key={flyer.id} delayMs={idx * 80}>
                <button
                  type="button"
                  onClick={() => setFlyerIndex(idx)}
                  className="group w-full text-left bg-white rounded-2xl overflow-hidden border border-[#C9A24B]/30 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-full"
                >
                  <div className="aspect-[5/7] relative overflow-hidden bg-[#073528]">
                    <img
                      src={flyer.src}
                      alt={t(flyer.title)}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    {flyer.isPhotoPoster && (
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06291F]/95 via-[#073528]/35 to-[#06291F]/40 flex flex-col justify-between p-5 sm:p-6 text-[#FAF7F0]">
                        <div className="text-center pt-1">
                          <p className="font-arabic text-xl sm:text-2xl text-[#E8D29B] drop-shadow">
                            خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
                          </p>
                          <p className="text-xs font-semibold text-[#FAF7F0]/90 mt-1">
                            {lang === 'bn' ? 'উদয়ন ইসলামিক স্কুল' : 'UDAYAN ISLAMIC SCHOOL'}
                          </p>
                        </div>

                        <div className="text-center space-y-2 pb-4">
                          <span className="inline-block bg-[#C9A24B] text-[#073528] font-display text-xs sm:text-sm font-bold px-4 py-1 rounded-full shadow">
                            {lang === 'bn' ? 'ভর্তি চলছে – ২০২৭' : 'ADMISSION OPEN – 2027'}
                          </span>
                          <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug drop-shadow">
                            {lang === 'bn'
                              ? 'আফটার-স্কুল মক্তব ও হিফজ'
                              : 'After-School Maktab & Hifz'}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#E8F1EC] leading-relaxed">
                            {lang === 'bn'
                              ? 'নূরানী কায়দা · আমপারা · তাজবীদ · হিফজ · মাসনুন দোয়া'
                              : 'Noorani Qaida · Ampara · Tajweed · Hifz · Daily Duas'}
                          </p>
                          <div className="pt-2 border-t border-[#E8D29B]/35 text-xs sm:text-sm text-[#E8D29B] font-semibold">
                            <p>{lang === 'bn' ? 'বিকাল ৩:৩০ – ৫:১৫' : '3:30 PM – 5:15 PM'}</p>
                            <p className="tabular-nums mt-0.5">01626-298149 | 01924-713619</p>
                          </div>
                        </div>
                      </div>
                    )}
                    <span className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#073528]/85 text-[#E8D29B] flex items-center justify-center border border-[#C9A24B]/40">
                      <ZoomIn className="w-4.5 h-4.5" />
                    </span>
                  </div>
                  <div className="p-4 mt-auto">
                    <p className="font-display text-base font-bold text-[#0B4D3A]">
                      {t(flyer.title)}
                    </p>
                    <p className="text-xs text-[#3F554C] mt-1">{t(flyer.caption)}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/admission-form"
              className="btn-gold-shine inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#C9A24B] text-[#073528] font-display text-base font-bold hover:bg-[#B89038] transition-colors shadow-sm"
            >
              <span>{t(UI_STRINGS.common.applyOnline)}</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. ADMISSION PROCESS (4 STEPS) */}
      <section className="py-16 md:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow={lang === 'bn' ? 'সহজ ৪টি ধাপ' : '4 Simple Steps'}
            title={lang === 'bn' ? 'ভর্তি প্রক্রিয়া' : 'Admission Process'}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {ADMISSION_STEPS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 70}>
                <StepCard
                  step={item.step}
                  title={t(item.title)}
                  desc={t(item.desc)}
                  image={item.image}
                  isLast={idx === ADMISSION_STEPS.length - 1}
                />
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/admission-process"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B4D3A] hover:text-[#A68232] transition-colors"
            >
              <span>
                {lang === 'bn'
                  ? 'বিস্তারিত ভর্তি নির্দেশিকা দেখুন'
                  : 'View Full Admission Guidelines'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. GALLERY (MASONRY GRID WITH LIGHTBOX) */}
      <section id="gallery" className="py-16 md:py-22 bg-[#FAF7F0] border-y border-[#C9A24B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow={lang === 'bn' ? 'ছবির অ্যালবাম' : 'Campus Moments'}
            title={lang === 'bn' ? 'ফটো গ্যালারি' : 'Photo Gallery'}
          />

          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {(
              [
                { id: 'all', label: t(UI_STRINGS.common.all) },
                { id: 'campus', label: lang === 'bn' ? 'ক্যাম্পাস' : 'Campus' },
                { id: 'quran', label: lang === 'bn' ? 'কুরআন ও সালাত' : 'Quran & Salah' },
                { id: 'activities', label: lang === 'bn' ? 'সহ-শিক্ষা' : 'Activities' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setGalleryFilter(tab.id);
                  setGalleryIndex(null);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  galleryFilter === tab.id
                    ? 'bg-[#0B4D3A] text-[#FAF7F0]'
                    : 'bg-white text-[#3F554C] border border-[#0B4D3A]/15 hover:text-[#0B4D3A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setGalleryIndex(idx)}
                className="group block w-full break-inside-avoid rounded-2xl overflow-hidden bg-white border border-[#0B4D3A]/10 shadow-xs hover:shadow-md transition-all cursor-pointer text-left"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.src}
                    alt={t(item.title)}
                    loading="lazy"
                    className="w-full h-auto block group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span className="absolute inset-0 bg-[#073528]/0 group-hover:bg-[#073528]/30 transition-colors flex items-center justify-center">
                    <ZoomIn className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                </div>
                <p className="px-4 py-3 text-sm font-semibold text-[#0B4D3A]">
                  {t(item.title)}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 13. NEWS & ACADEMIC CALENDAR */}
      <section className="py-16 md:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow={lang === 'bn' ? 'আপডেট ও সময়সূচি' : 'Updates & Schedule'}
            title={
              lang === 'bn'
                ? 'সর্বশেষ সংবাদ ও একাডেমিক ক্যালেন্ডার'
                : 'Latest News & Academic Calendar'
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-5">
              {LATEST_NOTICES.map((notice) => (
                <article
                  key={notice.id}
                  className="bg-[#FAF7F0] rounded-2xl border border-[#0B4D3A]/10 p-6 shadow-xs"
                >
                  <p className="text-xs font-semibold text-[#A68232] mb-2 inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{t(notice.date)}</span>
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B4D3A] mb-2">
                    {t(notice.title)}
                  </h3>
                  <p className="text-sm text-[#3F554C] leading-relaxed">
                    {t(notice.summary)}
                  </p>
                </article>
              ))}
            </div>

            <div className="lg:col-span-6 bg-[#FAF7F0] rounded-2xl border border-[#C9A24B]/30 p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-[#0B4D3A] mb-5">
                {lang === 'bn'
                  ? 'একাডেমিক ক্যালেন্ডার (২০২৬–২০২৭)'
                  : 'Academic Calendar (2026–2027)'}
              </h3>
              <ol className="relative border-s border-[#C9A24B]/50 space-y-6 ms-3 ps-6">
                {ACADEMIC_CALENDAR.map((event) => (
                  <li key={event.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -start-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#0B4D3A] border-2 border-[#E8D29B]"
                    />
                    <p className="text-xs font-bold text-[#A68232] tabular-nums mb-0.5">
                      {t(event.date)}
                    </p>
                    <h4 className="font-display text-base font-bold text-[#0B4D3A]">
                      {t(event.title)}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#3F554C]">
                      {t(event.detail)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ ACCORDION */}
      <section className="py-16 md:py-22 bg-[#FAF7F0] border-y border-[#C9A24B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow={lang === 'bn' ? 'সচরাচর জিজ্ঞাসিত প্রশ্ন' : 'Common Questions'}
            title={lang === 'bn' ? 'সাধারণ জিজ্ঞাসা (FAQ)' : 'Frequently Asked Questions'}
          />
          <FAQ items={FAQS} defaultOpenIndex={0} />
          <div className="text-center mt-8">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B4D3A] hover:text-[#A68232] transition-colors"
            >
              <span>{lang === 'bn' ? 'সকল প্রশ্নোত্তর পাতা দেখুন' : 'Visit Full FAQ Page'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 15. CONTACT SECTION */}
      <section id="contact" className="py-16 md:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow={lang === 'bn' ? 'আমাদের সাথে যুক্ত হোন' : 'Get in Touch'}
            title={lang === 'bn' ? 'যোগাযোগ করুন' : 'Contact Us'}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#FAF7F0] rounded-2xl border border-[#0B4D3A]/10 p-5">
                  <MapPin className="w-5 h-5 text-[#C9A24B] mb-2" />
                  <p className="font-display text-sm font-bold text-[#0B4D3A] mb-1">
                    {lang === 'bn' ? 'ঠিকানা' : 'Address'}
                  </p>
                  <p className="text-sm text-[#3F554C]">
                    {lang === 'bn' ? SITE_INFO.address : SITE_INFO.addressEn}
                  </p>
                </div>

                <div className="bg-[#FAF7F0] rounded-2xl border border-[#0B4D3A]/10 p-5">
                  <Phone className="w-5 h-5 text-[#C9A24B] mb-2" />
                  <p className="font-display text-sm font-bold text-[#0B4D3A] mb-1">
                    {lang === 'bn' ? 'ফোন ও হোয়াটসঅ্যাপ' : 'Phone & WhatsApp'}
                  </p>
                  <p className="text-sm text-[#3F554C]">{SITE_INFO.phone}</p>
                </div>

                <div className="bg-[#FAF7F0] rounded-2xl border border-[#0B4D3A]/10 p-5">
                  <Mail className="w-5 h-5 text-[#C9A24B] mb-2" />
                  <p className="font-display text-sm font-bold text-[#0B4D3A] mb-1">
                    {lang === 'bn' ? 'ইমেইল' : 'Email'}
                  </p>
                  <p className="text-sm text-[#3F554C]">{SITE_INFO.email}</p>
                </div>

                <div className="bg-[#FAF7F0] rounded-2xl border border-[#0B4D3A]/10 p-5">
                  <Clock className="w-5 h-5 text-[#C9A24B] mb-2" />
                  <p className="font-display text-sm font-bold text-[#0B4D3A] mb-1">
                    {lang === 'bn' ? 'ক্লাসের সময়' : 'School Hours'}
                  </p>
                  <p className="text-xs sm:text-sm text-[#3F554C]">
                    {t(SITE_INFO.classHours)}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#0B4D3A]/15 shadow-xs h-64 bg-[#E8F1EC]">
                <iframe
                  src={SITE_INFO.mapEmbedUrl}
                  title="Udayan Islamic School Map - Mirpur-2, Dhaka"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#FAF7F0] rounded-3xl border border-[#C9A24B]/30 p-6 sm:p-8 shadow-xs">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B4D3A] mb-2">
                {lang === 'bn' ? 'সরাসরি বার্তা পাঠান' : 'Send Us a Message'}
              </h3>
              <p className="text-sm text-[#3F554C] mb-6">
                {lang === 'bn'
                  ? 'ভর্তি বা যেকোনো প্রশ্ন থাকলে নিচের ফরমে লিখুন, আমরা দ্রুত যোগাযোগ করব।'
                  : 'Have a question about admission or classes? Leave us a message and we will respond promptly.'}
              </p>

              {contactSent ? (
                <div className="bg-white rounded-2xl border border-[#0B4D3A]/15 p-6 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#0B4D3A] mx-auto" />
                  <p className="font-display text-lg font-bold text-[#0B4D3A]">
                    {lang === 'bn' ? 'ধন্যবাদ! আপনার বার্তাটি পেয়েছি।' : 'Thank you! Your message has been received.'}
                  </p>
                  <p className="text-sm text-[#3F554C]">
                    {lang === 'bn'
                      ? 'ইনশাআল্লাহ শীঘ্রই আমাদের অফিস থেকে আপনার সাথে যোগাযোগ করা হবে।'
                      : 'Our school office will get back to you shortly, InshaAllah.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSent(false)}
                    className="text-sm font-bold text-[#A68232] hover:underline cursor-pointer"
                  >
                    {lang === 'bn' ? 'আরেকটি বার্তা পাঠান' : 'Send another message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                      {lang === 'bn' ? 'আপনার নাম' : 'Your Name'} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder={lang === 'bn' ? 'পূর্ণ নাম লিখুন' : 'Enter your full name'}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                      {lang === 'bn' ? 'মোবাইল / হোয়াটসঅ্যাপ নম্বর' : 'Phone / WhatsApp Number'} *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      placeholder="01626-298149"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-msg" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                      {lang === 'bn' ? 'আপনার বার্তা' : 'Message'} *
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder={lang === 'bn' ? 'আপনার প্রশ্ন বা মতামত লিখুন...' : 'Write your question or inquiry...'}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none resize-y"
                      required
                    />
                  </div>
                  {contactError && (
                    <p className="text-xs font-medium text-red-700" role="alert">
                      {contactError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0B4D3A] text-[#FAF7F0] font-display text-sm font-bold hover:bg-[#073528] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#E8D29B]" />
                    <span>{t(UI_STRINGS.common.sendMessage)}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          <GeometricDivider className="mt-16" />
        </div>
      </section>

      {/* Lightboxes */}
      <Lightbox
        images={flyerLightboxImages}
        currentIndex={flyerIndex}
        onClose={() => setFlyerIndex(null)}
        onChangeIndex={setFlyerIndex}
      />
      <Lightbox
        images={galleryLightboxImages}
        currentIndex={galleryIndex}
        onClose={() => setGalleryIndex(null)}
        onChangeIndex={setGalleryIndex}
      />
    </>
  );
}
