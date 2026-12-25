import { ComponentPropsWithoutRef } from 'react'
import { cn } from './cn'

export function Skeleton({ className, ...props }: ComponentPropsWithoutRef<'div'> & { className?: string }) {
  return (
    <div
      className={cn('animate-pulse rounded-lg bg-surface/50 border border-surface/20', className)}
      {...props}
    />
  )
}
