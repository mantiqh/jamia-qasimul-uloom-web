import React from 'react';

import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'gold' | 'outline' | 'outline-gold' | 'ghost' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center font-semibold rounded transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

    const sizeStyles = {
      sm: 'text-sm px-4 py-2 gap-2 font-semibold',
      md: 'text-base px-5 py-2.5 gap-2 font-semibold',
      lg: 'text-base sm:text-lg px-7 py-3.5 gap-3 font-bold',
    };

    const variantStyles = {
      primary:
        'bg-emerald-900 hover:bg-emerald-850 text-ivory-100 border border-gold-500/40 shadow-sm hover:shadow hover:border-gold-400',
      gold: 'bg-gold-500 hover:bg-gold-600 text-emerald-950 border border-gold-400 shadow-sm hover:shadow-md font-bold',
      'outline-gold':
        'border-1.5 border-gold-400 text-gold-300 bg-emerald-950/60 hover:bg-gold-500 hover:text-emerald-950 hover:border-gold-400 shadow-md hover:shadow-gold-500/30 font-bold backdrop-blur-xs transition-all duration-200',
      outline:
        'border-1.5 border-gold-500/80 text-emerald-950 hover:bg-gold-500 hover:text-emerald-950 hover:border-gold-500 bg-transparent transition-all duration-200',
      secondary: 'bg-ivory-200 hover:bg-ivory-300 text-emerald-950 border border-ivory-300',
      ghost: 'text-emerald-900 hover:bg-emerald-900/10',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
