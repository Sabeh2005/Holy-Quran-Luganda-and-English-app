import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useQuranData } from '@/hooks/useQuranData';
import { cn } from '@/lib/utils';

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchDialog: React.FC<SearchDialogProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const navigate = useNavigate();
  const { searchVerses, loading } = useQuranData();

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const results = useMemo(() => {
    if (!debouncedQuery.trim()) return [];
    return searchVerses(debouncedQuery);
  }, [debouncedQuery, searchVerses]);

  const handleResultClick = (surahNumber: number, verseNumber: number) => {
    navigate(`/surah/${surahNumber}?verse=${verseNumber}`);
    onClose();
    setQuery('');
  };

  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) => 
      regex.test(part) ? (
        <mark key={i} className="bg-yellow-200 dark:bg-yellow-800 rounded px-0.5">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="fixed top-0 left-0 right-0 max-w-2xl mx-auto mt-20 bg-card border border-border rounded-xl shadow-2xl animate-fade-in overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 p-4 border-b border-border">
          <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          <Input
            type="text"
            placeholder="Search in Quran (Arabic, Luganda, or English)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border-0 focus-visible:ring-0 text-lg"
            autoFocus
          />
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <ScrollArea className="max-h-96">
          {loading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : results.length > 0 ? (
            <div className="p-2">
              {results.map((result, index) => (
                <button
                  key={`${result.surahNumber}-${result.verseNumber}-${index}`}
                  onClick={() => handleResultClick(result.surahNumber, result.verseNumber)}
                  className={cn(
                    "w-full p-4 rounded-lg text-left transition-colors hover:bg-accent",
                    "border-b border-border/50 last:border-0"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-primary">
                      {result.surahName}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Verse {result.verseNumber}
                    </span>
                  </div>
                  
                  {result.matchType === 'arabic' ? (
                    <p className="text-base font-noorehuda text-right" dir="rtl">
                      {highlightMatch(result.arabic, debouncedQuery)}
                    </p>
                  ) : result.matchType === 'luganda' ? (
                    <p className="text-sm">
                      {highlightMatch(result.luganda, debouncedQuery)}
                    </p>
                  ) : (
                    <p className="text-sm">
                      {highlightMatch(result.english, debouncedQuery)}
                    </p>
                  )}
                </button>
              ))}
            </div>
          ) : debouncedQuery.trim() ? (
            <div className="p-8 text-center text-muted-foreground">
              No results found for "{debouncedQuery}"
            </div>
          ) : (
            <div className="p-8 text-center text-muted-foreground">
              Start typing to search the Quran...
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
};
