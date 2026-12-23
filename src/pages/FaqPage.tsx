import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { FAQS, SITE_INFO, UI_STRINGS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { PageSEO } from '../components/layout/PageSEO';
import { PageBanner } from '../components/layout/PageBanner';
import { FAQ } from '../components/sections/FAQ';

export function FaqPage() {
  const { lang, t } = useLanguage();
  const whatsappHref = `https://wa.me/${SITE_INFO.whatsappNumber}`;

  return (
    <>
      <PageSEO
        title={`${t(UI_STRINGS.nav.faq)} – ${t(SITE_INFO.name)}`}
        description={
          lang === 'bn'
            ? 'উদয়ন ইসলামিক স্কুল সম্পর্কে অভিভাবকদের সচরাচর জিজ্ঞাসিত প্রশ্ন ও উত্তর।'
            : 'Frequently asked questions about Udayan Islamic School admissions, classes, and policies.'
        }
      />
      <PageBanner
        title={lang === 'bn' ? 'সাধারণ জিজ্ঞাসা (FAQ)' : 'Frequently Asked Questions'}
        subtitle={
          lang === 'bn'
            ? 'শ্রেণি, সময়সূচি, পাঠ্যবই, মূল্যায়ন ও ভর্তি সংক্রান্ত গুরুত্বপূর্ণ তথ্য।'
            : 'Answers to Common Questions About Classes, Timings, books, Assessments, and admissions.'
        }
        breadcrumb={t(UI_STRINGS.nav.faq)}
      />

      <section className="py-14 md:py-20 bg-[#FAF7F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <FAQ items={FAQS} defaultOpenIndex={0} />

          <div className="bg-white rounded-3xl border border-[#C9A24B]/30 p-7 sm:p-9 text-center space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B4D3A]">
              {lang === 'bn' ? 'আরও কোনো প্রশ্ন আছে?' : 'Still have a question?'}
            </h2>
            <p className="text-sm text-[#3F554C]">
              {lang === 'bn'
                ? 'আমাদের সাথে সরাসরি হোয়াটসঅ্যাপে যোগাযোগ করুন অথবা অনলাইনে ভর্তি আবেদন করুন।'
                : 'Message us Directly on WhatsApp or Start your child’s online admission application.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B4D3A] text-[#FAF7F0] text-sm font-semibold hover:bg-[#073528] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E8D29B]" />
                <span>{t(UI_STRINGS.common.whatsapp)}</span>
              </a>
              <Link
                to="/admission-form"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C9A24B] text-[#073528] text-sm font-bold hover:bg-[#B89038] transition-colors"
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
