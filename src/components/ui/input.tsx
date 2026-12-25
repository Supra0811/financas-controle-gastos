import { ComponentPropsWithoutRef } from 'react'
import { cn } from './cn'

export function Input({ className, ...props }: ComponentPropsWithoutRef<'input'> & { className?: string }) {
  return (
    <input
      className={cn(
        'w-full min-h-[44px] px-4 py-2 rounded-lg border border-text-secondary/30 bg-surface text-text-primary placeholder:text-text-muted/60 focus:ring-2 focus:ring-accent/50 outline-none transition-colors',
        className,
      )}
      {...props}
    />
  )
}
