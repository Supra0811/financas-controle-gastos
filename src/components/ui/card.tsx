import { ComponentPropsWithoutRef } from 'react'
import { cn } from './cn'

export function Card({ className, children, ...props }: ComponentPropsWithoutRef<'div'> & { className?: string }) {
  return (
    <div
      className={cn(
        'border border-surface/50 rounded-xl bg-surface text-text-primary p-6',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
