/**
 * Single editable content source for Udayan Islamic School.
 * Replace placeholders ([ADDRESS], [PHONE], [EMAIL], [PRINCIPAL NAME], etc.)
 * with your school's actual information.
 */

import type {
  BilingualText,
  CalendarEvent,
  ClassItem,
  FaqItem,
  GalleryItem,
  Lang,
  NoticeItem,
  SpecialProgram,
} from '../types/school';

export type {
  BilingualText,
  CalendarEvent,
  ClassItem,
  FaqItem,
  GalleryItem,
  Lang,
  NoticeItem,
  SpecialProgram,
};

export const SITE_INFO = {
  name: {
    bn: 'উদয়ন ইসলামিক স্কুল',
    en: 'Udayan Islamic School',
  },
  shortName: {
    bn: 'উদয়ন',
    en: 'Udayan',
  },
  tagline: {
    bn: 'ইসলামী মূল্যবোধ ও আধুনিক শিক্ষার সমন্বয়',
    en: 'Modern Education With Islamic Values',
  },
  admissionBadge: {
    bn: 'ভর্তি চলছে – শিক্ষাবর্ষ ২০২৭ (প্লে – পঞ্চম শ্রেণি)',
    en: 'Admission Open – Session 2027 (Play – Class 5)',
  },
  logo: '/logo.png',
  address: 'মনিপুর স্কুলের মূল বালক শাখার গলি, মিরপুর-২, ঢাকা',
  addressEn: 'Monipur School Main Boys Branch Lane, Mirpur-2, Dhaka',
  phone: '01626-298149 | 01924-713619',
  primaryPhoneTel: '+8801626298149',
  secondaryPhoneTel: '+8801924713619',
  whatsappDisplay: '01626-298149',
  whatsappNumber: '8801626298149',
  email: '[EMAIL]',
  facebookUrl: 'https://facebook.com/',
  messengerUrl: 'https://m.me/',
  // Replace with your real YouTube embed URL (e.g. https://www.youtube.com/embed/VIDEO_ID)
  videoEmbedUrl: '',
  videoPoster: '/images/video-poster.svg',
  // Verified live YouTube videos for the Hero inline player (replace with school recordings anytime)
  heroVideos: {
    tilawat: {
      youtubeId: '8isdKJyBgrM',
      poster: '/src/assets/images/hero_boy_tilawat_1797700293600.jpg',
    },
    english: {
      youtubeId: '8I-mewbpX58',
      poster: '/src/assets/images/hero_boy_english_1797700294206.jpg',
    },
  },
  mapEmbedUrl:
    'https://www.google.com/maps?q=Monipur+High+School+Mirpur+2+Dhaka&output=embed',
  classHours: {
    bn: 'রবিবার – বৃহস্পতিবার | সকাল ৮:০০ – দুপুর ১:০০ (মক্তব: বিকাল ৩:৩০ – ৫:১৫)',
    en: 'Sun – Thu | 8:00 AM – 1:00 PM (Maktab: 3:30 PM – 5:15 PM)',
  },
  principal: {
    name: '[PRINCIPAL NAME]',
    designation: {
      bn: 'অধ্যক্ষ, উদয়ন ইসলামিক স্কুল',
      en: 'Principal, Udayan Islamic School',
    },
    photo: '/images/principal-placeholder.svg',
    sampleNote: {
      bn: 'নমুনা লেখা: প্রকৃত বাণী ও ছবি পরবর্তীতে যুক্ত করা হবে।',
      en: 'Sample text: real message and photo will be added later.',
    },
    messageShort: {
      bn: 'বিসমিল্লাহির রাহমানির রাহীম। উদয়ন ইসলামিক স্কুলে আমরা এমন একটি আনন্দময় ও নিরাপদ পরিবেশ গড়ে তুলতে প্রতিশ্রুতিবদ্ধ যেখানে প্রতিটি শিশু ছোটবেলা থেকেই সহীহ কুরআন শিক্ষা, সুন্দর চরিত্র ও আধুনিক জ্ঞানের আলোয় আলোকিত হয়ে বেড়ে উঠবে।',
      en: 'Bismillahir Rahmanir Rahim. At Udayan Islamic School, we are committed to nurturing a joyful and safe environment where every child grows with authentic Quranic learning, noble character, and strong modern academics.',
    },
    messageFull: [
      {
        bn: 'আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহু। সম্মানিত অভিভাবকবৃন্দ, একটি শিশুর শৈশবকালই তার ভবিষ্যৎ জীবন, চরিত্র ও চিন্তাধারা গঠনের সবচেয়ে গুরুত্বপূর্ণ সময়। উদয়ন ইসলামিক স্কুলের মূল লক্ষ্য হলো শিশুর মনে আল্লাহর ভালোবাসা, রাসূল (সা.)-এর সুন্নাহর অনুসরণ এবং আধুনিক শিক্ষার প্রতি আগ্রহ একসাথে জাগিয়ে তোলা।',
        en: 'Assalamu Alaikum wa Rahmatullahi wa Barakatuh. Respected parents, childhood is the most formative stage of a person’s faith, character, and intellect. Our core goal at Udayan Islamic School is to cultivate love for Allah, respect for the Sunnah, and curiosity for modern knowledge side by side.',
      },
      {
        bn: 'আমাদের অভিজ্ঞ ও স্নেহশীল শিক্ষকবৃন্দ প্রতিটি শিক্ষার্থীর প্রতি ব্যক্তিগত যত্ন নেন। ধাপে ধাপে কায়দা ও কুরআন শিক্ষা, স্পোকেন ইংলিশ ও আরবি, সালাতের অনুশীলন এবং সেমিস্টারভিত্তিক মূল্যায়নের মাধ্যমে আমরা শিক্ষার্থীদের আত্মবিশ্বাসী ও দায়িত্বশীল মানুষ হিসেবে গড়ে তুলি।',
        en: 'Our caring and experienced teachers give individual attention to every learner. Through step-by-step Qaida and Quran lessons, Spoken English and Arabic, Salah practice, and semester-based assessments, we help students become confident and responsible citizens.',
      },
      {
        bn: 'আপনাদের দোয়া, পরামর্শ ও সহযোগিতা আমাদের পথচলার সবচেয়ে বড় শক্তি। আল্লাহ তাআলা আমাদের সন্তানদের দ্বীন ও দুনিয়ার কল্যাণে কবুল করুন। আমিন।',
        en: 'Your prayers, feedback, and partnership are our greatest strength. May Allah bless our children with goodness in both this life and the Hereafter. Ameen.',
      },
    ],
  },
};

export const HERO_CONTENT = {
  arabicVerse: 'وَمَن يُؤْتَ ٱلْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا',
  verseTranslation: {
    bn: '“আর যাকে প্রজ্ঞা দান করা হয়েছে, তাকে অবশ্যই প্রভূত কল্যাণ দান করা হয়েছে।” — সূরা আল-বাকারা: ২৬৯',
    en: '“And whoever is given wisdom has certainly been given much good.” — Surah Al-Baqarah: 269',
  },
  image: '/images/hero-classroom.svg',
  primaryCta: {
    bn: 'অনলাইনে আবেদন করুন',
    en: 'Apply Online',
  },
  secondaryCta: {
    bn: 'ভিডিও দেখুন',
    en: 'Watch Video',
  },
};

export const NOTICE_TICKER_ITEMS: BilingualText[] = [
  {
    bn: 'ভর্তি চলছে – শিক্ষাবর্ষ ২০২৭ (প্লে – পঞ্চম শ্রেণি ও নূরানী মক্তব/হিফজ)',
    en: 'Admission Open – Academic Session 2027 (Play – Class 5 & Noorani Maktab/Hifz)',
  },
  {
    bn: 'বিশেষ কার্যক্রম: নূরানী মক্তব · কায়দা আমপারা · হিফজ · Spoken English · Free Handwriting',
    en: 'Special Programs: Noorani Maktab · Qaida Ampara · Hifz · Spoken English · Free Handwriting',
  },
  {
    bn: 'ঠিকানা: মনিপুর স্কুলের মূল বালক শাখার গলি, মিরপুর-২, ঢাকা',
    en: 'Address: Monipur School Main Boys Branch Lane, Mirpur-2, Dhaka',
  },
  {
    bn: 'যোগাযোগ ও হোয়াটসঅ্যাপ: 01626-298149 | 01924-713619',
    en: 'Call / WhatsApp: 01626-298149 | 01924-713619',
  },
];

export const PHOTO_STRIP_ITEMS = [
  {
    src: '/images/strip-classroom.svg',
    caption: {
      bn: 'রঙিন ও শিশুবান্ধব শ্রেণিকক্ষ',
      en: 'Colorful Child-Friendly Classroom',
    },
  },
  {
    src: '/images/strip-kaaba.svg',
    caption: {
      bn: 'কাবা শরীফ মুরাল ও ইসলামী পরিবেশ',
      en: 'Kaaba Mural & Islamic Ambiance',
    },
  },
  {
    src: '/images/strip-calligraphy.svg',
    caption: {
      bn: 'কুরআনিক ক্যালিগ্রাফি কর্নার',
      en: 'Quran Calligraphy Wall',
    },
  },
];

