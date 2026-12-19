import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

interface FAQProps {
  items: FaqItem[];
  defaultOpenIndex?: number;
}

export function FAQ({ items, defaultOpenIndex = 0 }: FAQProps) {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-colors bg-white overflow-hidden ${
              isOpen ? 'border-[#C9A24B]/60 shadow-xs' : 'border-[#0B4D3A]/10'
            }`}
          >
            <button
              type="button"
              id={`faq-btn-${item.id}`}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FAF7F0]/70 transition-colors"
            >
              <span className="font-display text-base sm:text-[17px] font-semibold text-[#0B4D3A]">
                {t(item.question)}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#C9A24B] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                role="region"
                aria-labelledby={`faq-btn-${item.id}`}
                className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] text-[#3F554C] leading-relaxed border-t border-[#0B4D3A]/6"
              >
                {t(item.answer)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
