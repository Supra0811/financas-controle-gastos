import type { Expense } from '@/types'
import { CATEGORIES } from '@/types'
import { formatCurrency } from '@/lib/format'

export interface CategoryBreakdownProps {
  expenses: Expense[]
}

export function CategoryBreakdown({ expenses }: CategoryBreakdownProps) {
  const byCategory = expenses.reduce(
    (acc, exp) => {
      const cat = CATEGORIES.find(c => c.value === exp.category)
      if (!cat) return acc
      acc[cat.label] = (acc[cat.label] ?? 0) + exp.amount
      return acc
    },
    {} as Record<string, number>,
  )

  const total = expenses.reduce((s, e) => s + e.amount, 0)
  const rows = Object.entries(byCategory)
    .map(([label, value]) => ({
      label,
      value,
      pct: total > 0 ? Math.round((value / total) * 100) : 0,
    }))
    .sort((a, b) => b.value - a.value)

  if (rows.length === 0) {
    return (
      <div className="text-sm text-text-secondary">
        Sem gastos neste mês para mostrar por categoria.
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-medium text-text-primary">Gastos por categoria</h2>
      <ul className="space-y-3">
        {rows.map(row => (
          <li key={row.label} className="grid grid-cols-[96px_1fr_auto] items-center gap-3">
            <span className="text-xs text-text-secondary truncate">{row.label}</span>
            <div className="h-2 rounded-full bg-surface/60 overflow-hidden">
              <div
                className="h-full rounded-full bg-accent transition-all duration-300 ease-out"
                style={{ width: `${row.pct}%` }}
              />
            </div>
            <span className="text-xs font-medium tabular-nums text-text-primary min-w-[88px] text-right">
              {formatCurrency(row.value)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
