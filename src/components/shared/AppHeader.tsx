import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '../ui/button'

export interface AppHeaderProps {
  monthKey: string
  setMonthKey: (key: string) => void
  onAdd: () => void
  onSetBudget: () => void
}

export function AppHeader({ monthKey, setMonthKey, onAdd, onSetBudget }: AppHeaderProps) {
  const label = new Date(monthKey + '-01').toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })

  const goPrev = () => {
    const d = new Date(monthKey + '-01')
    const p = new Date(d.getTime() - 86400000)
    setMonthKey(p.toISOString().slice(0, 7))
  }

  const goNext = () => {
    const d = new Date(monthKey + '-01')
    const n = new Date(d.getTime() + 86400000 * 32)
    setMonthKey(n.toISOString().slice(0, 7))
  }

  return (
    <header className="mb-8 border-b border-surface/50 pb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight mb-1">Finanças</h1>
          <p className="text-text-secondary">Controle de Gastos Mensais</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" onClick={goPrev} aria-label="Mês anterior">
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </Button>
          <span className="text-text-secondary font-medium">{label}</span>
          <Button variant="secondary" size="sm" onClick={goNext} aria-label="Mês seguinte">
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2">
        <Button variant="outline" size="sm" onClick={onSetBudget}>
          Definir teto
        </Button>
        <Button variant="primary" size="sm" onClick={onAdd}>
          Adicionar gasto
        </Button>
      </div>
    </header>
  )
}
