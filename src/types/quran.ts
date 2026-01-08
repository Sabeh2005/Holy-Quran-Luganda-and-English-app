export interface Verse {
  id: number;
  number: number;
  text: string;
}

export interface Surah {
  id: number;
  number: number;
  name: string;
  englishName?: string;
  englishTranslation: string;
  revelationType: string;
  totalVerses: number;
  verses: Verse[];
}

export interface QuranData {
  surahs: Surah[];
}

export interface CombinedVerse {
  verseNumber: number;
  arabic: string;
  luganda: string;
  english: string;
}

export interface CombinedSurah {
  id: number;
  number: number;
  arabicName: string;
  englishName: string;
  englishTranslation: string;
  revelationType: string;
  totalVerses: number;
  verses: CombinedVerse[];
}

export type ArabicFont = 'noorehuda' | 'uthmani' | 'indopak';
export type TranslationFont = 'default' | 'times-new-roman' | 'tw-cen-mt' | 'georgia' | 'palatino' | 'garamond';
export type TranslationDisplay = 'all' | 'luganda' | 'english' | 'off';
export type ThemeColor = 'green' | 'blue' | 'purple' | 'gold-rose' | 'orange' | 'brown' | 'black';
export type HighlightColor = 'yellow' | 'green' | 'blue' | 'pink' | 'orange' | 'purple' | 'red' | 'teal' | 'lime' | 'rose' | null;
export type BookmarkColor = 'red' | 'blue' | 'yellow' | 'purple' | 'green' | 'orange' | 'pink' | 'teal' | 'lime' | 'brown' | null;

export interface VerseBookmark {
  surahNumber: number;
  verseNumber: number;
  color: BookmarkColor;
}

export interface VerseHighlight {
  surahNumber: number;
  verseNumber: number;
  color: HighlightColor;
}

export interface AppSettings {
  nightMode: boolean;
  arabicFont: ArabicFont;
  arabicFontSize: number;
  translationFont: TranslationFont;
  translationFontSize: number;
  translationDisplay: TranslationDisplay;
  arabicFontColor: string;
  translationFontColor: string;
  themeColor: ThemeColor;
}

export interface SearchResult {
  surahNumber: number;
  surahName: string;
  verseNumber: number;
  arabic: string;
  luganda: string;
  english: string;
  matchType: 'arabic' | 'luganda' | 'english';
}