export const ABOUT_SECTION = {
  verseArabic: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
  verseTranslation: {
    bn: '“এবং বলুন, হে আমার রব! আমার জ্ঞান বৃদ্ধি করে দিন।” (সূরা ত্বাহা: ১১৪)',
    en: '“And say: My Lord, increase me in knowledge.” (Surah Taha: 114)',
  },
  intro: {
    bn: 'উদয়ন ইসলামিক স্কুল একটি আধুনিক ও ইসলামী মূল্যবোধভিত্তিক শিক্ষা প্রতিষ্ঠান। শিশুদের আনন্দময় শৈশব অক্ষুণ্ণ রেখেই আমরা সহীহ কুরআন তেলাওয়াত, নৈতিক চরিত্র গঠন এবং বাংলা, ইংরেজি, গণিত ও বিজ্ঞানের মজবুত ভিত্তি গড়ে তুলি।',
    en: 'Udayan Islamic School blends foundational modern education with authentic Islamic upbringing. Keeping childhood joyful and nurturing, we build strong roots in Quranic recitation, moral character, Bengali, English, Mathematics, and Science.',
  },
  stats: [
    {
      value: { bn: 'প্লে–৫ম', en: 'Play–5' },
      label: { bn: 'শ্রেণি ও মক্তব/হিফজ বিভাগ', en: 'Classes & Maktab/Hifz' },
    },
    {
      value: { bn: '৮টি', en: '8' },
      label: { bn: 'বিশেষ শিক্ষা কার্যক্রম', en: 'Special Programs' },
    },
    {
      value: { bn: '৮:০০–১:০০', en: '8:00–1:00' },
      label: { bn: 'প্রাত্যহিক ক্লাস সময়', en: 'Daily Class Hours' },
    },
    {
      value: { bn: '২টি', en: '2' },
      label: { bn: 'বার্ষিক সেমিস্টার', en: 'Semesters Per Year' },
    },
  ],
};

export const VIDEO_SECTION = {
  title: {
    bn: 'এক নজরে উদয়ন ইসলামিক স্কুল',
    en: 'Inside Udayan Islamic School',
  },
  subtitle: {
    bn: 'আমাদের শ্রেণিকক্ষ, শিক্ষকদের পাঠদান পদ্ধতি এবং শিশুদের দৈনন্দিন ইসলামী চর্চা সম্পর্কে জানুন।',
    en: 'Explore our classrooms, teaching methodology, and daily IslamicTarbiyah activities.',
  },
  highlights: [
    {
      bn: 'স্নেহশীল ও প্রশিক্ষিত শিক্ষক-শিক্ষিকামণ্ডলী দ্বারা পাঠদান',
      en: 'Guided by caring and trained educators',
    },
    {
      bn: 'ছোটদের জন্য বিশেষ নূরানী কায়দা ও ধাপে ধাপে তাজবীদ শিক্ষা',
      en: 'Structured Noorani Qaida & step-by-step Tajweed learning',
    },
    {
      bn: 'প্রতিদিনের ক্লাসে স্পোকেন ইংলিশ ও সহজ আরবি কথোপকথন',
      en: 'Daily Spoken English & foundational Arabic conversation',
    },
    {
      bn: 'নিরাপদ, পরিচ্ছন্ন ও রঙিন শিশুবান্ধব ক্যাম্পাস পরিবেশ',
      en: 'Safe, clean, and welcoming child-friendly environment',
    },
    {
      bn: 'অভিভাবকদের সাথে নিয়মিত মতবিনিময় ও অগ্রগতি প্রতিবেদন',
      en: 'Regular parent-teacher meetings and progress updates',
    },
  ],
};

