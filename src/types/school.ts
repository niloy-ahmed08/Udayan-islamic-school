export type Lang = 'bn' | 'en';

export interface BilingualText {
  bn: string;
  en: string;
}

export interface ClassItem {
  id: string;
  slug: string;
  name: BilingualText;
  ageRange: BilingualText;
  time: BilingualText;
  image: string;
  arabicLabel?: string;
  shortDesc: BilingualText;
  fullDesc: BilingualText;
  subjects: BilingualText[];
  textbooks: BilingualText;
  highlights: BilingualText[];
  syllabus: {
    term: BilingualText;
    topics: BilingualText[];
  }[];
  assessmentNote: BilingualText;
  seatInfo: BilingualText;
}

export interface SpecialProgram {
  id: string;
  icon: string;
  arabic: string;
  image: string;
  title: BilingualText;
  subtitle: BilingualText;
  category: 'quran' | 'modern';
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface NoticeItem {
  id: string;
  date: BilingualText;
  title: BilingualText;
  summary: BilingualText;
}

export interface CalendarEvent {
  id: string;
  date: BilingualText;
  title: BilingualText;
  detail: BilingualText;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: BilingualText;
  category: 'campus' | 'quran' | 'activities';
  aspect: 'landscape' | 'portrait' | 'square';
}
