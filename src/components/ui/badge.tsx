import { ComponentPropsWithoutRef } from 'react'
import { cn } from './cn'

export function Badge({ className, children, ...props }: ComponentPropsWithoutRef<'span'> & { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-tighter',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
