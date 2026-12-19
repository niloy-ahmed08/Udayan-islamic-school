import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  ABOUT_SECTION,
  FACILITIES,
  PHOTO_STRIP_ITEMS,
  SITE_INFO,
  UI_STRINGS,
} from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { PageSEO } from '../components/layout/PageSEO';
import { PageBanner } from '../components/layout/PageBanner';
import { GeometricDivider } from '../components/ui/GeometricDivider';

export function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <PageSEO
        title={`${t(UI_STRINGS.nav.aboutIntro)} – ${t(SITE_INFO.name)}`}
        description={t(ABOUT_SECTION.intro)}
      />
      <PageBanner
        arabic={ABOUT_SECTION.verseArabic}
        title={lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Udayan Islamic School'}
        subtitle={t(SITE_INFO.tagline)}
        breadcrumb={t(UI_STRINGS.nav.aboutIntro)}
      />

      <section className="py-14 md:py-20 bg-[#FAF7F0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-white rounded-3xl border border-[#C9A24B]/30 p-7 sm:p-10 shadow-xs text-center space-y-4">
            <p className="font-arabic text-3xl text-[#C9A24B]">{ABOUT_SECTION.verseArabic}</p>
            <p className="text-sm text-[#3F554C] italic">{t(ABOUT_SECTION.verseTranslation)}</p>
            <GeometricDivider className="my-4" />
            <p className="text-base text-[#10261E] leading-relaxed max-w-3xl mx-auto">
              {t(ABOUT_SECTION.intro)}
            </p>
            <p className="text-sm sm:text-base text-[#3F554C] leading-relaxed max-w-3xl mx-auto">
              {lang === 'bn'
                ? 'আমাদের লক্ষ্য হলো প্রতিটি শিক্ষার্থীর মধ্যে কুরআন ও সুন্নাহর প্রতি ভালোবাসা, সৎ চরিত্র, দায়িত্ববোধ এবং আধুনিক যুগের উপযোগী ভাষা ও গাণিতিক দক্ষতা একই সাথে গড়ে তোলা। ছোট শ্রেণি আকার এবং আন্তরিক শিক্ষকবৃন্দের তত্ত্বাবধানে প্রতিটি শিশু পায় ব্যক্তিগত যত্ন ও নিরাপদ শৈশব।'
                : 'Our goal is to nurture love for the Quran and Sunnah, noble character, responsibility, and strong modern literacy and numeracy in every learner. Small class sizes and caring teachers ensure personal attention in a safe, joyful environment.'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {ABOUT_SECTION.stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#0B4D3A]/10 p-6 text-center shadow-xs"
              >
                <p className="font-display text-3xl font-bold text-[#0B4D3A] tabular-nums mb-1">
                  {t(stat.value)}
                </p>
                <p className="text-xs sm:text-sm text-[#3F554C]">{t(stat.label)}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PHOTO_STRIP_ITEMS.map((item, idx) => (
              <figure key={idx} className="bg-white rounded-2xl overflow-hidden border border-[#0B4D3A]/10">
                <img
                  src={item.src}
                  alt={t(item.caption)}
                  loading="lazy"
                  className="w-full aspect-[10/7] object-cover"
                />
                <figcaption className="p-3 text-center text-sm font-semibold text-[#0B4D3A]">
                  {t(item.caption)}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-[#0B4D3A]/10 p-7 sm:p-10">
            <h2 className="font-display text-2xl font-bold text-[#0B4D3A] mb-6">
              {lang === 'bn' ? 'আমাদের মূল বৈশিষ্ট্যসমূহ' : 'What Makes Us Different'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FACILITIES.map((f) => (
                <div key={f.id} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0B4D3A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-[#0B4D3A] text-sm sm:text-base">
                      {t(f.title)}
                    </p>
                    <p className="text-xs sm:text-sm text-[#3F554C]">{t(f.desc)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/admission-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C9A24B] text-[#073528] font-display font-bold hover:bg-[#B89038] transition-colors"
              >
                <span>{t(UI_STRINGS.common.applyOnline)}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/principal-message"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#0B4D3A]/20 text-[#0B4D3A] font-display font-semibold hover:bg-[#E8F1EC] transition-colors"
              >
                <span>{t(UI_STRINGS.nav.principal)}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
