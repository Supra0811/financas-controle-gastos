import * as React from 'react'
import { useBudget } from '../hooks/useBudget'
import { DialogComponent } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/format'

export interface BudgetDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  monthKey: string
}

export function BudgetDialog({ open, onOpenChange, monthKey }: BudgetDialogProps) {
  const { getBudget, setBudget } = useBudget()
  const [value, setValue] = React.useState('')
  const [error, setError] = React.useState('')

  const budget = getBudget(monthKey)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const normalized = value.replace(/[^\d,]/g, '').replace(',', '.')
    const num = Number(normalized)
    if (!Number.isFinite(num) || num <= 0) {
      return setError('Informe um valor positivo (ex.: 1.500,00).')
    }
    setBudget(monthKey, Math.round(num * 100))
    onOpenChange(false)
    setValue('')
    setError('')
  }

  return (
    <DialogComponent open={open} onOpenChange={onOpenChange} title="Definir teto mensal">
      <form id="budget-form" onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-1">
          <label className="text-sm font-medium text-text-secondary">
            Teto para {new Date(monthKey + '-01').toLocaleDateString('pt-BR', {
              month: 'long',
              year: 'numeric',
            })}
          </label>
          <Input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Ex.: 1.500,00"
          />
          {error && (
            <span className="text-[11px] font-medium text-error">{error}</span>
          )}
        </div>

        {budget !== undefined && (
          <div className="pt-3 border-t border-surface/50 space-y-1">
            <div className="text-xs text-text-secondary">Teto atual</div>
            <div className="text-lg font-medium">{formatCurrency(budget)}</div>
          </div>
        )}
      </form>

      <div className="mt-4 flex items-center justify-end gap-2">
        <Button variant="secondary" onClick={() => onOpenChange(false)}>
          Cancelar
        </Button>
        <Button type="submit" form="budget-form" variant="primary" disabled={!value.trim()}>
          Salvar
        </Button>
      </div>
    </DialogComponent>
  )
}
