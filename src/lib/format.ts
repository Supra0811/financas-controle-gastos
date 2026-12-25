export function formatCurrency(cents: number): string {
  const real = cents / 100
  return `R$ ${real.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function parseCurrency(text: string): number | null {
  const normalized = text.replace(/[^\d,]/g, '').replace(',', '.')
  const num = Number(normalized)
  return Number.isFinite(num) ? Math.round(num * 100) : null
}