export const CLASSES: ClassItem[] = [
  {
    id: 'play',
    slug: 'play',
    name: { bn: 'প্লে গ্রুপ', en: 'Play Group' },
    ageRange: { bn: 'বয়স: ৩.৫ – ৪.৫ বছর', en: 'Age: 3.5 – 4.5 yrs' },
    time: { bn: 'সকাল ৮:৩০ – ১১:০০', en: '8:30 AM – 11:00 AM' },
    image: '/src/assets/images/card_bright_campus_1797700294294.jpg',
    arabicLabel: 'أ · ب',
    shortDesc: {
      bn: 'খেলার ছলে বর্ণমালা, সংখ্যা, দোয়া ও সুন্দর আদব-কায়দা শেখার আনন্দময় সূচনা।',
      en: 'A joyful start to alphabets, numbers, daily duas, and polite manners through play.',
    },
    fullDesc: {
      bn: 'প্লে গ্রুপে শিশুদের কোনো বাড়তি চাপ ছাড়াই গল্প, ছড়া, রঙ ও খেলাধুলার মাধ্যমে স্কুলের প্রতি ভালোবাসা তৈরি করা হয়। সাথে ছোট সূরা ও দৈনন্দিন মাসনুন দোয়া মৌখিকভাবে শেখানো হয়।',
      en: 'In Play Group, young learners build a love for school through stories, rhymes, colors, and hands-on play without academic pressure, alongside oral short surahs and daily duas.',
    },
    subjects: [
      { bn: 'বাংলা বর্ণমালা (মৌখিক ও লেখা প্রস্তুতি)', en: 'Bangla Alphabet (Oral & Pre-writing)' },
      { bn: 'ইংরেজি অ্যালফাবেট ও সহজ শব্দ', en: 'English Alphabet & Simple Words' },
      { bn: 'সংখ্যা পরিচিতি ও গণনা', en: 'Numbers & Basic Counting' },
      { bn: 'নূরানী হরফ ও দৈনন্দিন দোয়া', en: 'Arabic Letters & Daily Duas' },
      { bn: 'আর্ট, ক্রাফট ও আদব-আখলাক', en: 'Art, Craft & Islamic Manners' },
    ],
    textbooks: {
      bn: 'উদয়ন নির্ধারিত সহজ ও রঙিন পিকচার বুক ও ওয়ার্কশিট',
      en: 'Udayan curated colorful picture books & activity worksheets',
    },
    highlights: [
      { bn: 'আনন্দময় ও চাপমুক্ত পাঠদান', en: 'Stress-free, joyful learning' },
      { bn: 'সালাম ও ছোট দোয়া চর্চা', en: 'Daily Salam & short duas' },
      { bn: 'মোটর স্কিল ও হাতের লেখার প্রস্তুতি', en: 'Fine motor & pre-writing skills' },
    ],
    syllabus: [
      {
        term: { bn: '১ম সেমিস্টার', en: 'Semester 1' },
        topics: [
          { bn: 'স্বরবর্ণ পরিচিতি (অ–ঔ) ও ছড়া', en: 'Bangla vowels & rhymes' },
          { bn: 'Capital Letters A–M ও ছবি দেখে শব্দ বলা', en: 'Capital letters A–M & phonics' },
          { bn: '১–১০ পর্যন্ত গণনা ও রঙ চেনা', en: 'Counting 1–10 & primary colors' },
          { bn: 'আরবি হরফ (আলিফ–যাল), বিসমিল্লাহ ও সালাম', en: 'Arabic letters (Alif–Thal), Bismillah & Salam' },
        ],
      },
      {
        term: { bn: '২য় সেমিস্টার', en: 'Semester 2' },
        topics: [
          { bn: 'ব্যঞ্জনবর্ণ প্রাথমিক ধারণা (ক–ঞ)', en: 'Intro to Bangla consonants' },
          { bn: 'Capital Letters N–Z ও সহজ মৌখিক বাক্য', en: 'Letters N–Z & simple greetings' },
          { bn: '১১–২০ গণনা ও আকার-আকৃতি চেনা', en: 'Counting 11–20 & basic shapes' },
          { bn: 'সূরা ফাতিহা, খাওয়ার দোয়া ও ঘুমানোর দোয়া', en: 'Surah Fatiha, meal & sleep duas' },
        ],
      },
    ],
    assessmentNote: {
      bn: 'লিখিত পরীক্ষার বদলে পর্যবেক্ষণ ও মৌখিক মূল্যায়ন',
      en: 'Gentle observation and oral evaluation instead of written exams',
    },
    seatInfo: { bn: 'সীমিত আসন (সর্বোচ্চ ২০ জন)', en: 'Limited seats (max 20 students)' },
  },
  {
    id: 'nursery',
    slug: 'nursery',
    name: { bn: 'নার্সারি', en: 'Nursery' },
    ageRange: { bn: 'বয়স: ৪.৫ – ৫.৫ বছর', en: 'Age: 4.5 – 5.5 yrs' },
    time: { bn: 'সকাল ৮:১৫ – ১১:৩০', en: '8:15 AM – 11:30 AM' },
    image: '/src/assets/images/gallery_girls_reading_1797699798098.jpg',
    arabicLabel: 'اقرأ',
    shortDesc: {
      bn: 'বর্ণমালা লেখা, প্রাথমিক গণিত, কায়দা পাঠ এবং সহজ ইংরেজি ও আরবি কথোপকথন।',
      en: 'Foundational writing, early math, Qaida reading, and simple English & Arabic phrases.',
    },
    fullDesc: {
      bn: 'নার্সারি শ্রেণিতে শিশুরা সুন্দর হাতের লেখা, বাংলা ও ইংরেজি শব্দ গঠন, নূরানী কায়দায় যুক্তাক্ষর চেনা এবং ছোটদের আদব-আখলাক অনুশীলন করে।',
      en: 'Nursery students develop neat handwriting, Bangla & English word building, connected Arabic letters through Qaida, and everyday Islamic etiquette.',
    },
    subjects: [
      { bn: 'বাংলা (বর্ণমালা ও শব্দ গঠন)', en: 'Bangla (Alphabets & Word Building)' },
      { bn: 'ইংরেজি ও স্পোকেন প্র্যাকটিস', en: 'English & Spoken Practice' },
      { bn: 'প্রাথমিক গণিত', en: 'Early Mathematics' },
      { bn: 'নূরানী কায়দা, সূরা ও দোয়া', en: 'Noorani Qaida, Surahs & Duas' },
      { bn: 'সাধারণ জ্ঞান ও ছবি আঁকা', en: 'General Knowledge & Drawing' },
    ],
    textbooks: {
      bn: 'বোর্ড-সামঞ্জস্যপূর্ণ প্রাথমিক বই ও নূরানী কায়দা',
      en: 'Curriculum-aligned primer books & Noorani Qaida',
    },
    highlights: [
      { bn: 'সঠিক উচ্চারণে হরফ শিক্ষা', en: 'Accurate Arabic letter pronunciation' },
      { bn: 'ছবি ও গল্পের মাধ্যমে স্পোকেন ইংলিশ', en: 'Visual & story-based Spoken English' },
      { bn: 'নিয়মিত ওযু ও পরিচ্ছন্নতার অভ্যাস', en: 'Cleanliness & early Wudu habits' },
    ],
    syllabus: [
      {
        term: { bn: '১ম সেমিস্টার', en: 'Semester 1' },
        topics: [
          { bn: 'স্বরবর্ণ লেখা ও সহজ দুই বর্ণের শব্দ', en: 'Bangla vowels & 2-letter words' },
          { bn: 'Small letters a–z ও ধ্বনিগত উচ্চারণ', en: 'Lowercase letters & phonics' },
          { bn: '১–৫০ গণনা, লেখা ও ছোট-বড় ধারণা', en: 'Numbers 1–50 & comparison' },
          { bn: 'সম্পূর্ণ আরবি হরফ, হরকত পরিচিতি ও ৩টি ছোট সূরা', en: 'Full Arabic alphabet, Harakat & 3 short surahs' },
        ],
      },
      {
        term: { bn: '২য় সেমিস্টার', en: 'Semester 2' },
        topics: [
          { bn: 'ব্যঞ্জনবর্ণ ও কার-চিহ্নের প্রাথমিক ধারণা', en: 'Consonants & basic vowel marks' },
          { bn: '৩ অক্ষরের সহজ শব্দ ও প্রতিদিনের অভিবাদন', en: '3-letter CVC words & daily phrases' },
          { bn: 'সহজ যোগ-বিয়োগ ও বানান (১–২০)', en: 'Basic addition/subtraction & number names' },
          { bn: 'যুক্ত হরফ, কালিমাহ তাইয়্যিবাহ ও ৫টি মাসনুন দোয়া', en: 'Joining letters, Kalimah & 5 daily duas' },
        ],
      },
    ],
    assessmentNote: {
      bn: 'প্রতি সেমিস্টারে মৌখিক ও সহজ ওয়ার্কশিট ভিত্তিক মূল্যায়ন',
      en: 'Semester-wise oral & friendly worksheet evaluations',
    },
    seatInfo: { bn: 'সীমিত আসন (সর্বোচ্চ ২২ জন)', en: 'Limited seats (max 22 students)' },
  },
  {
    id: 'class-1',
    slug: 'class-1',
    name: { bn: 'শ্রেণি ১', en: 'Class 1' },
    ageRange: { bn: 'বয়স: ৫.৫ – ৬.৫ বছর', en: 'Age: 5.5 – 6.5 yrs' },
    time: { bn: 'সকাল ৮:০০ – ১২:৩০', en: '8:00 AM – 12:30 PM' },
    image: '/src/assets/images/card_calligraphy_writing_1797700293538.jpg',
    arabicLabel: 'علم',
    shortDesc: {
      bn: 'এনসিটিবি পাঠ্যক্রম, আমপারা ও তাজবীদ এবং স্পোকেন ইংলিশ ও আরবির মজবুত ভিত্তি।',
      en: 'NCTB core subjects paired with Ampara, Tajweed, Spoken English, and Arabic.',
    },
    fullDesc: {
      bn: 'শ্রেণি ১-এ শিক্ষার্থীরা আনুষ্ঠানিক প্রাথমিক শিক্ষার সাথে পরিচিত হয়। জাতীয় শিক্ষাক্রমের পাশাপাশি সহীহ কুরআন শিক্ষা ও দৈনন্দিন সালাতের প্রশিক্ষণ চলে।',
      en: 'Class 1 transitions learners into structured primary schooling combining national curriculum subjects with authentic Quran reading and Salah training.',
    },
    subjects: [
      { bn: 'আমার বাংলা বই ও ব্যাকরণ', en: 'Bangla & Basic Grammar' },
      { bn: 'English For Today ও Spoken English', en: 'English For Today & Spoken English' },
      { bn: 'প্রাথমিক গণিত', en: 'Elementary Mathematics' },
      { bn: 'কুরআন (কায়দা/আমপারা) ও তাজবীদ', en: 'Quran (Qaida/Ampara) & Tajweed' },
      { bn: 'ইসলাম শিক্ষা, আদব ও আরবি কথোপকথন', en: 'Islamic Studies, Adab & Spoken Arabic' },
    ],
    textbooks: {
      bn: 'এনসিটিবি পাঠ্যবই, কুরআন/আমপারা ও নির্বাচিত সহায়ক বই',
      en: 'NCTB textbooks, Quran/Ampara & selected supplementary books',
    },
    highlights: [
      { bn: 'দৈনিক রিডিং ও হাতের লেখার অনুশীলন', en: 'Daily reading & handwriting practice' },
      { bn: 'নামাযের সূরা ও তাসবীহ শিক্ষা', en: 'Prayer surahs & tasbih learning' },
      { bn: 'সহজ আরবি ও ইংরেজি বাক্যচর্চা', en: 'Everyday Arabic & English speaking' },
    ],
    syllabus: [
      {
        term: { bn: '১ম সেমিস্টার', en: 'Semester 1' },
        topics: [
          { bn: 'বাংলা পাঠ্যবই (১ম অর্ধেক), বাক্য গঠন ও ছড়া', en: 'Bangla textbook part 1 & sentence making' },
          { bn: 'English reading, vocabulary & self-introduction', en: 'English reading, vocab & self-introduction' },
          { bn: 'সংখ্যা ১–১০০, যোগ ও স্থানীয় মান', en: 'Numbers 1–100, addition & place value' },
          { bn: 'তাজবীদের মৌলিক নিয়ম ও আমপারার প্রথম ১০টি সূরা', en: 'Basic Tajweed rules & first 10 surahs' },
        ],
      },
      {
        term: { bn: '২য় সেমিস্টার', en: 'Semester 2' },
        topics: [
          { bn: 'বাংলা পাঠ্যবই (২য় অর্ধেক), বোধগম্যতা ও লেখা', en: 'Bangla textbook part 2 & comprehension' },
          { bn: 'Grammar basics, short paragraphs & dialogue', en: 'Grammar basics, paragraphs & dialogue' },
          { bn: 'বিয়োগ, সময় দেখা ও বাংলাদেশী মুদ্রা', en: 'Subtraction, telling time & currency' },
          { bn: 'ওযুর নিয়ম, নামাযের দোয়া ও নবীদের ছোট গল্প', en: 'Wudu steps, Salah duas & stories of Prophets' },
        ],
      },
    ],
    assessmentNote: {
      bn: 'ক্লাস টেস্ট, মৌখিক মূল্যায়ন ও ২টি সেমিস্টার পরীক্ষা',
      en: 'Class assessments, oral check-ins & 2 semester exams',
    },
    seatInfo: { bn: 'সীমিত আসন (সর্বোচ্চ ২৫ জন)', en: 'Limited seats (max 25 students)' },
  },
  {
    id: 'class-2',
    slug: 'class-2',
    name: { bn: 'শ্রেণি ২', en: 'Class 2' },
    ageRange: { bn: 'বয়স: ৬.৫ – ৭.৫ বছর', en: 'Age: 6.5 – 7.5 yrs' },
    time: { bn: 'সকাল ৮:০০ – ১২:৪৫', en: '8:00 AM – 12:45 PM' },
    image: '/src/assets/images/gallery_spoken_english_1797699799601.jpg',
    arabicLabel: 'قرآن',
    shortDesc: {
      bn: 'বাংলা ও ইংরেজিতে সাবলীলতা, গুণ-ভাগের ধারণা এবং নাযেরা কুরআন তেলাওয়াতের শুরু।',
      en: 'Fluency in Bangla & English, multiplication/division basics, and Nazera Quran.',
    },
    fullDesc: {
      bn: 'শ্রেণি ২-এ শিক্ষার্থীরা স্বাধীনভাবে পড়া ও লেখা শিখে, পাশাপাশি তাজবীদসহ কুরআন তেলাওয়াত ও দৈনন্দিন সালাতের অভ্যাসে আরও দক্ষ হয়ে ওঠে।',
      en: 'Class 2 strengthens independent reading and writing while building confident Tajweed recitation and regular Salah habits.',
    },
    subjects: [
      { bn: 'বাংলা ও রচনা/ব্যাকরণ', en: 'Bangla & Grammar' },
      { bn: 'ইংরেজি, গ্রামার ও স্পোকেন', en: 'English, Grammar & Spoken' },
      { bn: 'প্রাথমিক গণিত ও মানসাংক', en: 'Mathematics & Mental Math' },
      { bn: 'নাযেরা কুরআন, তাজবীদ ও হিফজ (ছোট সূরা)', en: 'Nazera Quran, Tajweed & Short Hifz' },
      { bn: 'ইসলামিক স্টাডিজ, সীরাত ও আরবি', en: 'Islamic Studies, Seerah & Arabic' },
    ],
    textbooks: {
      bn: 'এনসিটিবি পাঠ্যবই, কুরআন শরীফ ও সীরাত/আদব সহায়ক বই',
      en: 'NCTB textbooks, Quran & Seerah/Adab workbooks',
    },
    highlights: [
      { bn: 'তাজবীদসহ নাযেরা তেলাওয়াত শুরু', en: 'Guided Nazera Quran with Tajweed' },
      { bn: 'আত্মবিশ্বাসের সাথে ইংরেজিতে কথা বলা', en: 'Confident spoken English drills' },
      { bn: 'নবী (সা.)-এর জীবনী থেকে নৈতিক শিক্ষা', en: 'Moral lessons from the Seerah' },
    ],
    syllabus: [
      {
        term: { bn: '১ম সেমিস্টার', en: 'Semester 1' },
        topics: [
          { bn: 'গল্প-কবিতা পাঠ, প্রশ্নোত্তর ও বিরাম চিহ্ন', en: 'Stories, poems & punctuation' },
          { bn: 'Nouns, verbs, simple present & spoken drills', en: 'Nouns, verbs & spoken drills' },
          { bn: 'নামতা (১–১০), গুণ ও তিন অঙ্কের যোগ-বিয়োগ', en: 'Times tables (1–10), 3-digit ops' },
          { bn: 'মাখরাজ, মাদ্দ পরিচিতি ও সূরা আল-মুলক (অংশ)/ছোট সূরা', en: 'Makharij, Madd rules & selected surahs' },
        ],
      },
      {
        term: { bn: '২য় সেমিস্টার', en: 'Semester 2' },
        topics: [
          { bn: 'অনুচ্ছেদ লিখন ও যুক্তবর্ণ ব্যবহার', en: 'Paragraph writing & conjunct letters' },
          { bn: 'Guided writing, comprehension & Arabic vocab', en: 'Guided writing & Arabic vocabulary' },
          { bn: 'প্রাথমিক ভাগ, জ্যামিতিক আকার ও পরিমাপ', en: 'Intro to division, shapes & measurement' },
          { bn: 'পূর্ণাঙ্গ নামাযের পদ্ধতি ও সীরাতের গুরুত্বপূর্ণ ঘটনা', en: 'Complete Salah steps & key Seerah stories' },
        ],
      },
    ],
    assessmentNote: {
      bn: 'ধারাবাহিক মূল্যায়ন ও ২টি বার্ষিক সেমিস্টার',
      en: 'Continuous classwork review & 2 annual semesters',
    },
    seatInfo: { bn: 'সীমিত আসন (সর্বোচ্চ ২৫ জন)', en: 'Limited seats (max 25 students)' },
  },
  {
    id: 'class-3',
    slug: 'class-3',
    name: { bn: 'শ্রেণি ৩', en: 'Class 3' },
    ageRange: { bn: 'বয়স: ৭.৫ – ৮.৫ বছর', en: 'Age: 7.5 – 8.5 yrs' },
    time: { bn: 'সকাল ৮:০০ – দুপুর ১:০০', en: '8:00 AM – 1:00 PM' },
    image: '/src/assets/images/gallery_art_calligraphy_1797699799264.jpg',
    arabicLabel: 'حكمة',
    shortDesc: {
      bn: 'বিজ্ঞান ও সমাজ পরিচিতি, উন্নত গণিত, শুদ্ধ কুরআন পাঠ এবং দ্বিভাষিক দক্ষতা।',
      en: 'Science & social studies, stronger math, fluent Quran reading, and bilingual skills.',
    },
    fullDesc: {
      bn: 'শ্রেণি ৩ শিক্ষার্থীদের উচ্চতর প্রাথমিক স্তরের জন্য প্রস্তুত করে। কুরআন তেলাওয়াতের পাশাপাশি বিজ্ঞানমনস্ক চিন্তা ও নেতৃত্বগুণ বিকাশে বিশেষ গুরুত্ব দেওয়া হয়।',
      en: 'Class 3 prepares learners for upper primary excellence, balancing fluent Quran recitation with scientific curiosity and young leadership habits.',
    },
    subjects: [
      { bn: 'বাংলা ও ব্যাকরণ', en: 'Bangla & Grammar' },
      { bn: 'ইংরেজি, গ্রামার ও স্পোকেন', en: 'English, Grammar & Spoken' },
      { bn: 'প্রাথমিক গণিত ও প্রাথমিক বিজ্ঞান', en: 'Mathematics & Elementary Science' },
      { bn: 'বাংলাদেশ ও বিশ্বপরিচয়', en: 'Bangladesh & Global Studies' },
      { bn: 'কুরআন, তাজবীদ, ইসলাম ও আরবি ভাষা', en: 'Quran, Tajweed, Islam & Arabic' },
    ],
    textbooks: {
      bn: 'এনসিটিবি পাঠ্যবই, কুরআন শরীফ ও ভাষা অনুশীলনী বই',
      en: 'NCTB textbooks, Quran & language practice books',
    },
    highlights: [
      { bn: 'বিজ্ঞান ও পরিবেশ পর্যবেক্ষণ প্রকল্প', en: 'Hands-on science & nature projects' },
      { bn: 'দৈনন্দিন মাসনুন দোয়া ও সূরা মুখস্থকরণ', en: 'Memorizing daily duas & surahs' },
      { bn: 'উপস্থাপনা ও দলগত কাজ', en: 'Presentations & teamwork skills' },
    ],
    syllabus: [
      {
        term: { bn: '১ম সেমিস্টার', en: 'Semester 1' },
        topics: [
          { bn: 'বাংলা বোধগম্যতা, চিঠি ও অনুচ্ছেদ লেখা', en: 'Comprehension, letters & paragraphs' },
          { bn: 'Tenses basics, reading fluency & dialogue', en: 'Basic tenses, fluency & dialogue' },
          { bn: 'ভগ্নাংশের প্রাথমিক ধারণা, গুণ-ভাগ ও বিজ্ঞান অধ্যায় ১–৫', en: 'Intro fractions, science chapters 1–5' },
          { bn: 'তাজবীদ প্রয়োগসহ নাযেরা ও সীরাতুন্নবী (সা.)', en: 'Applied Tajweed Nazera & Seerah' },
        ],
      },
      {
        term: { bn: '২য় সেমিস্টার', en: 'Semester 2' },
        topics: [
          { bn: 'রচনা লিখন ও ব্যাকরণের মূল নিয়ম', en: 'Essay writing & core grammar' },
          { bn: 'Story retelling, spoken presentation & Arabic sentences', en: 'Story retelling & Arabic sentences' },
          { bn: 'পরিমাপ, সময়, অর্থ ও পরিবেশ বিজ্ঞান প্রকল্প', en: 'Measurement, money & science project' },
          { bn: 'আকাইদ, ইবাদত, আখলাক ও নির্বাচিত হাদীস', en: 'Aqeedah, Ibadah, Akhlaq & selected Hadith' },
        ],
      },
    ],
    assessmentNote: {
      bn: 'লিখিত, মৌখিক ও প্রকল্পভিত্তিক সেমিস্টার মূল্যায়ন',
      en: 'Written, oral & project-based semester evaluations',
    },
    seatInfo: { bn: 'সীমিত আসন (সর্বোচ্চ ২৫ জন)', en: 'Limited seats (max 25 students)' },
  },
  {
    id: 'class-4',
    slug: 'class-4',
    name: { bn: 'শ্রেণি ৪', en: 'Class 4' },
    ageRange: { bn: 'বয়স: ৮.৫ – ৯.৫ বছর', en: 'Age: 8.5 – 9.5 yrs' },
    time: { bn: 'সকাল ৮:০০ – দুপুর ১:১৫', en: '8:00 AM – 1:15 PM' },
    image: '/src/assets/images/hero_boy_english_1797700294206.jpg',
    arabicLabel: 'بيان',
    shortDesc: {
      bn: 'উচ্চতর প্রাথমিক পাঠ্যক্রম, তাজবীদসহ নাযেরা/হিফজ এবং সাবলীল ইংরেজি ও হাতের লেখা।',
      en: 'Upper primary academics paired with Tajweed/Hifz, Spoken English, and neat writing.',
    },
    fullDesc: {
      bn: 'শ্রেণি ৪-এ শিক্ষার্থীরা বিজ্ঞান, গণিত ও ভাষা দক্ষতায় গভীরতা অর্জনের পাশাপাশি শুদ্ধ কুরআন তেলাওয়াত, হিফজ ও দৈনন্দিন আদব-আখলাক অনুশীলন করে।',
      en: 'Class 4 deepens skills in Mathematics, Science, and languages alongside fluent Tajweed recitation, optional Hifz tracks, and strong Islamic character.',
    },
    subjects: [
      { bn: 'বাংলা ও ব্যাকরণ', en: 'Bangla & Grammar' },
      { bn: 'ইংরেজি, গ্রামার ও Spoken English', en: 'English, Grammar & Spoken' },
      { bn: 'গণিত, বিজ্ঞান ও বিশ্বপরিচয়', en: 'Math, Science & Global Studies' },
      { bn: 'নাযেরা কুরআন, তাজবীদ ও হিফজ', en: 'Nazera Quran, Tajweed & Hifz' },
      { bn: 'ইসলামিক স্টাডিজ, আরবি ও Counseling', en: 'Islamic Studies, Arabic & Counseling' },
    ],
    textbooks: {
      bn: 'এনসিটিবি পাঠ্যবই, কুরআন শরীফ ও ভাষা অনুশীলনী সহায়ক বই',
      en: 'NCTB textbooks, Quran & language practice workbooks',
    },
    highlights: [
      { bn: 'সৃজনশীল লেখা ও উপস্থাপনা দক্ষতা', en: 'Creative writing & presentation skills' },
      { bn: 'তাজবীদসহ নিয়মিত তেলাওয়াত পর্যালোচনা', en: 'Guided Tajweed recitation review' },
      { bn: 'নিয়মিত Special Knowledge ও কাউন্সেলিং', en: 'Special Knowledge & student counseling' },
    ],
    syllabus: [
      {
        term: { bn: '১ম সেমিস্টার', en: 'Semester 1' },
        topics: [
          { bn: 'বাংলা রচনা, ব্যাকরণ ও বোধগম্যতা', en: 'Bangla essay, grammar & reading' },
          { bn: 'Parts of speech, tenses & spoken dialogues', en: 'Grammar, tenses & spoken dialogues' },
          { bn: 'গুণ, ভাগ, গুণিতক ও বিজ্ঞান অধ্যায় ১–৬', en: 'Factors, division & science ch 1–6' },
          { bn: 'নাযেরা ও নির্বাচিত সূরা হিফজ', en: 'Nazera & selected surah memorization' },
        ],
      },
      {
        term: { bn: '২য় সেমিস্টার', en: 'Semester 2' },
        topics: [
          { bn: 'পত্র লিখন, ব্যাকরণ ও আবৃত্তি অনুশীলন', en: 'Letters, grammar & recitation' },
          { bn: 'Comprehension, story writing & Arabic phrases', en: 'Comprehension & Arabic phrases' },
          { bn: 'ভগ্নাংশ, দশমিক, জ্যামিতি ও প্রকল্প কাজ', en: 'Fractions, decimals & geometry' },
          { bn: 'ইবাদত, সীরাত, আখলাক ও দৈনন্দিন দোয়া', en: 'Ibadah, Seerah, Akhlaq & duas' },
        ],
      },
    ],
    assessmentNote: {
      bn: 'লিখিত, মৌখিক ও সৃজনশীল সেমিস্টার মূল্যায়ন',
      en: 'Written, oral & creative semester assessments',
    },
    seatInfo: { bn: 'সীমিত আসন (সর্বোচ্চ ২৫ জন)', en: 'Limited seats (max 25 students)' },
  },
  {
    id: 'class-5',
    slug: 'class-5',
    name: { bn: 'শ্রেণি ৫', en: 'Class 5' },
    ageRange: { bn: 'বয়স: ৯.৫ – ১০.৫ বছর', en: 'Age: 9.5 – 10.5 yrs' },
    time: { bn: 'সকাল ৮:০০ – দুপুর ১:৩০', en: '8:00 AM – 1:30 PM' },
    image: '/src/assets/images/hero_boy_tilawat_1797700293600.jpg',
    arabicLabel: 'نور',
    shortDesc: {
      bn: 'প্রাথমিক সমাপনী প্রস্তুতি, মজবুত ইংরেজি-গণিত, কুরআন হিফজ/নাযেরা ও নেতৃত্বগুণ বিকাশ।',
      en: 'Complete primary readiness with strong academics, Quran/Hifz, and leadership skills.',
    },
    fullDesc: {
      bn: 'শ্রেণি ৫-এ শিক্ষার্থীরা মাধ্যমিক স্তরের জন্য পূর্ণাঙ্গ প্রস্তুতি নেয়। আধুনিক বিষয়ে দক্ষতা, সুন্দর হাতের লেখা, স্পোকেন ইংলিশ ও দ্বীনি চরিত্র গঠনে বিশেষ যত্ন নেওয়া হয়।',
      en: 'Class 5 prepares graduates for secondary schooling with academic mastery, fluent communication, polished handwriting, and grounded Islamic values.',
    },
    subjects: [
      { bn: 'বাংলা ও রচনা/ব্যাকরণ', en: 'Bangla & Grammar' },
      { bn: 'ইংরেজি, গ্রামার ও Spoken English', en: 'English, Grammar & Spoken' },
      { bn: 'গণিত, প্রাথমিক বিজ্ঞান ও বিশ্বপরিচয়', en: 'Math, Science & Global Studies' },
      { bn: 'কুরআন (নাযেরা/হিফজ) ও তাজবীদ', en: 'Quran (Nazera/Hifz) & Tajweed' },
      { bn: 'ইসলাম শিক্ষা, আরবি ও নৈতিক গাইডেন্স', en: 'Islamic Studies, Arabic & Guidance' },
    ],
    textbooks: {
      bn: 'এনসিটিবি পাঠ্যবই, কুরআন শরীফ ও সমাপনী সহায়ক অনুশীলনী',
      en: 'NCTB textbooks, Quran & primary mastery workbooks',
    },
    highlights: [
      { bn: 'মাধ্যমিক ভর্তির উপযোগী প্রস্তুতি', en: 'Strong readiness for secondary school' },
      { bn: 'Free Handwriting ও Art & Recitation চর্চা', en: 'Handwriting, art & recitation mastery' },
      { bn: 'ব্যক্তিগত কাউন্সেলিং ও মেন্টরশিপ', en: 'Dedicated student counseling & mentorship' },
    ],
    syllabus: [
      {
        term: { bn: '১ম সেমিস্টার', en: 'Semester 1' },
        topics: [
          { bn: 'বোধগম্যতা, ব্যাকরণ ও প্রবন্ধ লেখা', en: 'Reading, grammar & essay writing' },
          { bn: 'Grammar fluency, formal letters & presentation', en: 'Grammar, letters & presentations' },
          { bn: 'ঐকিক নিয়ম, শতকরা প্রাথমিক ধারণা ও বিজ্ঞান', en: 'Unitary method, percentages & science' },
          { bn: 'তাজবীদ প্রয়োগ ও গুরুত্বপূর্ণ সূরা/দোয়া হিফজ', en: 'Applied Tajweed & surah memorization' },
        ],
      },
      {
        term: { bn: '২য় সেমিস্টার', en: 'Semester 2' },
        topics: [
          { bn: 'পূর্ণাঙ্গ পুনর্পাঠ, মডেল টেস্ট ও আবৃত্তি', en: 'Comprehensive review & mock tests' },
          { bn: 'Creative writing, debate & spoken English', en: 'Creative writing, debate & speaking' },
          { bn: 'জ্যামিতি, পরিসংখ্যান ও পরিবেশ প্রকল্প', en: 'Geometry, charts & science projects' },
          { bn: 'আকাইদ, ফিকহুল ইবাদাত ও সীরাত অনুশীলন', en: 'Aqeedah, Fiqh basics & Seerah' },
        ],
      },
    ],
    assessmentNote: {
      bn: 'ধারাবাহিক মূল্যায়ন, মডেল টেস্ট ও ২টি সেমিস্টার পরীক্ষা',
      en: 'Continuous review, mock assessments & 2 semester exams',
    },
    seatInfo: { bn: 'সীমিত আসন (সর্বোচ্চ ২৫ জন)', en: 'Limited seats (max 25 students)' },
  },
  {
    id: 'after-school-maktab',
    slug: 'after-school-maktab',
    name: { bn: 'আফটার-স্কুল মক্তব', en: 'After-School Maktab' },
    ageRange: { bn: 'বয়স: ৫ – ১২ বছর (সকল স্কুলের শিক্ষার্থী)', en: 'Age: 5 – 12 yrs (All schools welcome)' },
    time: { bn: 'বিকাল ৩:৩০ – বিকাল ৫:১৫', en: '3:30 PM – 5:15 PM' },
    image: '/src/assets/images/card_calligraphy_quran_1797700294432.jpg',
    arabicLabel: 'تلاوة',
    shortDesc: {
      bn: 'সাধারণ স্কুলের শিক্ষার্থীদের জন্য বিকালের বিশেষ সহীহ কুরআন, তাজবীদ ও দ্বীনি শিক্ষা।',
      en: 'Afternoon Quran, Tajweed, and essential Islamic learning for students of any school.',
    },
    fullDesc: {
      bn: 'যে সকল শিক্ষার্থী অন্য স্কুলে পড়ে কিন্তু একটি সুন্দর ও সুশৃঙ্খল পরিবেশে সহীহ কুরআন, নামায, দোয়া এবং ইসলামের মৌলিক জ্ঞান অর্জন করতে চায়, তাদের জন্যই আমাদের আফটার-স্কুল মক্তব।',
      en: 'Designed for students attending regular schools elsewhere who wish to learn accurate Quran recitation, Salah, duas, and Islamic manners in a structured afternoon program.',
    },
    subjects: [
      { bn: 'নূরানী কায়দা ও মাখরাজ', en: 'Noorani Qaida & Makharij' },
      { bn: 'আমপারা ও নাযেরা কুরআন (তাজবীদসহ)', en: 'Ampara & Nazera Quran with Tajweed' },
      { bn: 'মাসনুন দোয়া, কালিমাহ ও ছোট সূরা হিফজ', en: 'Daily Duas, Kalimah & Short Hifz' },
      { bn: 'প্রাকটিক্যাল ওযু ও সালাত প্রশিক্ষণ', en: 'Practical Wudu & Salah Training' },
      { bn: 'ইসলামের বুনিয়াদি শিক্ষা ও আদব-আখলাক', en: 'Core Islamic Knowledge & Adab' },
    ],
    textbooks: {
      bn: 'নূরানী কায়দা, আমপারা/কুরআন শরীফ ও মক্তব দোয়া বই',
      en: 'Noorani Qaida, Ampara/Quran & Maktab dua handbook',
    },
    highlights: [
      { bn: 'বয়স ও স্তর অনুযায়ী পৃথক ব্যাচ', en: 'Level-based groups by age & ability' },
      { bn: 'আসর নামায জামাতে আদায়ের অভ্যাস', en: 'Guided congregational Asr prayer' },
      { bn: 'সাপ্তাহিক অগ্রগতি ডায়েরি ও অভিভাবক আপডেট', en: 'Weekly diary & parent progress notes' },
    ],
    syllabus: [
      {
        term: { bn: 'স্তর ১: কায়দা ও ভিত্তি', en: 'Level 1: Qaida & Foundations' },
        topics: [
          { bn: 'সঠিক মাখরাজসহ আরবি হরফ ও যুক্তাক্ষর', en: 'Arabic letters & joining with Makharij' },
          { bn: 'কালিমাহ সমূহ, সালাম ও দৈনন্দিন ১০টি দোয়া', en: 'Kalimahs, Salam & 10 daily duas' },
          { bn: 'সূরা ফাতিহা থেকে সূরা ফিল পর্যন্ত মুখস্থ', en: 'Memorize Surah Fatiha to Surah Fil' },
        ],
      },
      {
        term: { bn: 'স্তর ২: নাযেরা ও তাজবীদ', en: 'Level 2: Nazera & Tajweed' },
        topics: [
          { bn: 'তাজবীদসহ আমপারা ও পূর্ণ কুরআন নাযেরা', en: 'Ampara & full Quran Nazera with Tajweed' },
          { bn: 'ওযু, আযান, ইকামত ও পূর্ণাঙ্গ নামায অনুশীলন', en: 'Wudu, Adhan & practical Salah' },
          { bn: 'সীরাত, সাহাবীদের গল্প ও আখলাক শিক্ষা', en: 'Seerah, stories of Sahabah & character' },
        ],
      },
    ],
    assessmentNote: {
      bn: 'মাসিক কুরআন তেলাওয়াত যাচাই ও সেমিস্টার ভিত্তিক মূল্যায়ন',
      en: 'Monthly recitation check-in & semester review',
    },
    seatInfo: { bn: 'নতুন ব্যাচে ভর্তি চলছে', en: 'Open for new afternoon batch' },
  },
];

