import * as React from 'react'

const STORAGE_KEY = '@financas:budgets' // { 'YYYY-MM': centavos }

function loadBudgets(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {}
    return parsed as Record<string, number>
  } catch {
    return {}
  }
}

interface BudgetsValue {
  getBudget: (monthKey: string) => number | undefined
  setBudget: (monthKey: string, cents: number) => void
}

const BudgetsContext = React.createContext<BudgetsValue | undefined>(undefined)

export function BudgetsProvider({ children }: { children: React.ReactNode }) {
  const [budgets, setBudgets] = React.useState<Record<string, number>>(loadBudgets)

  React.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(budgets))
  }, [budgets])

  const getBudget = React.useCallback(
    (monthKey: string) => budgets[monthKey],
    [budgets],
  )

  const setBudget = React.useCallback((monthKey: string, cents: number) => {
    setBudgets(prev => ({ ...prev, [monthKey]: cents }))
  }, [])

  const value = React.useMemo(() => ({ getBudget, setBudget }), [getBudget, setBudget])

  return <BudgetsContext.Provider value={value}>{children}</BudgetsContext.Provider>
}

export function useBudget() {
  const ctx = React.useContext(BudgetsContext)
  if (!ctx) throw new Error('useBudget deve ser usado dentro de <BudgetsProvider>')
  return ctx
}
