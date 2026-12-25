import * as React from 'react'
import { DialogComponent } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/format'
import { todayISO } from '@/lib/dates'
import { CATEGORIES } from '@/types'
import { useExpenses } from '../hooks/useExpenses'
import { useToast } from '@/components/ui/toast'

export interface AddExpenseDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddExpenseDialog({ open, onOpenChange }: AddExpenseDialogProps) {
  const { addExpense } = useExpenses()
  const { toast } = useToast()
  const [form, setForm] = React.useState<{
    description: string
    amount: string
    date: string
    category: string
  }>({
    description: '',
    amount: '',
    date: todayISO(),
    category: CATEGORIES[0].value,
  })
  const [error, setError] = React.useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cents = parseCurrency(form.amount)
    if (!form.description.trim()) {
      return setError('Informe a descrição do gasto.')
    }
    if (cents === null || cents <= 0) {
      return setError('Informe um valor válido (ex.: 15,90).')
    }

    addExpense({
      description: form.description.trim(),
      amount: cents,
      date: form.date,
      category: form.category,
    })

    toast({
      title: 'Gasto adicionado',
      description: `${formatCurrency(cents)} registrado com sucesso.`,
      variant: 'success',
    })

    setForm({ description: '', amount: '', date: todayISO(), category: CATEGORIES[0].value })
    onOpenChange(false)
    setError('')
  }

  return (
    <DialogComponent open={open} onOpenChange={onOpenChange} title="Adicionar gasto">
      <form id="expense-form" onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-1">
          <label className="text-sm font-medium text-text-secondary">Descrição</label>
          <Input
            type="text"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Ex.: Supermercado"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-text-secondary">Valor</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">R$</span>
            <Input
              type="text"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              placeholder="0,00"
              className="pl-10"
            />
          </div>
          {error && (
            <span className="text-[11px] font-medium text-error">{error}</span>
          )}
        </div>

        <div className="grid gap-2 md:grid-cols-3">
          <div className="space-y-1">
            <label className="text-sm font-medium text-text-secondary">Data</label>
            <div className="flex items-center gap-2">
              <Input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-auto"
              />
              <Button type="button" size="sm" variant="outline" onClick={() => setForm({ ...form, date: todayISO() })}>
                Hoje
              </Button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-text-secondary">Categoria</label>
            <Select
              items={CATEGORIES.map(c => ({ value: c.value, label: c.label }))}
              value={form.category}
              onValueChange={(v) => setForm({ ...form, category: v })}
              label=""
            />
          </div>
        </div>
      </form>

      <div className="mt-4 flex items-center justify-end gap-2">
        <Button variant="secondary" onClick={() => onOpenChange(false)}>
          Cancelar
        </Button>
        <Button
          type="submit"
          form="expense-form"
          variant="primary"
          disabled={!form.description.trim() || !form.amount.trim()}
        >
          Adicionar gasto
        </Button>
      </div>
    </DialogComponent>
  )
}

function parseCurrency(text: string): number | null {
  const normalized = text.replace(/[^\d,]/g, '').replace(',', '.')
  const num = Number(normalized)
  return Number.isFinite(num) ? Math.round(num * 100) : null
}
