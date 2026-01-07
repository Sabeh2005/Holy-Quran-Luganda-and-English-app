import React, { useState } from 'react';
import { Bookmark, Copy, Share2, Highlighter, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useQuranStore } from '@/store/quranStore';
import type { CombinedVerse, BookmarkColor, HighlightColor } from '@/types/quran';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface VerseCardProps {
  verse: CombinedVerse;
  surahNumber: number;
  surahName: string;
}

const bookmarkColors: { color: BookmarkColor; className: string; label: string }[] = [
  { color: 'red', className: 'bg-bookmark-red', label: 'Red' },
  { color: 'blue', className: 'bg-bookmark-blue', label: 'Blue' },
  { color: 'yellow', className: 'bg-bookmark-yellow', label: 'Yellow' },
  { color: 'purple', className: 'bg-bookmark-purple', label: 'Purple' },
];

const highlightColors: { color: HighlightColor; className: string; label: string }[] = [
  { color: 'yellow', className: 'bg-highlight-yellow', label: 'Yellow' },
  { color: 'green', className: 'bg-highlight-green', label: 'Green' },
  { color: 'blue', className: 'bg-highlight-blue', label: 'Blue' },
  { color: 'pink', className: 'bg-highlight-pink', label: 'Pink' },
];

export const VerseCard: React.FC<VerseCardProps> = ({ verse, surahNumber, surahName }) => {
  const [copied, setCopied] = useState(false);
  const { settings, getBookmark, addBookmark, removeBookmark, getHighlight, addHighlight, removeHighlight } = useQuranStore();
  
  const bookmark = getBookmark(surahNumber, verse.verseNumber);
  const highlight = getHighlight(surahNumber, verse.verseNumber);

  const getHighlightClass = () => {
    if (!highlight?.color) return '';
    switch (highlight.color) {
      case 'yellow': return 'highlight-yellow';
      case 'green': return 'highlight-green';
      case 'blue': return 'highlight-blue';
      case 'pink': return 'highlight-pink';
      default: return '';
    }
  };

  const getArabicFontClass = () => {
    switch (settings.arabicFont) {
      case 'uthmani': return 'font-uthmani';
      case 'indopak': return 'font-indopak';
      default: return 'font-noorehuda';
    }
  };

  const handleCopy = async () => {
    const text = `${verse.arabic}\n\n${verse.luganda}\n\n${verse.english}\n\n— ${surahName} (${verse.verseNumber})`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Copied!",
      description: "Verse copied to clipboard",
    });
  };

  const handleShare = async () => {
    const text = `${verse.arabic}\n\n${verse.luganda}\n\n${verse.english}\n\n— ${surahName} (${verse.verseNumber})`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${surahName} - Verse ${verse.verseNumber}`,
          text: text,
        });
      } catch (err) {
        // User cancelled or error
      }
    } else {
      handleCopy();
    }
  };

  const handleBookmark = (color: BookmarkColor) => {
    if (bookmark?.color === color) {
      removeBookmark(surahNumber, verse.verseNumber);
      toast({
        title: "Bookmark removed",
        description: `Removed bookmark from verse ${verse.verseNumber}`,
      });
    } else {
      addBookmark(surahNumber, verse.verseNumber, color);
      toast({
        title: "Bookmarked!",
        description: `Added ${color} bookmark to verse ${verse.verseNumber}`,
      });
    }
  };

  const handleHighlight = (color: HighlightColor) => {
    if (highlight?.color === color) {
      removeHighlight(surahNumber, verse.verseNumber);
      toast({
        title: "Highlight removed",
        description: `Removed highlight from verse ${verse.verseNumber}`,
      });
    } else {
      addHighlight(surahNumber, verse.verseNumber, color);
      toast({
        title: "Highlighted!",
        description: `Added ${color} highlight to verse ${verse.verseNumber}`,
      });
    }
  };

  return (
    <div 
      className={cn(
        "verse-card animate-fade-in relative",
        getHighlightClass()
      )}
      style={{ animationDelay: `${(verse.verseNumber % 10) * 50}ms` }}
    >
      {/* Bookmark indicator */}
      {bookmark && (
        <div 
          className={cn(
            "absolute top-0 right-4 w-4 h-8 rounded-b-sm",
            bookmark.color === 'red' && 'bg-bookmark-red',
            bookmark.color === 'blue' && 'bg-bookmark-blue',
            bookmark.color === 'yellow' && 'bg-bookmark-yellow',
            bookmark.color === 'purple' && 'bg-bookmark-purple'
          )}
        />
      )}

      <div className="flex items-start gap-4">
        {/* Verse number */}
        <div className="verse-number-ornament flex-shrink-0">
          {verse.verseNumber}
        </div>

        <div className="flex-1 space-y-4">
          {/* Arabic text */}
          <p 
            className={cn("arabic-text text-right leading-loose", getArabicFontClass())}
            style={{ 
              fontSize: `${settings.arabicFontSize}px`,
              color: settings.arabicFontColor,
              fontFamily: settings.arabicFont === 'uthmani' 
                ? "'UthmanicHafs', 'Amiri Quran', 'Scheherazade New', 'Traditional Arabic', serif" 
                : settings.arabicFont === 'indopak' 
                  ? "'IndoPak', 'Amiri Quran', 'Scheherazade New', 'Traditional Arabic', serif"
                  : "'Noorehuda', 'Amiri Quran', 'Scheherazade New', 'Traditional Arabic', serif",
            }}
            dir="rtl"
          >
            {verse.arabic}
          </p>

          {/* Luganda translation */}
          <p 
            className="translation-text border-l-2 border-primary/30 pl-4"
            style={{ 
              fontSize: `${settings.translationFontSize}px`,
              color: settings.translationFontColor,
            }}
          >
            <span className="text-xs font-semibold text-primary uppercase tracking-wide block mb-1">
              Luganda
            </span>
            {verse.luganda}
          </p>

          {/* English translation */}
          <p 
            className="translation-text border-l-2 border-secondary-foreground/30 pl-4"
            style={{ 
              fontSize: `${settings.translationFontSize}px`,
              color: settings.translationFontColor,
            }}
          >
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1">
              English
            </span>
            {verse.english}
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-end gap-1 mt-4 pt-3 border-t border-border/50">
        {/* Bookmark button */}
        <Popover>
          <PopoverTrigger asChild>
            <Button 
              variant="ghost" 
              size="sm"
              className={cn(
                "h-8 px-2",
                bookmark && "text-primary"
              )}
            >
              <Bookmark className={cn("h-4 w-4", bookmark && "fill-current")} />
              <span className="sr-only">Bookmark</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-2" align="end">
            <div className="flex gap-2">
              {bookmarkColors.map((bc) => (
                <button
                  key={bc.color}
                  onClick={() => handleBookmark(bc.color)}
                  className={cn(
                    "w-6 h-6 rounded-full transition-transform hover:scale-110",
                    bc.className,
                    bookmark?.color === bc.color && "ring-2 ring-offset-2 ring-foreground"
                  )}
                  title={bc.label}
                />
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* Highlight button */}
        <Popover>
          <PopoverTrigger asChild>
            <Button 
              variant="ghost" 
              size="sm"
              className={cn(
                "h-8 px-2",
                highlight && "text-primary"
              )}
            >
              <Highlighter className={cn("h-4 w-4", highlight && "fill-current")} />
              <span className="sr-only">Highlight</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-2" align="end">
            <div className="flex gap-2">
              {highlightColors.map((hc) => (
                <button
                  key={hc.color}
                  onClick={() => handleHighlight(hc.color)}
                  className={cn(
                    "w-6 h-6 rounded-full border-2 border-foreground/20 transition-transform hover:scale-110",
                    hc.className,
                    highlight?.color === hc.color && "ring-2 ring-offset-2 ring-foreground"
                  )}
                  title={hc.label}
                />
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* Copy button */}
        <Button 
          variant="ghost" 
          size="sm"
          onClick={handleCopy}
          className="h-8 px-2"
        >
          {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          <span className="sr-only">Copy</span>
        </Button>

        {/* Share button */}
        <Button 
          variant="ghost" 
          size="sm"
          onClick={handleShare}
          className="h-8 px-2"
        >
          <Share2 className="h-4 w-4" />
          <span className="sr-only">Share</span>
        </Button>
      </div>
    </div>
  );
};
