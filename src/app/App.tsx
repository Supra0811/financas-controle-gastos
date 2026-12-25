import * as React from 'react'
import { ToastProvider } from '@/components/ui/toast'
import { ExpensesProvider } from '@/features/expenses/hooks/useExpenses'
import { BudgetsProvider } from '@/features/expenses/hooks/useBudget'
import { useExpenses } from '@/features/expenses/hooks/useExpenses'
import { useBudget } from '@/features/expenses/hooks/useBudget'
import { useToast } from '@/components/ui/toast'
import { AppHeader } from '@/components/shared/AppHeader'
import { SummaryCards } from '@/features/expenses/components/SummaryCards'
import { DailyChart } from '@/features/expenses/components/DailyChart'
import { CategoryBreakdown } from '@/features/expenses/components/CategoryBreakdown'
import { ExpenseList } from '@/features/expenses/components/ExpenseList'
import { AddExpenseDialog } from '@/features/expenses/components/AddExpenseDialog'
import { BudgetDialog } from '@/features/expenses/components/BudgetDialog'
import { EditExpenseDialog } from '@/features/expenses/components/EditExpenseDialog'
import { EmptyState } from '@/components/shared/EmptyState'
import { monthKeyFrom } from '@/lib/dates'
import type { Expense } from '@/types'

function Shell() {
  const { expenses, removeExpense, restoreExpense } = useExpenses()
  const { getBudget } = useBudget()
  const { toast } = useToast()

  const [currentMonth, setCurrentMonth] = React.useState(() => monthKeyFrom())
  const [dialog, setDialog] = React.useState<null | 'add' | 'budget' | 'edit'>(null)
  const [editing, setEditing] = React.useState<Expense | null>(null)

  const monthExpenses = expenses.filter(exp => exp.monthKey === currentMonth)
  monthExpenses.sort((a, b) => b.date.localeCompare(a.date))

  const total = monthExpenses.reduce((s, e) => s + e.amount, 0)
  const budget = getBudget(currentMonth)

  const remaining = budget ? budget - total : undefined
  const pctUsed = budget ? Math.round((total / budget) * 100) : undefined

  const handleDelete = (expense: Expense) => {
    const removed = removeExpense(expense.id)
    if (removed) {
      toast({
        title: 'Gasto removido',
        description: removed.description,
        variant: 'default',
        action: {
          label: 'Desfazer',
          onClick: () => restoreExpense(removed),
        },
        duration: 8000,
      })
    }
  }

  return (
    <>
      <AppHeader
        monthKey={currentMonth}
        setMonthKey={setCurrentMonth}
        onAdd={() => setDialog('add')}
        onSetBudget={() => setDialog('budget')}
      />

      <SummaryCards
        total={total}
        budget={budget}
        remaining={remaining}
        pctUsed={pctUsed}
        onSetBudget={() => setDialog('budget')}
      />

      {monthExpenses.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <DailyChart expenses={monthExpenses} />
          <CategoryBreakdown expenses={monthExpenses} />
        </div>
      ) : (
        <EmptyState
          title="Nada por aqui ainda"
          description="Comece adicionando seu primeiro gasto para acompanhar suas finanças."
          primaryBtnLabel="Adicionar primeiro gasto"
          primaryBtnOnClick={() => setDialog('add')}
        />
      )}

      <ExpenseList
        expenses={monthExpenses}
        onEdit={expense => {
          setEditing(expense)
          setDialog('edit')
        }}
        onDelete={handleDelete}
      />

      {dialog === 'add' && (
        <AddExpenseDialog open onOpenChange={() => setDialog(null)} />
      )}
      {dialog === 'budget' && (
        <BudgetDialog open onOpenChange={() => setDialog(null)} monthKey={currentMonth} />
      )}
      {dialog === 'edit' && editing && (
        <EditExpenseDialog open onOpenChange={() => setDialog(null)} expense={editing} />
      )}
    </>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <ExpensesProvider>
        <BudgetsProvider>
          <Shell />
        </BudgetsProvider>
      </ExpensesProvider>
    </ToastProvider>
  )
}
