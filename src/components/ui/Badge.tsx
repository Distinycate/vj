import * as React from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'outline';

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: 'bg-slate-800 text-slate-200 border-slate-700',
  primary: 'bg-indigo-500/20 text-indigo-200 border-indigo-500/35',
  accent: 'bg-orange-500/20 text-orange-200 border-orange-500/35',
  success: 'bg-emerald-500/20 text-emerald-200 border-emerald-500/35',
  warning: 'bg-amber-500/20 text-amber-200 border-amber-500/35',
  danger: 'bg-rose-500/20 text-rose-200 border-rose-500/35',
  info: 'bg-sky-500/20 text-sky-200 border-sky-500/35',
  outline: 'bg-transparent text-slate-200 border-slate-700',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    />
  );
}