export const VISION_MISSION_CARDS = [
  {
    id: 'vision',
    title: { bn: 'আমাদের ভিশন (লক্ষ্য)', en: 'Our Vision' },
    arabic: 'رُؤْيَتُنَا',
    desc: {
      bn: 'এমন একটি আদর্শ প্রজন্ম গড়ে তোলা যারা ঈমান ও নৈতিকতায় দৃঢ়, কুরআনের আলোয় আলোকিত এবং আধুনিক জ্ঞান-বিজ্ঞানে দক্ষ হয়ে পরিবার ও সমাজের কল্যাণে নেতৃত্ব দেবে।',
      en: 'To raise a generation grounded in faith and noble character, illuminated by the Quran, and equipped with modern knowledge to serve their families and society.',
    },
  },
  {
    id: 'mission',
    title: { bn: 'আমাদের মিশন (উদ্দেশ্য)', en: 'Our Mission' },
    arabic: 'رِسَالَتُنَا',
    desc: {
      bn: 'আনন্দময় ও শিশুবান্ধব পরিবেশে ধাপে ধাপে কুরআন শিক্ষা, স্পোকেন ইংলিশ ও আরবি, সালাতের বাস্তব অনুশীলন এবং জাতীয় পাঠ্যক্রমের সমন্বিত মানসম্মত শিক্ষা নিশ্চিত করা।',
      en: 'To deliver integrated, high-quality education combining step-by-step Quran learning, Spoken English & Arabic, practical Salah, and modern curriculum in a joyful setting.',
    },
  },
  {
    id: 'policies',
    title: { bn: 'আমাদের নীতিমালা', en: 'Our Policies' },
    arabic: 'مَبَادِئُنَا',
    desc: {
      bn: 'শিশুর প্রতি স্নেহ ও সম্মান প্রদর্শন, শারীরিক শাস্তিমুক্ত পরিবেশ, নিয়মিত অভিভাবক সমন্বয়, স্বচ্ছ মূল্যায়ন এবং প্রতিটি শিক্ষার্থীর নিরাপত্তা ও গোপনীয়তা রক্ষা।',
      en: 'Compassionate child-centered care, strictly corporal-punishment-free classrooms, transparent parent partnership, fair assessment, and unwavering student safety.',
    },
  },
];

