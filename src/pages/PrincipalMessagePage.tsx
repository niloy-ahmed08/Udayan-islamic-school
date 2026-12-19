import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_INFO, UI_STRINGS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { PageSEO } from '../components/layout/PageSEO';
import { PageBanner } from '../components/layout/PageBanner';

export function PrincipalMessagePage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <PageSEO
        title={`${t(UI_STRINGS.nav.principal)} – ${t(SITE_INFO.name)}`}
        description={t(SITE_INFO.principal.messageShort)}
      />
      <PageBanner
        arabic="بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
        title={t(UI_STRINGS.nav.principal)}
        subtitle={SITE_INFO.principal.name}
        breadcrumb={t(UI_STRINGS.nav.principal)}
      />

      <section className="py-14 md:py-20 bg-[#FAF7F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-[#C9A24B]/30 p-7 sm:p-10 shadow-xs">
            <div className="flex flex-col md:flex-row gap-8 items-start mb-8 pb-8 border-b border-[#0B4D3A]/10">
              <div className="w-52 aspect-[5/6] rounded-2xl overflow-hidden border-2 border-[#C9A24B]/40 bg-[#E8F1EC] shrink-0 mx-auto md:mx-0">
                <img
                  src={SITE_INFO.principal.photo}
                  alt={SITE_INFO.principal.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-2 text-center md:text-left">
                <p className="text-xs font-semibold text-[#A68232]">
                  {lang === 'bn' ? 'অধ্যক্ষের পরিচিতি' : 'School Leadership'}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B4D3A]">
                  {SITE_INFO.principal.name}
                </h2>
                <p className="text-sm font-medium text-[#3F554C]">
                  {t(SITE_INFO.principal.designation)}
                </p>
                <p className="text-xs text-[#A68232] italic pt-2">
                  * {t(SITE_INFO.principal.sampleNote)}
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm sm:text-base text-[#10261E] leading-relaxed">
              {SITE_INFO.principal.messageFull.map((para, idx) => (
                <p key={idx}>{t(para)}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#0B4D3A]/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-[#0B4D3A]">
                  {SITE_INFO.principal.name}
                </p>
                <p className="text-xs text-[#3F554C]">{t(SITE_INFO.principal.designation)}</p>
              </div>
              <Link
                to="/admission-form"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C9A24B] text-[#073528] font-display text-sm font-bold hover:bg-[#B89038] transition-colors"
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
