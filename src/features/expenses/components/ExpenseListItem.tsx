import { X, Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/format'
import type { Expense } from '@/types'
import { CATEGORIES } from '@/types'

export interface ExpenseListItemProps {
  expense: Expense
  onEdit?: (expense: Expense) => void
  onDelete?: (expense: Expense) => void
}

export function ExpenseListItem({ expense, onEdit, onDelete }: ExpenseListItemProps) {
  const category = CATEGORIES.find(c => c.value === expense.category)
  return (
    <article
      className="flex items-center gap-4 border border-surface/50 rounded-xl bg-surface px-4 py-3 transition-colors hover:border-accent/50 focus-within:border-accent"
    >
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-medium text-text-primary truncate">{expense.description}</h3>
        <p className="text-xs text-text-secondary truncate">
          {category?.label ?? expense.category} · {expense.date.split('-').reverse().join('/')}
        </p>
      </div>

      <span className="shrink-0 text-sm font-medium tabular-nums text-text-primary">
        {formatCurrency(expense.amount)}
      </span>

      <div className="shrink-0 ml-auto flex gap-2">
        {onEdit && (
          <Button variant="ghost" size="sm" onClick={() => onEdit(expense)} aria-label="Editar">
            <Pencil className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
        {onDelete && (
          <Button variant="danger" size="sm" onClick={() => onDelete(expense)} aria-label="Excluir">
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>
    </article>
  )
}
