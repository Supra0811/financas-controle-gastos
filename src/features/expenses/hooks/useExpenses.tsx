import * as React from 'react'
import type { Expense } from '@/types'
import { monthKeyFrom } from '@/lib/dates'

const STORAGE_KEY = '@financas:expenses'

function loadExpenses(): Expense[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as Expense[]
  } catch {
    return []
  }
}

function saveExpenses(expenses: Expense[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
}

export type NewExpenseInput = {
  description: string
  amount: number
  date: string
  category: string
}

interface ExpensesValue {
  expenses: Expense[]
  addExpense: (input: NewExpenseInput) => Expense
  updateExpense: (expense: Expense) => void
  removeExpense: (id: string) => Expense | undefined
  restoreExpense: (expense: Expense) => void
  clearAll: () => void
}

const ExpensesContext = React.createContext<ExpensesValue | undefined>(undefined)

export function ExpensesProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = React.useState<Expense[]>(loadExpenses)

  React.useEffect(() => {
    saveExpenses(expenses)
  }, [expenses])

  const addExpense = React.useCallback((input: NewExpenseInput): Expense => {
    const expense: Expense = {
      ...input,
      id: crypto.randomUUID(),
      monthKey: monthKeyFrom(input.date),
    }
    setExpenses(prev => [...prev, expense])
    return expense
  }, [])

  const updateExpense = React.useCallback((expense: Expense) => {
    setExpenses(prev => prev.map(e => (e.id === expense.id ? expense : e)))
  }, [])

  const removeExpense = React.useCallback((id: string) => {
    const removed = expenses.find(e => e.id === id)
    setExpenses(prev => prev.filter(e => e.id !== id))
    return removed
  }, [expenses])

  const restoreExpense = React.useCallback((expense: Expense) => {
    setExpenses(prev => {
      if (prev.some(e => e.id === expense.id)) return prev
      return [...prev, expense]
    })
  }, [])

  const clearAll = React.useCallback(() => {
    setExpenses([])
  }, [])

  const value = React.useMemo(
    () => ({ expenses, addExpense, updateExpense, removeExpense, restoreExpense, clearAll }),
    [expenses, addExpense, updateExpense, removeExpense, restoreExpense, clearAll],
  )

  return <ExpensesContext.Provider value={value}>{children}</ExpensesContext.Provider>
}

export function useExpenses() {
  const ctx = React.useContext(ExpensesContext)
  if (!ctx) throw new Error('useExpenses deve ser usado dentro de <ExpensesProvider>')
  return ctx
}