export const SPECIAL_PROGRAMS: SpecialProgram[] = [
  {
    id: 'noorani-maktab',
    icon: 'book-open-check',
    arabic: 'نُورَانِي',
    image: '/src/assets/images/gallery_boys_quran_1797699798221.jpg',
    title: { bn: 'নূরানী মক্তব', en: 'Noorani Maktab' },
    subtitle: {
      bn: 'সহজ ও বিজ্ঞানসম্মত নূরানী পদ্ধতিতে হরফ, দোয়া ও ইসলামের মৌলিক শিক্ষা।',
      en: 'Structured Noorani method covering Arabic letters, daily duas, and Islamic basics.',
    },
    category: 'quran',
  },
  {
    id: 'qaida-ampara',
    icon: 'landmark',
    arabic: 'قَاعِدَة',
    image: '/src/assets/images/card_calligraphy_quran_1797700294432.jpg',
    title: { bn: 'কায়দা আমপারা', en: 'Qaida & Ampara' },
    subtitle: {
      bn: 'সঠিক মাখরাজ ও তাজবীদের মাধ্যমে ধাপে ধাপে কায়দা ও আমপারা সমাপ্তি।',
      en: 'Step-by-step Qaida and Ampara mastery with authentic Makharij and Tajweed.',
    },
    category: 'quran',
  },
  {
    id: 'hifz',
    icon: 'book-marked',
    arabic: 'حِفْظ',
    image: '/src/assets/images/hero_boy_tilawat_1797700293600.jpg',
    title: { bn: 'হিফজ', en: 'Hifz' },
    subtitle: {
      bn: 'আগ্রহী শিক্ষার্থীদের জন্য যত্নসহকারে ছোট সূরা থেকে শুরু করে পূর্ণাঙ্গ হিফজের সুযোগ।',
      en: 'Dedicated memorization track progressing from short surahs to full Hifz.',
    },
    category: 'quran',
  },
  {
    id: 'spoken-english',
    icon: 'message-square-text',
    arabic: 'لُغَة',
    image: '/src/assets/images/hero_boy_english_1797700294206.jpg',
    title: { bn: 'Spoken English', en: 'Spoken English' },
    subtitle: {
      bn: 'দৈনন্দিন কথোপকথন ও প্রেজেন্টেশনের মাধ্যমে ইংরেজিতে সাবলীলতা ও আত্মবিশ্বাস।',
      en: 'Daily speaking practice, role-play, and presentations for fluent English.',
    },
    category: 'modern',
  },
  {
    id: 'free-handwriting',
    icon: 'pen-tool',
    arabic: 'خَطّ',
    image: '/src/assets/images/card_calligraphy_writing_1797700293538.jpg',
    title: { bn: 'Free Handwriting', en: 'Free Handwriting' },
    subtitle: {
      bn: 'বাংলা, ইংরেজি ও আরবি—তিন ভাষাতেই সুন্দর ও পরিচ্ছন্ন হাতের লেখার বিশেষ অনুশীলন।',
      en: 'Guided practice for neat, legible handwriting in Bangla, English, and Arabic.',
    },
    category: 'modern',
  },
  {
    id: 'art-recitation',
    icon: 'palette',
    arabic: 'فَنّ',
    image: '/src/assets/images/gallery_art_calligraphy_1797699799264.jpg',
    title: { bn: 'Art & Recitation', en: 'Art & Recitation' },
    subtitle: {
      bn: 'সৃজনশীল চিত্রাঙ্কন, ইসলামী ক্যালিগ্রাফি, কবিতা ও কুরআন আবৃত্তি চর্চা।',
      en: 'Creative drawing, calligraphy, poetry, and expressive recitation sessions.',
    },
    category: 'modern',
  },
  {
    id: 'special-knowledge',
    icon: 'lightbulb',
    arabic: 'عِلْم',
    image: '/src/assets/images/gallery_girls_reading_1797699798098.jpg',
    title: { bn: 'Special Knowledge', en: 'Special Knowledge' },
    subtitle: {
      bn: 'বাস্তবমুখী সাধারণ জ্ঞান, বিজ্ঞানমনস্কতা ও বুদ্ধিবৃত্তিক দক্ষতা বিকাশে বিশেষ সেশন।',
      en: 'General knowledge, curiosity-driven learning, and practical life awareness.',
    },
    category: 'modern',
  },
  {
    id: 'counseling',
    icon: 'users-round',
    arabic: 'رِعَايَة',
    image: '/src/assets/images/card_parent_admission_1797700296030.jpg',
    title: { bn: 'Counseling', en: 'Counseling' },
    subtitle: {
      bn: 'শিক্ষার্থীর মানসিক বিকাশ, আচরণগত উন্নতি ও অভিভাবকদের সাথে নিয়মিত কাউন্সেলিং।',
      en: 'Personal student mentoring, emotional care, and supportive parent counseling.',
    },
    category: 'modern',
  },
];

