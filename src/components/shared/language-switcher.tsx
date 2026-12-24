'use client';

import { Globe } from 'lucide-react';
import React from 'react';

import { useTranslation } from '@/i18n/use-translation';
import { cn } from '@/lib/utils';

export interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className }) => {
  const { language, setLanguage } = useTranslation();

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={cn(
        'border-gold-400/80 relative inline-flex h-9 shrink-0 items-stretch overflow-hidden rounded-full border bg-[#021d15] p-0 shadow-md backdrop-blur-md sm:h-10',
        className,
      )}
    >
      {/* English Toggle Option */}
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={cn(
          'relative z-10 flex h-full cursor-pointer items-center justify-center gap-1 px-2.5 text-xs font-bold tracking-wide transition-all duration-300 sm:gap-1.5 sm:px-3.5 sm:text-sm xl:px-4',
          language === 'en'
            ? 'rounded-full bg-gradient-to-b from-[#f0d48b] via-[#c9a34a] to-[#a37e28] font-bold text-emerald-950 shadow-md'
            : 'text-ivory-200 hover:text-gold-300 font-semibold',
        )}
        aria-pressed={language === 'en'}
      >
        <Globe className="h-3.5 w-3.5 shrink-0" />
        <span className="font-sans font-bold">EN</span>
      </button>

      {/* Urdu Toggle Option */}
      <button
        type="button"
        onClick={() => setLanguage('ur')}
        className={cn(
          'relative z-10 flex h-full cursor-pointer items-center justify-center px-2.5 text-xs font-bold transition-all duration-300 sm:px-3.5 sm:text-sm xl:px-4',
          language === 'ur'
            ? 'rounded-full bg-gradient-to-b from-[#f0d48b] via-[#c9a34a] to-[#a37e28] font-bold text-emerald-950 shadow-md'
            : 'text-ivory-200 hover:text-gold-300 font-semibold',
        )}
        aria-pressed={language === 'ur'}
      >
        <span className="font-urdu pt-0.5 leading-none">اردو</span>
      </button>
    </div>
  );
};
