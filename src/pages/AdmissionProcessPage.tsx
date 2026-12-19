import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { ADMISSION_STEPS, SITE_INFO, UI_STRINGS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { PageSEO } from '../components/layout/PageSEO';
import { PageBanner } from '../components/layout/PageBanner';
import { StepCard } from '../components/sections/StepCard';

export function AdmissionProcessPage() {
  const { lang, t } = useLanguage();

  const docs = [
    {
      bn: 'শিক্ষার্থীর পাসপোর্ট সাইজের ২ কপি রঙিন ছবি',
      en: '2 passport-size recent color photographs of the student',
    },
    {
      bn: 'শিক্ষার্থীর ডিজিটাল জন্মনিবন্ধন সনদের ফটোকপি',
      en: 'Photocopy of the student’s Birth Registration Certificate',
    },
    {
      bn: 'পিতা ও মাতার জাতীয় পরিচয়পত্রের (NID) ফটোকপি',
      en: 'Photocopies of Father’s & Mother’s National ID (NID) cards',
    },
    {
      bn: 'পূর্ববর্তী বিদ্যালয়ের ছাড়পত্র বা ফলাফল কার্ড (প্রযোজ্য ক্ষেত্রে)',
      en: 'Previous school report card or transfer certificate (if applicable)',
    },
  ];

  return (
    <>
      <PageSEO
        title={`${t(UI_STRINGS.nav.admissionProcess)} – ${t(SITE_INFO.name)}`}
        description={
          lang === 'bn'
            ? 'উদয়ন ইসলামিক স্কুলে ভর্তির ৪টি সহজ ধাপ ও প্রয়োজনীয় কাগজপত্রের তালিকা।'
            : '4 simple steps and required documents for admission to Udayan Islamic School.'
        }
      />
      <PageBanner
        title={t(UI_STRINGS.nav.admissionProcess)}
        subtitle={t(SITE_INFO.admissionBadge)}
        breadcrumb={t(UI_STRINGS.nav.admissionProcess)}
      />

      <section className="py-14 md:py-20 bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADMISSION_STEPS.map((item, idx) => (
              <StepCard
                key={item.step}
                step={item.step}
                title={t(item.title)}
                desc={t(item.desc)}
                image={item.image}
                isLast={idx === ADMISSION_STEPS.length - 1}
              />
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-[#C9A24B]/30 p-7 sm:p-10 shadow-xs">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[#0B4D3A] text-[#E8D29B] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0B4D3A]">
                {lang === 'bn'
                  ? 'ভর্তির জন্য প্রয়োজনীয় কাগজপত্র'
                  : 'Required Documents'}
              </h2>
            </div>

            <ul className="space-y-3 text-sm sm:text-base text-[#10261E] mb-8">
              {docs.map((doc, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0B4D3A] shrink-0 mt-0.5" />
                  <span>{t(doc)}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/admission-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C9A24B] text-[#073528] font-display font-bold hover:bg-[#B89038] transition-colors"
              >
                <span>{t(UI_STRINGS.common.applyOnline)}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#0B4D3A]/20 text-[#0B4D3A] font-display font-semibold hover:bg-[#E8F1EC] transition-colors"
              >
                <span>{t(UI_STRINGS.nav.faq)}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
