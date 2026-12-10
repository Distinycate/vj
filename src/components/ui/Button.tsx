import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'accent' | 'outline' | 'ghost' | 'danger' | 'secondary';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]';

    const variants = {
      default: 'bg-emerald-500 hover:bg-emerald-600 text-slate-950 shadow-sm',
      primary: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm keep-white',
      accent: 'bg-orange-600 hover:bg-orange-700 text-white shadow-sm keep-white',
      secondary: 'bg-sky-600 hover:bg-sky-700 text-white shadow-sm keep-white',
      outline: 'border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900',
      ghost: 'hover:bg-slate-100 text-slate-600 hover:text-slate-900',
      danger: 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm keep-white',
    };

    const sizes = {
      default: 'min-h-11 px-5 py-2.5 rounded-xl text-sm',
      sm: 'min-h-10 px-3.5 py-2 rounded-xl text-xs',
      lg: 'min-h-12 px-6 py-3 rounded-xl text-base',
      icon: 'h-11 w-11 rounded-xl',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { Button };
