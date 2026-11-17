import React from 'react';

import { cn } from '@/lib/utils';

export interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'start';
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  className,
}) => {
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'mb-12 max-w-3xl lg:mb-16',
        align === 'center' ? 'mx-auto text-center' : 'text-start',
        className,
      )}
    >
      {badge && (
        <div className="bg-gold-500/10 text-gold-600 border-gold-500/30 mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider uppercase shadow-xs transition-colors sm:text-sm">
          <span>{badge}</span>
        </div>
      )}

      <h2
        className={cn(
          'font-serif-title text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-[3.25rem]',
          isDark ? 'text-ivory-100' : 'text-emerald-950',
        )}
      >
        {title}
      </h2>

      {/* Symmetrical Islamic 8-Point Star Divider */}
      <div
        className={cn(
          'my-5 flex items-center gap-3',
          align === 'center' ? 'justify-center' : 'justify-start',
        )}
      >
        <div
          className={cn(
            'h-px w-16 bg-gradient-to-r sm:w-24',
            align === 'center'
              ? 'via-gold-400 to-gold-500 from-transparent'
              : 'from-gold-500 to-gold-300',
          )}
        />
        <svg
          className="text-gold-500 h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          {/* Rub-el-Hizb (Islamic 8-Point Star) */}
          <path d="M12 2L14.39 6.84L19.5 5.5L18.16 10.61L23 13L18.16 15.39L19.5 20.5L14.39 19.16L12 24L9.61 19.16L4.5 20.5L5.84 15.39L1 13L5.84 10.61L4.5 5.5L9.61 6.84L12 2Z" />
        </svg>
        <div
          className={cn(
            'h-px w-16 bg-gradient-to-l sm:w-24',
            align === 'center'
              ? 'via-gold-400 to-gold-500 from-transparent'
              : 'from-gold-300 to-transparent',
          )}
        />
      </div>

      {subtitle && (
        <p
          className={cn(
            'text-base leading-relaxed sm:text-lg lg:text-xl',
            isDark ? 'text-ivory-300/90' : 'text-charcoal-700',
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
