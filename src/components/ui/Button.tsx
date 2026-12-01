import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'dark';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-brand-500 text-ink hover:bg-brand-400 shadow-sm focus-visible:ring-brand-500',
  secondary: 'bg-surface text-charcoal-800 ring-1 ring-inset ring-charcoal-200 hover:bg-charcoal-50 shadow-sm focus-visible:ring-brand-500',
  ghost: 'text-charcoal-600 hover:bg-charcoal-100 hover:text-charcoal-900 focus-visible:ring-brand-500',
  danger: 'bg-surface text-red-400 ring-1 ring-inset ring-red-500/40 hover:bg-red-500/10 focus-visible:ring-red-500',
  dark: 'bg-charcoal-100 text-charcoal-900 hover:bg-charcoal-200 shadow-sm focus-visible:ring-brand-500',
};

const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', icon, className, children, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-lg font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-page disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
