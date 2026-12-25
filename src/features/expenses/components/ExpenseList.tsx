import { ExpenseListItem } from './ExpenseListItem'
import type { Expense } from '@/types'

export interface ExpenseListProps {
  expenses: Expense[]
  onEdit: (expense: Expense) => void
  onDelete: (expense: Expense) => void
}

export function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-text-secondary py-8 text-center">Nenhum gasto neste mês.</div>
    )
  }

  return (
    <div className="space-y-2">
      {expenses.map(expense => (
        <ExpenseListItem
          key={expense.id}
          expense={expense}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
