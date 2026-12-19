import { Megaphone } from 'lucide-react';
import { NOTICE_TICKER_ITEMS, UI_STRINGS } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export function NoticeTicker() {
  const { t } = useLanguage();
  const items = [...NOTICE_TICKER_ITEMS, ...NOTICE_TICKER_ITEMS];

  return (
    <div
      className="bg-[#0B4D3A] text-[#FAF7F0] border-y border-[#C9A24B]/30 overflow-hidden"
      role="region"
      aria-label={t(UI_STRINGS.common.noticeShort)}
    >
      <div className="max-w-7xl mx-auto flex items-center">
        <div className="shrink-0 bg-[#C9A24B] text-[#073528] px-3.5 sm:px-5 py-3 flex items-center gap-2 font-display text-xs sm:text-sm font-bold z-10 shadow-sm">
          <Megaphone className="w-4 h-4 shrink-0" />
          <span className="whitespace-nowrap">{t(UI_STRINGS.common.noticeShort)}</span>
        </div>
        <div className="flex-1 overflow-hidden py-3">
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap text-xs sm:text-sm font-medium text-[#FAF7F0]/95 px-4">
            {items.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-10">
                <span>{t(item)}</span>
                <span aria-hidden="true" className="text-[#C9A24B] text-base leading-none">
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
