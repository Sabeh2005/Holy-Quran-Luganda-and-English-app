import React, { useState } from 'react';
import { Bookmark, Copy, Share2, Highlighter, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useQuranStore } from '@/store/quranStore';
import type { CombinedVerse, BookmarkColor, HighlightColor, TranslationFont } from '@/types/quran';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface VerseCardProps {
  verse: CombinedVerse;
  surahNumber: number;
  surahName: string;
}

const bookmarkColors: { color: BookmarkColor; className: string; label: string }[] = [
  { color: 'red', className: 'bg-red-500', label: 'Red' },
  { color: 'blue', className: 'bg-blue-500', label: 'Blue' },
  { color: 'yellow', className: 'bg-yellow-500', label: 'Yellow' },
  { color: 'purple', className: 'bg-purple-500', label: 'Purple' },
  { color: 'green', className: 'bg-green-500', label: 'Green' },
  { color: 'orange', className: 'bg-orange-500', label: 'Orange' },
  { color: 'pink', className: 'bg-pink-500', label: 'Pink' },
  { color: 'teal', className: 'bg-teal-500', label: 'Teal' },
  { color: 'lime', className: 'bg-lime-500', label: 'Lime' },
  { color: 'brown', className: 'bg-amber-800', label: 'Brown' },
];

const highlightColors: { color: HighlightColor; className: string; label: string }[] = [
  { color: 'yellow', className: 'bg-yellow-200 dark:bg-yellow-800', label: 'Yellow' },
  { color: 'green', className: 'bg-green-200 dark:bg-green-800', label: 'Green' },
  { color: 'blue', className: 'bg-blue-200 dark:bg-blue-800', label: 'Blue' },
  { color: 'pink', className: 'bg-pink-200 dark:bg-pink-800', label: 'Pink' },
  { color: 'orange', className: 'bg-orange-200 dark:bg-orange-800', label: 'Orange' },
  { color: 'purple', className: 'bg-purple-200 dark:bg-purple-800', label: 'Purple' },
  { color: 'red', className: 'bg-red-200 dark:bg-red-800', label: 'Red' },
  { color: 'teal', className: 'bg-teal-200 dark:bg-teal-800', label: 'Teal' },
  { color: 'lime', className: 'bg-lime-200 dark:bg-lime-800', label: 'Lime' },
  { color: 'rose', className: 'bg-rose-200 dark:bg-rose-800', label: 'Rose' },
];

export const VerseCard: React.FC<VerseCardProps> = ({ verse, surahNumber, surahName }) => {
  const [copied, setCopied] = useState(false);
  const { settings, getBookmark, addBookmark, removeBookmark, getHighlight, addHighlight, removeHighlight } = useQuranStore();
  
  const bookmark = getBookmark(surahNumber, verse.verseNumber);
  const highlight = getHighlight(surahNumber, verse.verseNumber);

  const getHighlightClass = () => {
    if (!highlight?.color) return '';
    const found = highlightColors.find(h => h.color === highlight.color);
    return found ? found.className : '';
  };

  const getArabicFontClass = () => {
    switch (settings.arabicFont) {
      case 'uthmani': return 'font-uthmani';
      case 'indopak': return 'font-indopak';
      default: return 'font-noorehuda';
    }
  };

  const getTranslationFontFamily = (font: TranslationFont): string => {
    switch (font) {
      case 'times-new-roman': return '"Times New Roman", Times, serif';
      case 'tw-cen-mt': return '"Tw Cen MT", "Century Gothic", sans-serif';
      case 'georgia': return 'Georgia, serif';
      case 'palatino': return '"Palatino Linotype", "Book Antiqua", Palatino, serif';
      case 'garamond': return 'Garamond, "Times New Roman", serif';
      default: return 'system-ui, sans-serif';
    }
  };

  const getBookmarkColorClass = () => {
    if (!bookmark?.color) return '';
    const found = bookmarkColors.find(b => b.color === bookmark.color);
    return found ? found.className : '';
  };

  const handleCopy = async () => {
    let text = verse.arabic;
    if (settings.translationDisplay === 'all' || settings.translationDisplay === 'luganda') {
      text += `\n\n${verse.luganda}`;
    }
    if (settings.translationDisplay === 'all' || settings.translationDisplay === 'english') {
      text += `\n\n${verse.english}`;
    }
    text += `\n\n— ${surahName} (${verse.verseNumber})`;
    
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Copied!",
      description: "Verse copied to clipboard",
    });
  };

  const handleShare = async () => {
    let text = verse.arabic;
    if (settings.translationDisplay === 'all' || settings.translationDisplay === 'luganda') {
      text += `\n\n${verse.luganda}`;
    }
    if (settings.translationDisplay === 'all' || settings.translationDisplay === 'english') {
      text += `\n\n${verse.english}`;
    }
    text += `\n\n— ${surahName} (${verse.verseNumber})`;
    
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

  const showLuganda = settings.translationDisplay === 'all' || settings.translationDisplay === 'luganda';
  const showEnglish = settings.translationDisplay === 'all' || settings.translationDisplay === 'english';

  return (
    <div 
      className={cn(
        "verse-card animate-fade-in relative overflow-hidden",
        getHighlightClass()
      )}
      style={{ animationDelay: `${(verse.verseNumber % 10) * 50}ms` }}
    >
      {/* Bookmark indicator */}
      {bookmark && (
        <div 
          className={cn(
            "absolute top-0 right-4 w-4 h-8 rounded-b-sm",
            getBookmarkColorClass()
          )}
        />
      )}

      <div className="flex items-start gap-4">
        {/* Verse number */}
        <div className="verse-number-ornament flex-shrink-0">
          {verse.verseNumber}
        </div>

        <div className="flex-1 min-w-0 space-y-4">
          {/* Arabic text */}
          <p 
            className={cn("arabic-text text-right leading-loose break-words", getArabicFontClass())}
            style={{ 
              fontSize: `${settings.arabicFontSize}px`,
              color: settings.arabicFontColor,
              wordBreak: 'break-word',
              overflowWrap: 'break-word',
            }}
            dir="rtl"
          >
            {verse.arabic}
          </p>

          {/* Luganda translation */}
          {showLuganda && (
            <p 
              className="translation-text border-l-2 border-primary/30 pl-4 break-words"
              style={{ 
                fontSize: `${settings.translationFontSize}px`,
                color: settings.translationFontColor,
                fontFamily: getTranslationFontFamily(settings.translationFont),
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
              }}
            >
              <span className="text-xs font-semibold text-primary uppercase tracking-wide block mb-1">
                Luganda
              </span>
              {verse.luganda}
            </p>
          )}

          {/* English translation */}
          {showEnglish && (
            <p 
              className="translation-text border-l-2 border-secondary-foreground/30 pl-4 break-words"
              style={{ 
                fontSize: `${settings.translationFontSize}px`,
                color: settings.translationFontColor,
                fontFamily: getTranslationFontFamily(settings.translationFont),
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
              }}
            >
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1">
                English
              </span>
              {verse.english}
            </p>
          )}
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
          <PopoverContent className="w-auto p-3 bg-popover" align="end">
            <p className="text-xs font-medium mb-2 text-muted-foreground">Select bookmark color</p>
            <div className="grid grid-cols-5 gap-2">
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
          <PopoverContent className="w-auto p-3 bg-popover" align="end">
            <p className="text-xs font-medium mb-2 text-muted-foreground">Select highlight color</p>
            <div className="grid grid-cols-5 gap-2">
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
