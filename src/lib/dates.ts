export function todayISO(): string {
  return new Date().toISOString().split('T')[0]
}

export function monthKeyFrom(dateStr?: string): string {
  return new Date(dateStr ?? new Date()).toISOString().slice(0, 7) // 'YYYY-MM'
}

export function monthLabel(key: string): string {
  return new Date(key + '-01').toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}
