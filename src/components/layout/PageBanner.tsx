import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { UI_STRINGS } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

interface PageBannerProps {
  title: string;
  subtitle?: string;
  arabic?: string;
  breadcrumb: string;
}

export function PageBanner({ title, subtitle, arabic, breadcrumb }: PageBannerProps) {
  const { t } = useLanguage();

  return (
    <section className="bg-[#0B4D3A] text-[#FAF7F0] bg-islamic-pattern-light py-14 md:py-18 border-b border-[#C9A24B]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-xs text-[#E8D29B]/90 mb-4">
          <Link to="/" className="hover:text-white transition-colors">
            {t(UI_STRINGS.nav.home)}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#FAF7F0] font-medium">{breadcrumb}</span>
        </nav>
        {arabic && (
          <p className="font-arabic text-2xl sm:text-3xl text-[#E8D29B] mb-2">{arabic}</p>
        )}
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF7F0] leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-sm sm:text-base text-[#E8F1EC]/85 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
