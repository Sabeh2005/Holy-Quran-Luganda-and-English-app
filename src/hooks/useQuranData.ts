import { useState, useEffect } from 'react';
import type { QuranData, CombinedSurah, CombinedVerse } from '@/types/quran';
import { getSurahInfo } from '@/data/surahNames';

const ARABIC_URL = 'https://wyisqmfvjxzzhcospeha.supabase.co/storage/v1/object/public/Quran%20text/quran_arabic.json';
const LUGANDA_URL = 'https://wyisqmfvjxzzhcospeha.supabase.co/storage/v1/object/public/Quran%20text/quran_luganda.json';
const ENGLISH_URL = 'https://wyisqmfvjxzzhcospeha.supabase.co/storage/v1/object/public/Quran%20text/quran_english.json';

interface UseQuranDataReturn {
  surahs: CombinedSurah[];
  loading: boolean;
  error: string | null;
  getSurah: (surahNumber: number) => CombinedSurah | undefined;
  searchVerses: (query: string) => SearchResult[];
}

interface SearchResult {
  surahNumber: number;
  surahName: string;
  verseNumber: number;
  arabic: string;
  luganda: string;
  english: string;
  matchType: 'arabic' | 'luganda' | 'english';
}

export const useQuranData = (): UseQuranDataReturn => {
  const [surahs, setSurahs] = useState<CombinedSurah[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [arabicRes, lugandaRes, englishRes] = await Promise.all([
          fetch(ARABIC_URL),
          fetch(LUGANDA_URL),
          fetch(ENGLISH_URL),
        ]);

        if (!arabicRes.ok || !lugandaRes.ok || !englishRes.ok) {
          throw new Error('Failed to fetch Quran data');
        }

        const [arabicData, lugandaData, englishData]: [QuranData, QuranData, QuranData] = await Promise.all([
          arabicRes.json(),
          lugandaRes.json(),
          englishRes.json(),
        ]);

        // Combine the data
        const combinedSurahs: CombinedSurah[] = arabicData.surahs.map((arabicSurah, index) => {
          const lugandaSurah = lugandaData.surahs[index];
          const englishSurah = englishData.surahs[index];
          const surahInfo = getSurahInfo(arabicSurah.number);

          const combinedVerses: CombinedVerse[] = arabicSurah.verses.map((arabicVerse, vIndex) => ({
            verseNumber: arabicVerse.number,
            arabic: arabicVerse.text,
            luganda: lugandaSurah?.verses[vIndex]?.text || '',
            english: englishSurah?.verses[vIndex]?.text || '',
          }));

          return {
            id: arabicSurah.id,
            number: arabicSurah.number,
            arabicName: arabicSurah.name,
            englishName: surahInfo.transliteration,
            englishTranslation: arabicSurah.englishTranslation,
            revelationType: arabicSurah.revelationType,
            totalVerses: arabicSurah.totalVerses,
            verses: combinedVerses,
          };
        });

        setSurahs(combinedSurahs);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getSurah = (surahNumber: number): CombinedSurah | undefined => {
    return surahs.find((s) => s.number === surahNumber);
  };

  const searchVerses = (query: string): SearchResult[] => {
    if (!query.trim()) return [];

    const results: SearchResult[] = [];
    const lowerQuery = query.toLowerCase();

    surahs.forEach((surah) => {
      surah.verses.forEach((verse) => {
        let matchType: 'arabic' | 'luganda' | 'english' | null = null;

        if (verse.arabic.includes(query)) {
          matchType = 'arabic';
        } else if (verse.luganda.toLowerCase().includes(lowerQuery)) {
          matchType = 'luganda';
        } else if (verse.english.toLowerCase().includes(lowerQuery)) {
          matchType = 'english';
        }

        if (matchType) {
          results.push({
            surahNumber: surah.number,
            surahName: `${surah.englishName} — ${surah.arabicName}`,
            verseNumber: verse.verseNumber,
            arabic: verse.arabic,
            luganda: verse.luganda,
            english: verse.english,
            matchType,
          });
        }
      });
    });

    return results.slice(0, 50); // Limit results
  };

  return { surahs, loading, error, getSurah, searchVerses };
};
