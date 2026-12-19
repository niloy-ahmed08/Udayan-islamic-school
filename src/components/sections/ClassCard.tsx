import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import type { ClassItem } from '../../data/siteData';
import { UI_STRINGS } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

interface ClassCardProps {
  cls: ClassItem;
}

export function ClassCard({ cls }: ClassCardProps) {
  const { t } = useLanguage();

  return (
    <article className="bg-white rounded-2xl border border-[#0B4D3A]/10 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
      {/* Photo + subtle Arabic calligraphy overlay, compact on mobile phones */}
      <div className="h-28 sm:h-auto sm:aspect-[16/10] bg-[#0B4D3A] overflow-hidden relative">
        <img
          src={cls.image}
          alt={t(cls.name)}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#05241B]/82 via-[#0B4D3A]/30 to-transparent"
          aria-hidden="true"
        />
        {cls.arabicLabel && (
          <p className="absolute right-3 top-2.5 font-arabic text-2xl sm:text-3xl text-[#E8D29B] drop-shadow-md leading-none">
            {cls.arabicLabel}
          </p>
        )}
        <div className="absolute left-3 bottom-2.5 right-3 flex items-end justify-between gap-2 text-[#FAF7F0]">
          <h3 className="font-display text-base sm:text-xl font-bold leading-tight drop-shadow">
            {t(cls.name)}
          </h3>
        </div>
      </div>

      {/* Tighter mobile padding & spacing so Play–Class 5 cards stay compact on phones */}
      <div className="p-3.5 sm:p-5 flex flex-col flex-1">
        <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] sm:text-xs text-[#3F554C] mb-1.5 sm:mb-2">
          <span className="truncate">{t(cls.ageRange)}</span>
          <span className="inline-flex items-center gap-1 font-medium text-[#0B4D3A] whitespace-nowrap">
            <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C9A24B]" />
            {t(cls.time)}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#3F554C] leading-relaxed mb-2.5 sm:mb-3.5 line-clamp-2 sm:line-clamp-none">
          {t(cls.shortDesc)}
        </p>

        {/* Subject list: compact 2 items on phone, full 4 items on sm+ */}
        <div className="mb-2.5 sm:mb-3.5 pt-2 sm:pt-3 border-t border-[#0B4D3A]/8">
          <p className="hidden sm:block text-xs font-semibold text-[#0B4D3A] mb-1.5">
            {t(UI_STRINGS.common.subjects)}:
          </p>
          <ul className="space-y-0.5 sm:space-y-1 text-[11.5px] sm:text-[13px] text-[#3F554C]">
            {cls.subjects.slice(0, 4).map((sub, i) => (
              <li
                key={i}
                className={`items-start gap-1.5 ${i >= 2 ? 'hidden sm:flex' : 'flex'}`}
              >
                <span aria-hidden="true" className="text-[#C9A24B] mt-0.5">•</span>
                <span className="line-clamp-1 sm:line-clamp-none">{t(sub)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Textbook info on sm+ */}
        <div className="hidden sm:flex mb-4 items-start gap-2 text-xs text-[#3F554C] bg-[#FAF7F0] rounded-xl p-2.5 border border-[#C9A24B]/20">
          <BookOpen className="w-3.5 h-3.5 text-[#C9A24B] shrink-0 mt-0.5" />
          <span className="line-clamp-2">
            <strong className="text-[#0B4D3A]">{t(UI_STRINGS.common.textbooks)}:</strong>{' '}
            {t(cls.textbooks)}
          </span>
        </div>

        {/* Action */}
        <div className="mt-auto pt-1">
          <Link
            to={`/${cls.slug}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0B4D3A] hover:text-[#A68232] transition-colors group/link"
          >
            <span>{t(UI_STRINGS.common.viewSyllabus)}</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}
