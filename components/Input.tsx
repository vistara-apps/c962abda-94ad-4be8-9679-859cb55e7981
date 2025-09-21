'use client';

import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  variant?: 'text' | 'textarea';
  label?: string;
  error?: string;
}

export function Input({ 
  variant = 'text', 
  label, 
  error, 
  className, 
  ...props 
}: InputProps) {
  const Component = variant === 'textarea' ? 'textarea' : 'input';

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <Component
        className={cn(
          'input w-full',
          error && 'border-red-500 focus:ring-red-500',
          variant === 'textarea' && 'min-h-[80px] resize-vertical',
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}