export const FACILITIES = [
  {
    id: 'classroom',
    icon: 'school',
    image: '/src/assets/images/card_bright_campus_1797700294294.jpg',
    title: { bn: 'রঙিন শিশুবান্ধব শ্রেণিকক্ষ', en: 'Colorful Child-Friendly Classrooms' },
    desc: {
      bn: 'আলো-বাতাসযুক্ত, পরিচ্ছন্ন এবং শিশুদের উপযোগী শিক্ষণ উপকরণে সাজানো নিরাপদ শ্রেণিকক্ষ।',
      en: 'Bright, airy, clean classrooms thoughtfully equipped with age-appropriate visual aids.',
    },
  },
  {
    id: 'quran',
    icon: 'book-open-check',
    image: '/src/assets/images/gallery_boys_quran_1797699798221.jpg',
    title: { bn: 'ধাপে ধাপে কুরআন শিক্ষা', en: 'Step-by-Step Quran Learning' },
    desc: {
      bn: 'সহজ নূরানী পদ্ধতি, সঠিক মাখরাজ ও তাজবীদের মাধ্যমে ভালোবাসার সাথে কুরআন শেখানো।',
      en: 'Structured Noorani methodology nurturing accurate Makharij, Tajweed, and love for the Quran.',
    },
  },
  {
    id: 'english',
    icon: 'mic',
    image: '/src/assets/images/gallery_spoken_english_1797699799601.jpg',
    title: { bn: 'স্পোকেন ইংলিশ', en: 'Spoken English' },
    desc: {
      bn: 'দৈনন্দিন কথোপকথন, গল্প বলা ও প্রেজেন্টেশনের মাধ্যমে ছোটবেলা থেকেই ইংরেজিতে আত্মবিশ্বাস তৈরি।',
      en: 'Building natural fluency and confidence through daily dialogues, storytelling, and activities.',
    },
  },
  {
    id: 'arabic',
    icon: 'languages',
    image: '/src/assets/images/card_calligraphy_quran_1797700294432.jpg',
    title: { bn: 'স্পোকেন আরবি', en: 'Spoken Arabic' },
    desc: {
      bn: 'কুরআনের ভাষা বোঝার সূচনা হিসেবে সহজ আরবি শব্দভান্ডার ও প্রাত্যহিক বাক্য অনুশীলন।',
      en: 'Everyday Arabic vocabulary and simple conversational phrases opening doors to understanding the Quran.',
    },
  },
  {
    id: 'salah',
    icon: 'heart-handshake',
    image: '/src/assets/images/gallery_salah_practice_1797699797938.jpg',
    title: { bn: 'সালাত ও তারবিয়াহ', en: 'Salah & Tarbiyah' },
    desc: {
      bn: 'ওযু, নামায, সালাম, পিতা-মাতার সম্মান ও সুন্দর চরিত্র গঠনে বাস্তবমুখী দৈনন্দিন অনুশীলন।',
      en: 'Daily practice of Wudu, Salah, respect for elders, honesty, and Prophetic manners.',
    },
  },
  {
    id: 'assessment',
    icon: 'award',
    image: '/src/assets/images/card_calligraphy_writing_1797700293538.jpg',
    title: { bn: 'সেমিস্টারভিত্তিক মূল্যায়ন', en: 'Semester-Based Assessment' },
    desc: {
      bn: 'চাপমুক্ত ও স্বচ্ছ ধারাবাহিক মূল্যায়ন এবং বছরে ২টি সেমিস্টারের মাধ্যমে অগ্রগতি পর্যবেক্ষণ।',
      en: 'Balanced, stress-free continuous evaluation with two transparent semester reports per year.',
    },
  },
];

