import { useEffect, useState } from 'react';
import { BookOpenCheck, MessageSquareText, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { SITE_INFO } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';
import { useAutoHideControls } from '../../hooks/useAutoHideControls';

type HeroVideoKey = 'tilawat' | 'english';

interface HeroVideoTab {
  id: HeroVideoKey;
  youtubeId: string;
  poster: string;
  label: { bn: string; en: string };
  title: { bn: string; en: string };
}

const HERO_VIDEOS: HeroVideoTab[] = [
  {
    id: 'tilawat',
    youtubeId: SITE_INFO.heroVideos.tilawat.youtubeId,
    poster: SITE_INFO.heroVideos.tilawat.poster,
    label: { bn: 'কুরআন তেলাওয়াত', en: 'Quran Tilawat' },
    title: {
      bn: 'ছাত্রের কুরআন তেলাওয়াত (সূরা আল-ফাতিহা)',
      en: 'Young boy reciting Surah Al-Fatiha',
    },
  },
  {
    id: 'english',
    youtubeId: SITE_INFO.heroVideos.english.youtubeId,
    poster: SITE_INFO.heroVideos.english.poster,
    label: { bn: 'Spoken English', en: 'Spoken English' },
    title: {
      bn: 'ইসলামিক স্কুল ছাত্রের ইংরেজি বক্তব্য',
      en: 'Islamic school student English speech',
    },
  },
];

interface HeroInlineVideoProps {
  externalScene?: HeroVideoKey | null;
  playSignal?: number;
}

/** Inline real YouTube video player inside the Hero with 2s auto-hide and tap-to-toggle icons. */
export function HeroInlineVideo({ externalScene, playSignal }: HeroInlineVideoProps) {
  const { lang } = useLanguage();
  const [activeId, setActiveId] = useState<HeroVideoKey>('tilawat');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [frameKey, setFrameKey] = useState(0);
  const {
    visible: controlsVisible,
    show: showControls,
    toggle: toggleControls,
  } = useAutoHideControls({
    active: isPlaying,
    delayMs: 2000,
    resetDeps: [activeId, frameKey],
  });

  // Triggered when the user clicks "Watch Video" in the Hero
  useEffect(() => {
    if (playSignal && playSignal > 0) {
      if (externalScene) {
        setActiveId(externalScene);
      }
      setIsMuted(false);
      setIsPlaying(true);
      showControls();
      setFrameKey((k) => k + 1);
    }
  }, [externalScene, playSignal, showControls]);

  const active = HERO_VIDEOS.find((v) => v.id === activeId) ?? HERO_VIDEOS[0];

  const handleSelectVideo = (id: HeroVideoKey) => {
    setActiveId(id);
    setIsPlaying(true);
    setIsMuted(false);
    showControls();
    setFrameKey((k) => k + 1);
  };

  const handleToggleControls = () => {
    if (!isPlaying) return;
    toggleControls();
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted((m) => !m);
    setIsPlaying(true);
    showControls();
    setFrameKey((k) => k + 1);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying((p) => !p);
    showControls();
    setFrameKey((k) => k + 1);
  };

  const embedSrc = `https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&mute=${
    isMuted ? 1 : 0
  }&loop=1&playlist=${active.youtubeId}&playsinline=1&rel=0&modestbranding=1&controls=0&iv_load_policy=3`;

  return (
    <div id="hero-live-video" className="w-full max-w-xl mx-auto lg:max-w-none">
      {/* Main 16:9 real video frame */}
      <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border-2 border-[#C9A24B]/70 shadow-2xl bg-[#05241B] select-none">
        {isPlaying ? (
          <>
            <iframe
              key={`${active.id}-${frameKey}-${isMuted ? 'm' : 'u'}`}
              src={embedSrc}
              title={active.title[lang]}
              className="w-full h-full border-0 pointer-events-none"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            {/* Transparent touch/click surface: tap to show icons, tap again to hide */}
            <button
              type="button"
              onClick={handleToggleControls}
              aria-label={controlsVisible ? (lang === 'bn' ? 'আইকন লুকান' : 'Hide controls') : (lang === 'bn' ? 'আইকন দেখান' : 'Show controls')}
              className="absolute inset-0 z-[5] w-full h-full cursor-pointer bg-transparent focus-visible:outline-none"
            />
          </>
        ) : (
          <div className="relative w-full h-full">
            <img
              src={active.poster}
              alt={active.title[lang]}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-[#05241B]/45 flex items-center justify-center">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={lang === 'bn' ? 'ভিডিও চালু করুন' : 'Play video'}
                className="w-12 h-12 rounded-full bg-[#C9A24B] text-[#073528] flex items-center justify-center shadow-xl hover:bg-[#D8B45E] transition-transform hover:scale-105 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-[#073528] ml-0.5" />
              </button>
            </div>
          </div>
        )}

        {/* Small top-left controls: auto-hide after 2s, toggle on tap (clear of floating Headset button) */}
        <div
          className={`absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5 transition-opacity duration-300 ${
            !isPlaying || controlsVisible
              ? 'opacity-100 pointer-events-auto'
              : 'opacity-0 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? (lang === 'bn' ? 'শব্দ চালু করুন' : 'Unmute video') : (lang === 'bn' ? 'শব্দ বন্ধ করুন' : 'Mute video')}
            title={isMuted ? (lang === 'bn' ? 'শব্দ চালু করুন' : 'Unmute') : (lang === 'bn' ? 'শব্দ বন্ধ করুন' : 'Mute')}
            className="w-7 h-7 rounded-full bg-[#05241B]/75 backdrop-blur-sm border border-[#E8D29B]/45 text-[#E8D29B] hover:bg-[#C9A24B] hover:text-[#073528] flex items-center justify-center transition-colors cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? (lang === 'bn' ? 'বিরতি দিন' : 'Pause video') : (lang === 'bn' ? 'চালু করুন' : 'Play video')}
            title={isPlaying ? (lang === 'bn' ? 'বিরতি' : 'Pause') : (lang === 'bn' ? 'চালু' : 'Play')}
            className="w-7 h-7 rounded-full bg-[#05241B]/75 backdrop-blur-sm border border-[#E8D29B]/45 text-[#E8D29B] hover:bg-[#C9A24B] hover:text-[#073528] flex items-center justify-center transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-3 h-3 fill-current" />
            ) : (
              <Play className="w-3 h-3 fill-current ml-0.5" />
            )}
          </button>
        </div>
      </div>

      {/* Compact video selector tabs underneath */}
      <div className="grid grid-cols-2 gap-2.5 mt-3">
        {HERO_VIDEOS.map((video) => {
          const isCurrent = video.id === activeId;
          return (
            <button
              key={video.id}
              type="button"
              onClick={() => handleSelectVideo(video.id)}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                isCurrent
                  ? 'bg-[#C9A24B] text-[#073528] border-[#E8D29B] shadow-md'
                  : 'bg-[#06291F]/65 text-[#FAF7F0] border-[#C9A24B]/35 hover:bg-[#06291F]/90'
              }`}
            >
              {video.id === 'tilawat' ? (
                <BookOpenCheck className="w-4 h-4 shrink-0" />
              ) : (
                <MessageSquareText className="w-4 h-4 shrink-0" />
              )}
              <span className="truncate">{video.label[lang]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
