import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Users,
} from 'lucide-react';
import { CLASSES, SITE_INFO, UI_STRINGS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { PageSEO } from '../components/layout/PageSEO';
import { PageBanner } from '../components/layout/PageBanner';

interface ClassDetailPageProps {
  slug: string;
}

export function ClassDetailPage({ slug }: ClassDetailPageProps) {
  const { lang, t } = useLanguage();
  const cls = CLASSES.find((c) => c.slug === slug) ?? CLASSES[0];
  const otherClasses = CLASSES.filter((c) => c.slug !== cls.slug);

  return (
    <>
      <PageSEO
        title={`${t(cls.name)} – ${t(SITE_INFO.name)}`}
        description={t(cls.shortDesc)}
      />
      <PageBanner
        title={t(cls.name)}
        subtitle={t(cls.shortDesc)}
        breadcrumb={t(cls.name)}
      />

      <section className="py-12 md:py-18 bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Overview card */}
          <div className="bg-white rounded-3xl border border-[#C9A24B]/30 overflow-hidden shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 bg-[#E8F1EC]">
                <img
                  src={cls.image}
                  alt={t(cls.name)}
                  className="w-full h-full object-cover min-h-[240px]"
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center gap-5">
                <p className="text-sm sm:text-base text-[#10261E] leading-relaxed">
                  {t(cls.fullDesc)}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2.5 bg-[#FAF7F0] rounded-xl p-3 border border-[#0B4D3A]/8">
                    <Clock className="w-4.5 h-4.5 text-[#C9A24B] shrink-0" />
                    <span className="font-medium text-[#0B4D3A]">{t(cls.time)}</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-[#FAF7F0] rounded-xl p-3 border border-[#0B4D3A]/8">
                    <Users className="w-4.5 h-4.5 text-[#C9A24B] shrink-0" />
                    <span className="font-medium text-[#0B4D3A]">{t(cls.seatInfo)}</span>
                  </div>
                  <div className="flex items-start gap-2.5 bg-[#FAF7F0] rounded-xl p-3 border border-[#0B4D3A]/8 sm:col-span-2">
                    <BookOpen className="w-4.5 h-4.5 text-[#C9A24B] shrink-0 mt-0.5" />
                    <span className="text-[#3F554C]">
                      <strong className="text-[#0B4D3A]">{t(UI_STRINGS.common.textbooks)}:</strong>{' '}
                      {t(cls.textbooks)}
                    </span>
                  </div>
                </div>

                <div>
                  <Link
                    to={`/admission-form?class=${cls.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C9A24B] text-[#073528] font-display font-bold hover:bg-[#B89038] transition-colors"
                  >
                    <span>
                      {lang === 'bn'
                        ? `${t(cls.name)}-এ ভর্তি আবেদন করুন`
                        : `Apply for ${t(cls.name)}`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Subjects & Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-[#0B4D3A]/10 p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#0B4D3A] mb-4">
                {t(UI_STRINGS.common.subjects)}
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#3F554C]">
                {cls.subjects.map((sub, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#0B4D3A] shrink-0 mt-0.5" />
                    <span>{t(sub)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-[#0B4D3A]/10 p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#0B4D3A] mb-4">
                {lang === 'bn' ? 'বিশেষ গুরুত্ব ও মূল্যায়ন' : 'Key Focus & Assessment'}
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#3F554C] mb-5">
                {cls.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#C9A24B] shrink-0 mt-0.5" />
                    <span>{t(h)}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-[#E8F1EC] rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#0B4D3A]">
                <ClipboardCheck className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{t(cls.assessmentNote)}</span>
              </div>
            </div>
          </div>

          {/* Detailed Semester Syllabus */}
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0B4D3A] mb-5">
              {lang === 'bn' ? 'বিস্তারিত সিলেবাস রূপরেখা' : 'Detailed Syllabus Outline'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cls.syllabus.map((sem, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-[#C9A24B]/30 p-6 shadow-xs"
                >
                  <h3 className="font-display text-lg font-bold text-[#0B4D3A] mb-4 pb-3 border-b border-[#C9A24B]/25">
                    {t(sem.term)}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#3F554C]">
                    {sem.topics.map((topic, ti) => (
                      <li key={ti} className="flex items-start gap-2.5">
                        <span className="text-[#C9A24B] font-bold">•</span>
                        <span>{t(topic)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Explore Other Classes */}
          <div className="pt-4">
            <h2 className="font-display text-xl font-bold text-[#0B4D3A] mb-4">
              {lang === 'bn' ? 'অন্যান্য শ্রেণি দেখুন' : 'Explore Other Classes'}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {otherClasses.map((other) => (
                <Link
                  key={other.id}
                  to={`/${other.slug}`}
                  className="px-4 py-2 rounded-xl bg-white border border-[#0B4D3A]/15 text-sm font-semibold text-[#0B4D3A] hover:bg-[#0B4D3A] hover:text-[#FAF7F0] transition-colors"
                >
                  {t(other.name)}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