export const ADMISSION_FLYERS = [
  {
    id: 'flyer-1',
    src: '/images/admission-flyer-official.png',
    isPhotoPoster: false,
    title: {
      bn: 'অফিসিয়াল ভর্তি বিজ্ঞপ্তি ২০২৭ (প্লে – পঞ্চম শ্রেণি)',
      en: 'Official Admission Flyer 2027 (Play – Class 5)',
    },
    caption: {
      bn: 'নূরানী মক্তব, কায়দা আমপারা, হিফজ ও বিশেষ শিক্ষা কার্যক্রম — মিরপুর-২, ঢাকা',
      en: 'Noorani Maktab, Qaida Ampara, Hifz & Special Programs — Mirpur-2, Dhaka',
    },
  },
  {
    id: 'flyer-2',
    src: '/src/assets/images/flyer_maktab_poster_1797699799799.jpg',
    isPhotoPoster: true,
    title: {
      bn: 'আফটার-স্কুল মক্তব ও হিফজ বিভাগ ২০২৭',
      en: 'After-School Maktab & Hifz 2027',
    },
    caption: {
      bn: 'বিকাল ৩:৩০ – ৫:১৫ · যোগাযোগ: 01626-298149 | 01924-713619',
      en: '3:30 PM – 5:15 PM · Contact: 01626-298149 | 01924-713619',
    },
  },
];

