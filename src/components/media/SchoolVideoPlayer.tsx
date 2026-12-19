import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_INFO } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';
import { useAutoHideControls } from '../../hooks/useAutoHideControls';

interface VideoScene {
  id: string;
  image: string;
  arabic?: string;
  kicker: { bn: string; en: string };
  title: { bn: string; en: string };
  caption: { bn: string; en: string };
  durationMs: number;
}

const VIDEO_SCENES: VideoScene[] = [
  {
    id: 'welcome',
    image: '/src/assets/images/flyer_maktab_poster_1797699799799.jpg',
    arabic: 'وَمَن يُؤْتَ ٱلْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا',
    kicker: { bn: 'পরিচিতি', en: 'Welcome' },
    title: { bn: 'উদয়ন ইসলামিক স্কুল', en: 'Udayan Islamic School' },
    caption: {
      bn: 'ইসলামী মূল্যবোধ ও আধুনিক শিক্ষার সমন্বয় · মিরপুর-২, ঢাকা',
      en: 'Modern Education With Islamic Values · Mirpur-2, Dhaka',
    },
    durationMs: 4500,
  },
  {
    id: 'classes',
    image: '/src/assets/images/gallery_girls_reading_1797699798098.jpg',
    kicker: { bn: 'শিক্ষাবর্ষ ২০২৭', en: 'Session 2027' },
    title: { bn: 'প্লে – পঞ্চম শ্রেণি ও মক্তব', en: 'Play – Class 5 & Maktab' },
    caption: {
      bn: 'রঙিন, নিরাপদ ও শিশুবান্ধব শ্রেণিকক্ষে আনন্দময় পাঠদান',
      en: 'Joyful learning inside bright, safe, child-friendly classrooms',
    },
    durationMs: 4500,
  },
  {
    id: 'quran',
    image: '/src/assets/images/gallery_boys_quran_1797699798221.jpg',
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    kicker: { bn: 'কুরআন ও দ্বীনি শিক্ষা', en: 'Quranic Department' },
    title: {
      bn: 'নূরানী মক্তব, কায়দা-আমপারা ও হিফজ',
      en: 'Noorani Maktab, Qaida-Ampara & Hifz',
    },
    caption: {
      bn: 'সহীহ মাখরাজ ও তাজবীদের মাধ্যমে ধাপে ধাপে কুরআন শিক্ষা',
      en: 'Step-by-step Quran recitation with accurate Makharij & Tajweed',
    },
    durationMs: 4500,
  },
  {
    id: 'skills',
    image: '/src/assets/images/gallery_spoken_english_1797699799601.jpg',
    kicker: { bn: 'বিশেষ শিক্ষা কার্যক্রম', en: 'Special Programs' },
    title: {
      bn: 'Spoken English, Free Handwriting & Art',
      en: 'Spoken English, Free Handwriting & Art',
    },
    caption: {
      bn: 'আত্মবিশ্বাসী কথোপকথন, সুন্দর হাতের লেখা ও সৃজনশীল আবৃত্তি চর্চা',
      en: 'Confident speaking, neat handwriting, drawing & recitation practice',
    },
    durationMs: 4500,
  },
  {
    id: 'tarbiyah',
    image: '/src/assets/images/gallery_salah_practice_1797699797938.jpg',
    kicker: { bn: 'নৈতিকতা ও যত্ন', en: 'Care & Character' },
    title: {
      bn: 'Special Knowledge, Counseling ও সালাত',
      en: 'Special Knowledge, Counseling & Salah',
    },
    caption: {
      bn: 'সাধারণ জ্ঞান, মানসিক যত্ন ও দৈনন্দিন আদব-আখলাক গঠন',
      en: 'Practical knowledge, student counseling & Prophetic manners',
    },
    durationMs: 4500,
  },
  {
    id: 'apply',
    image: '/src/assets/images/gallery_art_calligraphy_1797699799264.jpg',
    kicker: { bn: 'ভর্তি চলছে – ২০২৭', en: 'Admission Open – 2027' },
    title: {
      bn: 'আজই আপনার সন্তানের আসন নিশ্চিত করুন',
      en: 'Enroll Your Child Today',
    },
    caption: {
      bn: '01626-298149 | 01924-713619 · মনিপুর স্কুলের মূল বালক শাখার গলি, মিরপুর-২',
      en: '01626-298149 | 01924-713619 · Monipur School Boys Branch Lane, Mirpur-2',
    },
    durationMs: 5000,
  },
];

