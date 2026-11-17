import React from 'react';

import { cn } from '@/lib/utils';

export interface IslamicBadgeProps {
  children: React.ReactNode;
  variant?: 'emerald' | 'gold' | 'sage' | 'dark';
  className?: string;
  icon?: React.ReactNode;
}

export const IslamicBadge: React.FC<IslamicBadgeProps> = ({
  children,
  variant = 'emerald',
  className,
  icon,
}) => {
  const variantStyles = {
    emerald:
      'bg-emerald-900/10 text-emerald-900 border-emerald-900/20 dark:bg-emerald-900/30 dark:text-emerald-300',
    gold: 'bg-gold-500/15 text-gold-700 border-gold-500/40',
    sage: 'bg-[#A7B6A0]/25 text-emerald-950 border-[#A7B6A0]/50',
    dark: 'bg-emerald-950/80 text-gold-300 border-gold-500/30',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide',
        variantStyles[variant],
        className,
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </div>
  );
};
