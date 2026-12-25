import { cn } from './cn'

export interface ProgressProps {
  value: number
  max?: number
  className?: string
}

export function Progress({ value, max = 100, className }: ProgressProps) {
  const pct = max === 0 ? 0 : Math.min((value / max) * 100, 100)
  return (
    <div className={cn('w-full h-2 rounded-full border border-surface/50 bg-surface/30 relative overflow-hidden', className)}>
      <div className="h-full bg-accent transition-all duration-300 ease-out" style={{ width: `${pct}%` }} />
    </div>
  )
}
