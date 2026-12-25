import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { formatCurrency } from '@/lib/format'

export interface SummaryCardsProps {
  total: number // centavos
  budget: number | undefined // centavos
  remaining: number | undefined // centavos
  pctUsed: number | undefined
  onSetBudget: () => void
}

export function SummaryCards({ total, budget, remaining, pctUsed, onSetBudget }: SummaryCardsProps) {
  const defined = budget !== undefined
  const severity = defined ? (pctUsed !== undefined ? (pctUsed >= 100 ? 'error' : pctUsed >= 80 ? 'warning' : 'success') : 'default') : 'default'

  return (
    <div className="space-y-3">
      <Card className="p-4">
        <div className="text-xs text-text-secondary mb-1">Total gasto este mês</div>
        <div className="text-2xl font-bold tabular-nums">{formatCurrency(total)}</div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="text-xs text-text-secondary">Orçamento definido</div>
          {!defined && <Button variant="outline" size="sm" onClick={onSetBudget}>Definir agora</Button>}
        </div>
        {defined ? (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm text-text-secondary">Usado</span>
              <span className="text-lg font-bold tabular-nums text-text-primary">{pctUsed ?? 0}%</span>
            </div>
            <Progress value={pctUsed ?? 0} />
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm text-text-secondary">Restante</span>
              <span className="text-lg font-bold tabular-nums text-text-primary">{formatCurrency(remaining ?? 0)}</span>
            </div>
          </div>
        ) : (
          <div className="text-sm text-text-secondary">Sem teto definido. Defina um teto para acompanhar seu limite mensal.</div>
        )}
      </Card>

      <Card className="p-4">
        <div className="text-xs text-text-secondary mb-1">Diferença para o teto</div>
        <div className="text-2xl font-bold tabular-nums" style={{ color: severityColor(severity) }}>
          {formatCurrency(remaining ?? 0)}
        </div>
      </Card>
    </div>
  )
}

function severityColor(severity: string): string {
  switch (severity) {
    case 'success': return '#4ADE80'
    case 'warning': return '#FBBF24'
    case 'error': return '#F87171'
    default: return 'var(--color-text-secondary)'
  }
}
