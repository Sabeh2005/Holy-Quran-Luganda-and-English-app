import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Search, Settings, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  onSearchClick: () => void;
  onSettingsClick: () => void;
  showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ 
  title = 'Holy Quran Luganda and English',
  subtitle,
  onSearchClick, 
  onSettingsClick,
  showBack = false
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="header-gradient px-4 py-4 shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {showBack ? (
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => navigate(-1)}
                className="text-primary-foreground hover:bg-primary-foreground/20"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
            ) : (
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
            )}
            <div>
              <h1 className="text-lg font-bold text-primary-foreground">{title}</h1>
              {subtitle && (
                <p className="text-sm text-primary-foreground/80">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onSearchClick}
              className="text-primary-foreground hover:bg-primary-foreground/20"
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onSettingsClick}
              className="text-primary-foreground hover:bg-primary-foreground/20"
            >
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative pattern */}
      <div className="h-2 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />
    </header>
  );
};
