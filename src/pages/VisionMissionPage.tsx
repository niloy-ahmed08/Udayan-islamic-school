import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { SITE_INFO, UI_STRINGS, VISION_MISSION_CARDS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { PageSEO } from '../components/layout/PageSEO';
import { PageBanner } from '../components/layout/PageBanner';

export function VisionMissionPage() {
  const { lang, t } = useLanguage();

  const coreValues = [
    {
      bn: 'শিশুর প্রতি ভালোবাসা, সম্মান ও শারীরিক শাস্তিমুক্ত শিক্ষণ পরিবেশ',
      en: 'Warmth, dignity, and strictly corporal-punishment-free classrooms',
    },
    {
      bn: 'কুরআন-সুন্নাহর আলোকে সততা, সালাত ও আদব-আখলাক অনুশীলন',
      en: 'Honesty, Salah, and Prophetic manners rooted in the Quran & Sunnah',
    },
    {
      bn: 'বাংলা, ইংরেজি ও আরবি—এই ত্রিভাষিক ভিত্তি গড়ে তোলা',
      en: 'Balanced trilingual foundation in Bangla, English, and Arabic',
    },
    {
      bn: 'অভিভাবকদের সাথে স্বচ্ছ যোগাযোগ ও যৌথ দায়িত্ববোধ',
      en: 'Transparent communication and active partnership with parents',
    },
  ];

  return (
    <>
      <PageSEO
        title={`${t(UI_STRINGS.nav.visionMission)} – ${t(SITE_INFO.name)}`}
        description={t(VISION_MISSION_CARDS[0].desc)}
      />
      <PageBanner
        arabic="وَمَن يُؤْتَ ٱلْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا"
        title={t(UI_STRINGS.nav.visionMission)}
        subtitle={
          lang === 'bn'
            ? 'আমাদের লক্ষ্য, উদ্দেশ্য এবং শিশুবান্ধব শিক্ষা নীতিমালা'
            : 'Our guiding vision, mission, and child-centered school policies'
        }
        breadcrumb={t(UI_STRINGS.nav.visionMission)}
      />

      <section className="py-14 md:py-20 bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VISION_MISSION_CARDS.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-3xl border border-[#C9A24B]/30 p-7 shadow-xs flex flex-col"
              >
                <p className="font-arabic text-3xl text-[#C9A24B] mb-2">{card.arabic}</p>
                <h2 className="font-display text-2xl font-bold text-[#0B4D3A] mb-3">
                  {t(card.title)}
                </h2>
                <p className="text-sm sm:text-base text-[#3F554C] leading-relaxed">
                  {t(card.desc)}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#0B4D3A] text-[#FAF7F0] rounded-3xl p-7 sm:p-10 bg-islamic-pattern-light">
            <h2 className="font-display text-2xl font-bold text-[#E8D29B] mb-6">
              {lang === 'bn' ? 'আমাদের মূল অঙ্গীকারসমূহ' : 'Our Core Commitments'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {coreValues.map((val, idx) => (
                <div
                  key={idx}
                  className="bg-[#073528]/80 rounded-2xl border border-[#C9A24B]/30 p-5 flex items-start gap-3"
                >
                  <ShieldCheck className="w-5 h-5 text-[#E8D29B] shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-[#FAF7F0]/95">{t(val)}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                to="/admission-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C9A24B] text-[#073528] font-display font-bold hover:bg-[#D8B45E] transition-colors"
              >
                <span>{t(UI_STRINGS.common.applyOnline)}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