export const ADMISSION_STEPS = [
  {
    step: 1,
    image: '/src/assets/images/card_parent_admission_1797700296030.jpg',
    title: { bn: 'যোগাযোগ করুন', en: 'Contact Us' },
    desc: {
      bn: 'ফোন, হোয়াটসঅ্যাপ বা সরাসরি ক্যাম্পাসে এসে আসন সংখ্যা ও শ্রেণি সম্পর্কে জানুন।',
      en: 'Call, message on WhatsApp, or visit the campus to check seat availability and curriculum.',
    },
  },
  {
    step: 2,
    image: '/src/assets/images/card_calligraphy_writing_1797700293538.jpg',
    title: { bn: 'আবেদন ফরম পূরণ', en: 'Fill the Form' },
    desc: {
      bn: 'ওয়েবসাইটের অনলাইন ফরম অথবা স্কুল অফিস থেকে প্রাপ্ত ভর্তি ফরমটি সঠিকভাবে পূরণ করুন।',
      en: 'Complete our online application form or collect and fill out the printed form from the office.',
    },
  },
  {
    step: 3,
    image: '/src/assets/images/card_bright_campus_1797700294294.jpg',
    title: { bn: 'প্রয়োজনীয় কাগজপত্র জমা', en: 'Submit Documents' },
    desc: {
      bn: 'শিক্ষার্থীর ছবি, জন্মনিবন্ধন ও অভিভাবকের জাতীয় পরিচয়পত্রের কপি জমা দিন।',
      en: 'Submit the student’s passport photo, birth certificate, and parent NID copy.',
    },
  },
  {
    step: 4,
    image: '/src/assets/images/gallery_boys_quran_1797699798221.jpg',
    title: { bn: 'ভর্তি নিশ্চিতকরণ', en: 'Confirm Admission' },
    desc: {
      bn: 'সংক্ষিপ্ত মতবিনিময় ও নির্ধারিত ফি পরিশোধের মাধ্যমে সন্তানের ভর্তি নিশ্চিত করুন।',
      en: 'Complete a brief parent-student meeting and fee settlement to confirm enrollment.',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    src: '/src/assets/images/gallery_boys_quran_1797699798221.jpg',
    title: { bn: 'কুরআন ও তাজবীদ পাঠদান (বালক বিভাগ)', en: 'Quran & Tajweed Session (Boys)' },
    category: 'quran',
    aspect: 'landscape',
  },
  {
    id: 'g2',
    src: '/src/assets/images/gallery_girls_reading_1797699798098.jpg',
    title: { bn: 'আনন্দময় বই পড়া ও গল্প বলা (বালিকা বিভাগ)', en: 'Joyful Reading Circle (Girls)' },
    category: 'activities',
    aspect: 'portrait',
  },
  {
    id: 'g3',
    src: '/src/assets/images/gallery_spoken_english_1797699799601.jpg',
    title: { bn: 'স্পোকেন ইংলিশ ইন্টারেক্টিভ ক্লাস', en: 'Spoken English Interactive Class' },
    category: 'campus',
    aspect: 'landscape',
  },
  {
    id: 'g4',
    src: '/src/assets/images/gallery_salah_practice_1797699797938.jpg',
    title: { bn: 'জামাতে সালাত অনুশীলন ও তারবিয়াহ', en: 'Congregational Salah & Tarbiyah' },
    category: 'quran',
    aspect: 'square',
  },
  {
    id: 'g5',
    src: '/src/assets/images/gallery_art_calligraphy_1797699799264.jpg',
    title: { bn: 'আর্ট, রঙ ও হাতের লেখা অনুশীলন', en: 'Art, Coloring & Handwriting' },
    category: 'activities',
    aspect: 'landscape',
  },
  {
    id: 'g6',
    src: '/src/assets/images/flyer_maktab_poster_1797699799799.jpg',
    title: { bn: 'মক্তব ও কুরআনিক পাঠশালা পরিবেশ', en: 'Peaceful Maktab Learning Space' },
    category: 'campus',
    aspect: 'portrait',
  },
];

export const LATEST_NOTICES: NoticeItem[] = [
  {
    id: 'n1',
    date: { bn: '১৫ অক্টোবর ২০২৬', en: '15 October 2026' },
    title: {
      bn: 'শিক্ষাবর্ষ ২০২৭-এর ভর্তি কার্যক্রম শুরু',
      en: 'Admission Open for Academic Session 2027',
    },
    summary: {
      bn: 'প্লে, নার্সারি, শ্রেণি ১, ২, ৩ এবং আফটার-স্কুল মক্তব বিভাগে সীমিত সংখ্যক আসনে নতুন শিক্ষার্থী ভর্তি নেওয়া হচ্ছে। আগ্রহী অভিভাবকগণ অনলাইনে আবেদন করতে পারবেন।',
      en: 'Applications are now open for Play, Nursery, Classes 1–3, and the After-School Maktab program. Parents can apply conveniently online.',
    },
  },
  {
    id: 'n2',
    date: { bn: '১০ নভেম্বর ২০২৬', en: '10 November 2026' },
    title: {
      bn: 'অভিভাবক পরিচিতি ও ক্যাম্পাস পরিদর্শন দিবস',
      en: 'Parent Orientation & Campus Visit Day',
    },
    summary: {
      bn: 'প্রতি শনিবার সকাল ১০টা থেকে দুপুর ১২টা পর্যন্ত আগ্রহী অভিভাবকবৃন্দ স্কুলের শ্রেণিকক্ষ ও পাঠদান পদ্ধতি ঘুরে দেখার সুযোগ পাবেন।',
      en: 'Every Saturday from 10:00 AM to 12:00 PM, prospective parents are welcome to tour our classrooms and meet our teachers.',
    },
  },
];

export const ACADEMIC_CALENDAR: CalendarEvent[] = [
  {
    id: 'c1',
    date: { bn: '১৫ অক্টোবর ২০২৬', en: '15 Oct 2026' },
    title: { bn: 'ভর্তি ফরম বিতরণ শুরু', en: 'Admission Forms Open' },
    detail: { bn: 'অনলাইন ও অফিস থেকে আবেদন গ্রহণ শুরু', en: 'Online & office applications open' },
  },
  {
    id: 'c2',
    date: { bn: '০৫ জানুয়ারি ২০২৭', en: '05 Jan 2027' },
    title: { bn: 'নতুন শিক্ষাবর্ষের ক্লাস শুরু', en: 'New Academic Year Begins' },
    detail: { bn: 'নবীনবরণ ও বই বিতরণ উৎসব', en: 'Welcome assembly & book distribution' },
  },
  {
    id: 'c3',
    date: { bn: '১৫ জুন ২০২৭', en: '15 Jun 2027' },
    title: { bn: '১ম সেমিস্টার মূল্যায়ন', en: 'Semester 1 Assessment' },
    detail: { bn: 'মধ্য-বার্ষিক ফলাফল ও অভিভাবক সভা', en: 'Mid-year report & parent conference' },
  },
  {
    id: 'c4',
    date: { bn: '২৫ নভেম্বর ২০২৭', en: '25 Nov 2027' },
    title: { bn: '২য় সেমিস্টার সমাপনী মূল্যায়ন', en: 'Semester 2 Final Assessment' },
    detail: { bn: 'বার্ষিক ফলাফল প্রকাশ ও পুরস্কার বিতরণী', en: 'Annual results & prize giving' },
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      bn: 'উদয়ন ইসলামিক স্কুলে বর্তমানে কোন কোন শ্রেণি চালু আছে?',
      en: 'Which classes are currently offered at Udayan Islamic School?',
    },
    answer: {
      bn: 'বর্তমানে প্লে গ্রুপ, নার্সারি, শ্রেণি ১ থেকে পঞ্চম শ্রেণি পর্যন্ত এবং সাধারণ স্কুলের শিক্ষার্থীদের জন্য নূরানী মক্তব, কায়দা-আমপারা ও হিফজ বিভাগ চালু রয়েছে।',
      en: 'We currently offer Play Group, Nursery, Classes 1 through 5, plus Noorani Maktab, Qaida-Ampara, and Hifz tracks.',
    },
  },
  {
    id: 'faq-2',
    question: {
      bn: 'ক্লাসের সময়সূচি কী?',
      en: 'What are the daily class timings?',
    },
    answer: {
      bn: 'রবিবার থেকে বৃহস্পতিবার সকাল ৮:০০টা থেকে শ্রেণিভেদে সকাল ১১:০০টা – দুপুর ১:০০টা পর্যন্ত নিয়মিত ক্লাস চলে। আফটার-স্কুল মক্তব চলে বিকাল ৩:৩০টা থেকে ৫:১৫টা পর্যন্ত।',
      en: 'Regular classes run Sunday to Thursday starting at 8:00 AM and ending between 11:00 AM and 1:00 PM depending on grade. After-School Maktab runs from 3:30 PM to 5:15 PM.',
    },
  },
  {
    id: 'faq-3',
    question: {
      bn: 'কোন পাঠ্যবই ও সিলেবাস অনুসরণ করা হয়?',
      en: 'What textbooks and curriculum do you follow?',
    },
    answer: {
      bn: 'সাধারণ শিক্ষার জন্য এনসিটিবি (জাতীয় শিক্ষাক্রম) অনুসরণ করা হয়। পাশাপাশি স্পোকেন ইংলিশ, সহজ আরবি, নূরানী কায়দা/কুরআন তাজবীদ এবং ইসলামী আদব-আখলাকের জন্য নির্বাচিত সহায়ক বই পড়ানো হয়।',
      en: 'We follow the NCTB national curriculum for core academics, enriched with curated books for Spoken English, foundational Arabic, Noorani Qaida/Quran Tajweed, and Islamic manners.',
    },
  },
  {
    id: 'faq-4',
    question: {
      bn: 'শিক্ষার্থীদের মূল্যায়ন কীভাবে করা হয়?',
      en: 'How are students assessed?',
    },
    answer: {
      bn: 'বছরে ২টি সেমিস্টারে চাপমুক্ত মূল্যায়ন নেওয়া হয়। প্লে ও নার্সারিতে মৌখিক ও পর্যবেক্ষণভিত্তিক মূল্যায়ন এবং শ্রেণি ১–৩-এ ধারাবাহিক শ্রেণিকাজ, মৌখিক ও লিখিত পরীক্ষার সমন্বয়ে অগ্রগতি যাচাই করা হয়।',
      en: 'Students are evaluated across 2 stress-free semesters per year—through observation and oral checks in Play/Nursery, and balanced continuous classwork, oral, and written reviews in Classes 1–3.',
    },
  },
  {
    id: 'faq-5',
    question: {
      bn: 'কারা এখানে ভর্তি হতে পারবে?',
      en: 'Who is eligible to enroll?',
    },
    answer: {
      bn: 'বয়স ৩.৫ থেকে ৮.৫ বছরের শিশু-কিশোররা প্লে থেকে ৩য় শ্রেণিতে এবং ৫ থেকে ১২ বছরের যেকোনো স্কুলের শিক্ষার্থীরা আফটার-স্কুল মক্তবে ভর্তি হতে পারবে।',
      en: 'Children aged 3.5 to 8.5 years can enroll in Play through Class 3, and students aged 5 to 12 years from any school may join the After-School Maktab.',
    },
  },
  {
    id: 'faq-6',
    question: {
      bn: 'স্কুলটি কি আবাসিক না অনাবাসিক?',
      en: 'Is the school residential or non-residential?',
    },
    answer: {
      bn: 'বর্তমানে উদয়ন ইসলামিক স্কুল একটি সম্পূর্ণ অনাবাসিক (ডে-স্কুল) শিক্ষা প্রতিষ্ঠান, যাতে শিশুরা পরিবারের স্নেহেই বেড়ে উঠে গুণগত শিক্ষা গ্রহণ করতে পারে।',
      en: 'Currently, Udayan Islamic School is a non-residential (day-school) institution so children can enjoy quality schooling while growing up close to their families.',
    },
  },
  {
    id: 'faq-7',
    question: {
      bn: 'ভর্তির জন্য কী কী কাগজপত্র প্রয়োজন?',
      en: 'What documents are required for admission?',
    },
    answer: {
      bn: 'শিক্ষার্থীর পাসপোর্ট সাইজের ২ কপি রঙিন ছবি, জন্মনিবন্ধন সনদের ফটোকপি এবং পিতা ও মাতার জাতীয় পরিচয়পত্রের (NID) ফটোকপি প্রয়োজন হবে। পূর্ববর্তী শ্রেণির প্রশংসাপত্র (প্রযোজ্য ক্ষেত্রে)।',
      en: 'You will need 2 passport-size color photos of the student, a copy of the birth certificate, and copies of parents’ National ID cards (plus previous report card if applicable).',
    },
  },
  {
    id: 'faq-8',
    question: {
      bn: 'ভর্তি বা যেকোনো তথ্যের জন্য কীভাবে যোগাযোগ করব?',
      en: 'How can we contact the school office?',
    },
    answer: {
      bn: 'আপনি আমাদের ফোন বা হোয়াটসঅ্যাপ নম্বর 01626-298149 অথবা 01924-713619-এ কল/মেসেজ করতে পারেন অথবা সরাসরি মনিপুর স্কুলের মূল বালক শাখার গলি, মিরপুর-২, ঢাকা ঠিকানায় আসতে পারেন।',
      en: 'Call or WhatsApp us at 01626-298149 or 01924-713619, or visit us at Monipur School Main Boys Branch Lane, Mirpur-2, Dhaka.',
    },
  },
];

export const UI_STRINGS = {
  nav: {
    home: { bn: 'হোম', en: 'Home' },
    about: { bn: 'আমাদের সম্পর্কে', en: 'About' },
    aboutIntro: { bn: 'পরিচিতি', en: 'Introduction' },
    principal: { bn: 'অধ্যক্ষের বাণী', en: "Principal's Message" },
    visionMission: { bn: 'ভিশন ও মিশন', en: 'Vision & Mission' },
    classes: { bn: 'শ্রেণিসমূহ', en: 'Classes' },
    admission: { bn: 'ভর্তি', en: 'Admission' },
    admissionProcess: { bn: 'ভর্তি প্রক্রিয়া', en: 'Admission Process' },
    admissionForm: { bn: 'অনলাইন আবেদন', en: 'Online Application' },
    faq: { bn: 'জিজ্ঞাসা (FAQ)', en: 'FAQ' },
    facilities: { bn: 'সুবিধাসমূহ', en: 'Facilities' },
    video: { bn: 'ভিডিও', en: 'Video' },
    gallery: { bn: 'গ্যালারি', en: 'Gallery' },
    notice: { bn: 'নোটিশ', en: 'Notice' },
    contact: { bn: 'যোগাযোগ', en: 'Contact' },
    applyBtn: { bn: 'ভর্তি আবেদন', en: 'Apply Now' },
  },
  common: {
    viewSyllabus: { bn: 'সিলেবাস দেখুন', en: 'View Syllabus' },
    applyOnline: { bn: 'অনলাইনে আবেদন করুন', en: 'Apply Online' },
    backToHome: { bn: 'হোমে ফিরে যান', en: 'Back to Home' },
    readMore: { bn: 'বিস্তারিত পড়ুন', en: 'Read More' },
    whatsapp: { bn: 'হোয়াটসঅ্যাপ', en: 'WhatsApp' },
    facebook: { bn: 'ফেসবুক পেজ', en: 'Facebook Page' },
    close: { bn: 'বন্ধ করুন', en: 'Close' },
    all: { bn: 'সবগুলো', en: 'All' },
    noticeShort: { bn: 'নোটিশ', en: 'Notice' },
    sendMessage: { bn: 'বার্তা পাঠান', en: 'Send Message' },
    subjects: { bn: 'বিষয়সমূহ', en: 'Subjects' },
    textbooks: { bn: 'পাঠ্যবই', en: 'Textbooks' },
    classTime: { bn: 'ক্লাসের সময়', en: 'Class Time' },
  },
};
