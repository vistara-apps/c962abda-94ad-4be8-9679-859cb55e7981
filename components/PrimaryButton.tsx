'use client';

import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'disabled';
  loading?: boolean;
  children: React.ReactNode;
}

export function PrimaryButton({ 
  variant = 'default', 
  loading = false, 
  className, 
  children, 
  disabled,
  ...props 
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading || variant === 'disabled';

  return (
    <button
      className={cn(
        'btn-primary',
        isDisabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={isDisabled}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {children}
    </button>
  );
}
