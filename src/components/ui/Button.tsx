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
      'vj-focus inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]';

    const variants = {
      default: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-sm',
      primary: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm keep-white',
      accent: 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-sm',
      secondary: 'bg-sky-600 hover:bg-sky-500 text-white shadow-sm keep-white',
      outline: 'border border-slate-700/80 bg-[#0d1322] hover:bg-[#141c31] text-slate-200 hover:text-white',
      ghost: 'hover:bg-slate-800/80 text-slate-300 hover:text-white',
      danger: 'bg-rose-600 hover:bg-rose-500 text-white shadow-sm keep-white',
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
