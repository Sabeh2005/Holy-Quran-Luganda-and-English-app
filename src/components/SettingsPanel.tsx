import React from 'react';
import { X, Moon, Sun, Type, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useQuranStore } from '@/store/quranStore';
import type { ArabicFont, ThemeColor } from '@/types/quran';
import { cn } from '@/lib/utils';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const arabicFonts: { value: ArabicFont; label: string; sample: string }[] = [
  { value: 'noorehuda', label: 'Noorehuda', sample: 'بِسۡمِ ٱللَّهِ' },
  { value: 'uthmani', label: 'Usmani (Uthmanic)', sample: 'بِسۡمِ ٱللَّهِ' },
  { value: 'indopak', label: 'Indo-Pak', sample: 'بِسۡمِ ٱللَّهِ' },
];

const themeColors: { value: ThemeColor; label: string; className: string }[] = [
  { value: 'green', label: 'Green', className: 'bg-green-600' },
  { value: 'blue', label: 'Blue', className: 'bg-blue-600' },
  { value: 'purple', label: 'Purple', className: 'bg-purple-600' },
  { value: 'gold-rose', label: 'Gold Rose', className: 'bg-amber-500' },
  { value: 'orange', label: 'Orange', className: 'bg-orange-500' },
  { value: 'brown', label: 'Brown', className: 'bg-amber-800' },
];

const fontColors = [
  '#166534', // Green
  '#1e40af', // Blue
  '#7c3aed', // Purple
  '#c2410c', // Orange
  '#92400e', // Brown
  '#0f172a', // Dark
  '#be185d', // Pink
  '#0d9488', // Teal
];

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose }) => {
  const { settings, updateSettings } = useQuranStore();

  const handleThemeChange = (theme: ThemeColor) => {
    updateSettings({ themeColor: theme });
    
    // Remove all theme classes first
    document.documentElement.classList.remove(
      'theme-blue', 'theme-purple', 'theme-gold-rose', 'theme-orange', 'theme-brown'
    );
    
    // Add new theme class if not green (green is default)
    if (theme !== 'green') {
      document.documentElement.classList.add(`theme-${theme}`);
    }
  };

  const handleNightModeToggle = () => {
    const newNightMode = !settings.nightMode;
    updateSettings({ nightMode: newNightMode });
    
    if (newNightMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card border-l border-border shadow-xl animate-slide-in-right overflow-y-auto">
        <div className="sticky top-0 bg-card z-10 p-4 border-b border-border flex items-center justify-between">
          <h2 className="text-xl font-semibold">Settings</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-4 space-y-8">
          {/* Night Mode */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              {settings.nightMode ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-primary" />}
              <h3 className="font-semibold">Display Mode</h3>
            </div>
            <Button
              variant={settings.nightMode ? "default" : "outline"}
              onClick={handleNightModeToggle}
              className="w-full"
            >
              {settings.nightMode ? (
                <>
                  <Moon className="h-4 w-4 mr-2" /> Night Mode Enabled
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4 mr-2" /> Day Mode Enabled
                </>
              )}
            </Button>
          </section>

          {/* Theme Colors */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Palette className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Theme Color</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {themeColors.map((theme) => (
                <button
                  key={theme.value}
                  onClick={() => handleThemeChange(theme.value)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all",
                    settings.themeColor === theme.value
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <div className={cn("w-8 h-8 rounded-full", theme.className)} />
                  <span className="text-xs font-medium">{theme.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Arabic Font */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Type className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Arabic Font</h3>
            </div>
            <RadioGroup
              value={settings.arabicFont}
              onValueChange={(value) => updateSettings({ arabicFont: value as ArabicFont })}
              className="space-y-3"
            >
              {arabicFonts.map((font) => (
                <label
                  key={font.value}
                  className={cn(
                    "flex items-center justify-between p-3 rounded-lg border-2 cursor-pointer transition-all",
                    settings.arabicFont === font.value
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value={font.value} />
                    <span className="font-medium">{font.label}</span>
                  </div>
                  <span 
                    className="text-xl"
                    style={{
                      fontFamily: font.value === 'uthmani' 
                        ? "'UthmanicHafs', 'Amiri Quran', 'Scheherazade New', 'Traditional Arabic', serif" 
                        : font.value === 'indopak' 
                          ? "'IndoPak', 'Amiri Quran', 'Scheherazade New', 'Traditional Arabic', serif"
                          : "'Noorehuda', 'Amiri Quran', 'Scheherazade New', 'Traditional Arabic', serif",
                    }}
                    dir="rtl"
                  >
                    {font.sample}
                  </span>
                </label>
              ))}
            </RadioGroup>
          </section>

          {/* Arabic Font Size */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <Label className="font-semibold">Arabic Font Size</Label>
              <span className="text-sm text-muted-foreground">{settings.arabicFontSize}px</span>
            </div>
            <Slider
              value={[settings.arabicFontSize]}
              onValueChange={([value]) => updateSettings({ arabicFontSize: value })}
              min={18}
              max={40}
              step={1}
              className="w-full"
            />
            <p 
              className="mt-3 text-center text-primary"
              style={{ 
                fontSize: `${settings.arabicFontSize}px`,
                fontFamily: settings.arabicFont === 'uthmani' 
                  ? "'UthmanicHafs', 'Amiri Quran', 'Scheherazade New', 'Traditional Arabic', serif" 
                  : settings.arabicFont === 'indopak' 
                    ? "'IndoPak', 'Amiri Quran', 'Scheherazade New', 'Traditional Arabic', serif"
                    : "'Noorehuda', 'Amiri Quran', 'Scheherazade New', 'Traditional Arabic', serif",
              }}
              dir="rtl"
            >
              بِسۡمِ ٱللَّهِ
            </p>
          </section>

          {/* Translation Font Size */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <Label className="font-semibold">Translation Font Size</Label>
              <span className="text-sm text-muted-foreground">{settings.translationFontSize}px</span>
            </div>
            <Slider
              value={[settings.translationFontSize]}
              onValueChange={([value]) => updateSettings({ translationFontSize: value })}
              min={12}
              max={40}
              step={1}
              className="w-full"
            />
            <p 
              className="mt-3 text-center"
              style={{ fontSize: `${settings.translationFontSize}px` }}
            >
              In the name of Allah
            </p>
          </section>

          {/* Arabic Font Color */}
          <section>
            <Label className="font-semibold block mb-4">Arabic Font Color</Label>
            <div className="flex flex-wrap gap-2">
              {fontColors.map((color) => (
                <button
                  key={color}
                  onClick={() => updateSettings({ arabicFontColor: color })}
                  className={cn(
                    "w-8 h-8 rounded-full border-2 transition-transform hover:scale-110",
                    settings.arabicFontColor === color
                      ? "ring-2 ring-offset-2 ring-primary"
                      : "border-border"
                  )}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </section>

          {/* Translation Font Color */}
          <section>
            <Label className="font-semibold block mb-4">Translation Font Color</Label>
            <div className="flex flex-wrap gap-2">
              {fontColors.map((color) => (
                <button
                  key={color}
                  onClick={() => updateSettings({ translationFontColor: color })}
                  className={cn(
                    "w-8 h-8 rounded-full border-2 transition-transform hover:scale-110",
                    settings.translationFontColor === color
                      ? "ring-2 ring-offset-2 ring-primary"
                      : "border-border"
                  )}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
