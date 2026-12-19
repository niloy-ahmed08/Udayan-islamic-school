import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { UI_STRINGS } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export interface LightboxImage {
  src: string;
  title: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  images,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (currentIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        onChangeIndex((currentIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [currentIndex, images.length, onClose, onChangeIndex]);

  if (currentIndex === null || !images[currentIndex]) return null;

  const active = images[currentIndex];
  const hasMultiple = images.length > 1;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#05241B]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t(UI_STRINGS.common.close)}
        className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-[#C9A24B] hover:text-[#073528] transition-colors flex items-center justify-center cursor-pointer"
      >
        <X className="w-6 h-6" />
      </button>

      {hasMultiple && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((currentIndex - 1 + images.length) % images.length);
          }}
          aria-label="Previous image"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-[#C9A24B] hover:text-[#073528] transition-colors flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      <div
        className="max-w-4xl w-full flex flex-col items-center gap-4 modal-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={active.src}
          alt={active.title}
          className="max-h-[76vh] w-auto max-w-full rounded-xl shadow-2xl border border-[#C9A24B]/30 bg-[#FAF7F0]"
        />
        <div className="text-center text-[#FAF7F0]">
          <p className="font-display text-lg font-bold">{active.title}</p>
          {active.caption && (
            <p className="text-sm text-[#E8D29B] mt-0.5">{active.caption}</p>
          )}
          {hasMultiple && (
            <p className="text-xs text-[#E8F1EC]/70 mt-1 tabular-nums">
              {currentIndex + 1} / {images.length}
            </p>
          )}
        </div>
      </div>

      {hasMultiple && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((currentIndex + 1) % images.length);
          }}
          aria-label="Next image"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-[#C9A24B] hover:text-[#073528] transition-colors flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
