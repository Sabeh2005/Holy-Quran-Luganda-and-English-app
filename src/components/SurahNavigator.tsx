import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Search, BookOpen, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { surahNames, getSurahInfo } from '@/data/surahNames';
import { cn } from '@/lib/utils';

interface SurahNavigatorProps {
  isOpen: boolean;
  onClose: () => void;
  currentSurah?: number;
}

export const SurahNavigator: React.FC<SurahNavigatorProps> = ({ isOpen, onClose, currentSurah }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSurah, setSelectedSurah] = useState<number | null>(currentSurah || null);
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);

  // Surah data for verse counts
  const surahVerseCount: Record<number, number> = {
    1: 7, 2: 287, 3: 201, 4: 177, 5: 121, 6: 166, 7: 207, 8: 76, 9: 130, 10: 110,
    11: 124, 12: 112, 13: 44, 14: 53, 15: 100, 16: 129, 17: 112, 18: 111, 19: 99, 20: 136,
    21: 113, 22: 79, 23: 119, 24: 65, 25: 78, 26: 228, 27: 94, 28: 89, 29: 70, 30: 61,
    31: 35, 32: 31, 33: 74, 34: 55, 35: 46, 36: 84, 37: 183, 38: 89, 39: 76, 40: 86,
    41: 55, 42: 54, 43: 90, 44: 60, 45: 38, 46: 36, 47: 39, 48: 30, 49: 19, 50: 46,
    51: 61, 52: 50, 53: 63, 54: 56, 55: 79, 56: 97, 57: 30, 58: 23, 59: 25, 60: 14,
    61: 15, 62: 12, 63: 12, 64: 19, 65: 13, 66: 13, 67: 31, 68: 53, 69: 53, 70: 45,
    71: 29, 72: 29, 73: 21, 74: 57, 75: 41, 76: 32, 77: 51, 78: 41, 79: 47, 80: 43,
    81: 30, 82: 20, 83: 37, 84: 26, 85: 23, 86: 18, 87: 20, 88: 27, 89: 31, 90: 21,
    91: 16, 92: 22, 93: 12, 94: 9, 95: 9, 96: 20, 97: 6, 98: 9, 99: 9, 100: 12,
    101: 12, 102: 9, 103: 4, 104: 10, 105: 6, 106: 5, 107: 8, 108: 4, 109: 7, 110: 4,
    111: 6, 112: 5, 113: 6, 114: 7
  };

  const filteredSurahs = useMemo(() => {
    const allSurahs = Object.entries(surahNames).map(([num, info]) => ({
      number: parseInt(num),
      ...info
    }));

    if (!searchQuery.trim()) return allSurahs;

    const query = searchQuery.toLowerCase();
    return allSurahs.filter(surah => 
      surah.transliteration.toLowerCase().includes(query) ||
      surah.arabic.includes(searchQuery) ||
      surah.number.toString().includes(query)
    );
  }, [searchQuery]);

  const handleSurahSelect = (surahNum: number) => {
    setSelectedSurah(surahNum);
    setSelectedVerse(null);
  };

  const handleVerseSelect = (verseNum: number) => {
    if (selectedSurah) {
      navigate(`/surah/${selectedSurah}?verse=${verseNum}`);
      onClose();
      setSearchQuery('');
      setSelectedSurah(null);
      setSelectedVerse(null);
    }
  };

  const handleGoToSurah = () => {
    if (selectedSurah) {
      navigate(`/surah/${selectedSurah}`);
      onClose();
      setSearchQuery('');
      setSelectedSurah(null);
    }
  };

  const renderVerseGrid = () => {
    if (!selectedSurah) return null;
    const verseCount = surahVerseCount[selectedSurah] || 0;
    const verses = Array.from({ length: verseCount }, (_, i) => i + 1);

    return (
      <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
        {verses.map(verse => (
          <button
            key={verse}
            onClick={() => handleVerseSelect(verse)}
            className={cn(
              "p-2 text-sm rounded-lg border transition-all hover:bg-primary hover:text-primary-foreground",
              "border-border hover:border-primary",
              selectedVerse === verse && "bg-primary text-primary-foreground"
            )}
          >
            {verse}
          </button>
        ))}
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl h-[80vh] flex flex-col p-0 gap-0">
        <DialogHeader className="p-4 border-b border-border">
          <DialogTitle className="text-xl flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Navigate Quran
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="surahs" className="flex-1 flex flex-col min-h-0">
          <div className="px-4 pt-3">
            <TabsList className="w-full grid grid-cols-2">
              <TabsTrigger value="surahs">Surahs</TabsTrigger>
              <TabsTrigger value="verses" disabled={!selectedSurah}>
                Verses {selectedSurah && `(${getSurahInfo(selectedSurah).transliteration})`}
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="surahs" className="flex-1 flex flex-col min-h-0 mt-0 p-4">
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search surah by name or number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Surah List */}
            <ScrollArea className="flex-1">
              <div className="space-y-2 pr-4">
                {filteredSurahs.map(surah => (
                  <button
                    key={surah.number}
                    onClick={() => handleSurahSelect(surah.number)}
                    className={cn(
                      "w-full p-3 rounded-lg border text-left flex items-center gap-3 transition-all",
                      "hover:border-primary/50 hover:bg-primary/5",
                      selectedSurah === surah.number 
                        ? "border-primary bg-primary/10" 
                        : "border-border",
                      currentSurah === surah.number && "ring-2 ring-primary/30"
                    )}
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                      {surah.number}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {surah.transliteration}
                      </p>
                    </div>
                    <p className="text-lg font-noorehuda text-primary" dir="rtl">
                      {surah.arabic}
                    </p>
                    <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </button>
                ))}
              </div>
            </ScrollArea>

            {/* Go to Surah button */}
            {selectedSurah && (
              <div className="pt-4 border-t border-border mt-4">
                <Button onClick={handleGoToSurah} className="w-full">
                  Go to {getSurahInfo(selectedSurah).transliteration}
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="verses" className="flex-1 flex flex-col min-h-0 mt-0 p-4">
            {selectedSurah && (
              <>
                <div className="mb-4 text-center">
                  <p className="text-2xl font-noorehuda text-primary" dir="rtl">
                    {getSurahInfo(selectedSurah).arabic}
                  </p>
                  <p className="font-semibold text-foreground">
                    {getSurahInfo(selectedSurah).transliteration}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {surahVerseCount[selectedSurah]} verses
                  </p>
                </div>

                <ScrollArea className="flex-1">
                  {renderVerseGrid()}
                </ScrollArea>
              </>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