interface SchoolVideoPlayerProps {
  autoPlay?: boolean;
  onClose?: () => void;
  isModal?: boolean;
}

export function SchoolVideoPlayer({
  autoPlay = false,
  onClose,
  isModal = false,
}: SchoolVideoPlayerProps) {
  const { lang } = useLanguage();
  const [started, setStarted] = useState(autoPlay);
  const [playing, setPlaying] = useState(autoPlay);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [ended, setEnded] = useState(false);

  const scene = VIDEO_SCENES[sceneIdx];

  const {
    visible: overlayVisible,
    show: showOverlay,
    toggle: toggleOverlay,
  } = useAutoHideControls({
    active: started && playing && !ended,
    delayMs: 2000,
  });

  useEffect(() => {
    if (!started || !playing || ended) return;

    const tickMs = 50;
    const step = (tickMs / scene.durationMs) * 100;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          if (sceneIdx < VIDEO_SCENES.length - 1) {
            setSceneIdx((idx) => idx + 1);
            return 0;
          }
          setPlaying(false);
          setEnded(true);
          return 100;
        }
        return prev + step;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [started, playing, ended, sceneIdx, scene.durationMs]);

  // If a real YouTube/Vimeo embed URL is provided in siteData.ts, play it directly
  if (SITE_INFO.videoEmbedUrl) {
    return (
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#073528] shadow-xl border border-[#C9A24B]/40">
        {isModal && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-[#C9A24B] hover:text-[#073528] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
        <iframe
          src={SITE_INFO.videoEmbedUrl}
          title={lang === 'bn' ? 'উদয়ন ইসলামিক স্কুল পরিচিতি ভিডিও' : 'Udayan Islamic School Video'}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  const startPlayback = () => {
    setStarted(true);
    setEnded(false);
    setPlaying(true);
    showOverlay();
    if (ended) {
      setSceneIdx(0);
      setProgress(0);
    }
  };

  const handleRestart = () => {
    setSceneIdx(0);
    setProgress(0);
    setEnded(false);
    setStarted(true);
    setPlaying(true);
    showOverlay();
  };

  const goScene = (idx: number) => {
    const safe = (idx + VIDEO_SCENES.length) % VIDEO_SCENES.length;
    setSceneIdx(safe);
    setProgress(0);
    setEnded(false);
    setStarted(true);
    setPlaying(true);
    showOverlay();
  };

  const showControls = !playing || ended || overlayVisible;

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#06291F] shadow-xl border border-[#C9A24B]/40 select-none">
      {/* Close button for modal mode */}
      {isModal && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
          className="absolute top-3 right-3 z-30 w-10 h-10 rounded-full bg-[#06291F]/80 text-[#FAF7F0] border border-[#C9A24B]/40 hover:bg-[#C9A24B] hover:text-[#073528] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {!started ? (
        /* Poster Frame with pulsing play button */
        <button
          type="button"
          onClick={startPlayback}
          aria-label={lang === 'bn' ? 'পরিচিতি ভিডিও চালু করুন' : 'Play school showcase video'}
          className="w-full h-full relative group cursor-pointer block text-left"
        >
          <img
            src={SITE_INFO.videoPoster}
            alt={lang === 'bn' ? 'উদয়ন ইসলামিক স্কুল পরিচিতি ভিডিও' : 'Udayan Islamic School Video Preview'}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05241B]/80 via-[#05241B]/25 to-transparent flex flex-col items-center justify-end pb-10 sm:pb-14">
            <div className="video-pulse-ring w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C9A24B] text-[#073528] flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform">
              <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#073528] ml-1 relative z-10" />
            </div>
            <span className="mt-4 text-xs sm:text-sm font-semibold text-[#FAF7F0] bg-[#06291F]/75 px-4 py-1.5 rounded-full border border-[#C9A24B]/35">
              {lang === 'bn' ? 'ভিডিও প্লে করুন (০:২৭)' : 'Play Campus Showcase (0:27)'}
            </span>
          </div>
        </button>
      ) : (
        /* Active animated video reel: tap to show/hide all text & icons, auto-hides after 2s */
        <div
          className="relative w-full h-full overflow-hidden cursor-pointer"
          onClick={() => {
            if (ended) {
              handleRestart();
              return;
            }
            if (!playing) {
              showOverlay();
              setPlaying(true);
              return;
            }
            toggleOverlay();
          }}
        >
          <img
            key={scene.id}
            src={scene.image}
            alt={scene.title[lang]}
            className={`w-full h-full object-cover ${playing ? 'animate-ken-burns' : ''}`}
          />
          <div
            className={`absolute inset-0 bg-gradient-to-t from-[#05241B]/90 via-[#073528]/45 to-[#05241B]/20 transition-opacity duration-300 ${
              showControls ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
          />

          {/* Top-left Brand Watermark (fades out after 2s while playing) */}
          <div
            className={`absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-2 z-20 transition-opacity duration-300 ${
              showControls ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white p-0.5 shadow-sm">
              <img src={SITE_INFO.logo} alt="" className="w-full h-full object-contain logo-blend" />
            </div>
            <span className="text-[11px] sm:text-xs font-semibold text-[#FAF7F0]/95 bg-[#06291F]/65 px-2.5 py-1 rounded-md">
              {lang === 'bn' ? 'উদয়ন ইসলামিক স্কুল' : 'Udayan Islamic School'}
            </span>
          </div>

          {/* Center Animated Text Overlay (fades out after 2s while playing, returns on tap) */}
          <div
            className={`absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 sm:px-12 pb-10 transition-opacity duration-300 ${
              showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#E8D29B] mb-2 uppercase">
              {scene.kicker[lang]}
            </p>
            {scene.arabic && (
              <p className="font-arabic text-xl sm:text-3xl text-[#E8D29B] mb-2 drop-shadow">
                {scene.arabic}
              </p>
            )}
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FAF7F0] leading-snug drop-shadow-md max-w-2xl">
              {scene.title[lang]}
            </h3>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-[#E8F1EC] max-w-xl leading-relaxed">
              {scene.caption[lang]}
            </p>
            {ended && (
              <div
                className="mt-5 flex flex-wrap justify-center gap-3"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 text-[#FAF7F0] border border-[#E8D29B]/50 text-xs sm:text-sm font-semibold hover:bg-white/25 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'আবার দেখুন' : 'Replay'}</span>
                </button>
                <Link
                  to="/admission-form"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C9A24B] text-[#073528] text-xs sm:text-sm font-bold hover:bg-[#D8B45E] transition-colors"
                >
                  <span>{lang === 'bn' ? 'অনলাইনে আবেদন করুন' : 'Apply Online'}</span>
                </Link>
              </div>
            )}
          </div>

          {/* Bottom Controls Bar (fades out completely after 2s while playing, returns on tap) */}
          <div
            className={`absolute inset-x-0 bottom-0 z-20 px-4 sm:px-5 pb-3 pt-6 bg-gradient-to-t from-[#041D15]/90 to-transparent transition-opacity duration-300 ${
              showControls ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Segmented timeline progress bars */}
            <div className="grid grid-cols-6 gap-1.5 mb-2.5">
              {VIDEO_SCENES.map((s, idx) => {
                const fill = idx < sceneIdx ? 100 : idx === sceneIdx ? progress : 0;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={s.title[lang]}
                    onClick={() => goScene(idx)}
                    className="h-1 rounded-full bg-white/25 overflow-hidden cursor-pointer"
                  >
                    <div
                      className="h-full bg-[#C9A24B] transition-[width] duration-75"
                      style={{ width: `${fill}%` }}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[#FAF7F0]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (ended) {
                      handleRestart();
                    } else {
                      setPlaying((p) => !p);
                      showOverlay();
                    }
                  }}
                  aria-label={playing ? 'Pause' : 'Play'}
                  className="w-8 h-8 rounded-full bg-[#C9A24B] text-[#073528] flex items-center justify-center hover:bg-[#D8B45E] transition-colors cursor-pointer"
                >
                  {ended ? (
                    <RotateCcw className="w-4 h-4" />
                  ) : playing ? (
                    <Pause className="w-4 h-4 fill-[#073528]" />
                  ) : (
                    <Play className="w-4 h-4 fill-[#073528] ml-0.5" />
                  )}
                </button>
                {!playing && (
                  <>
                    <button
                      type="button"
                      onClick={() => goScene(sceneIdx - 1)}
                      aria-label="Previous scene"
                      className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goScene(sceneIdx + 1)}
                      aria-label="Next scene"
                      className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
              <span className="text-xs text-[#E8D29B] tabular-nums font-medium">
                {sceneIdx + 1} / {VIDEO_SCENES.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
