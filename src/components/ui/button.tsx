import * as React from 'react'
import { cn } from './cn'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

const variants: Record<string, string> = {
  primary:
    'bg-accent text-accent-text hover:bg-accent-hover active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
  secondary:
    'border border-text-secondary/30 text-text-primary hover:bg-surface-hover active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
  outline:
    'border border-accent text-accent hover:bg-accent/10 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
  ghost:
    'text-text-secondary hover:text-text-primary hover:bg-surface-hover active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
  danger:
    'bg-error text-white hover:bg-red-700 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
}

const sizes: Record<string, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2',
  lg: 'px-6 py-2.5 text-base',
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-all duration-150 ease-out min-h-[44px]',
        variants[variant],
        sizes[size],
        className,
      )}
      disabled={disabled}
      {...props}
    />
  )
}
