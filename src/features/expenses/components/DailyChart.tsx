import type { Expense } from '@/types'
import { daysInMonth } from '@/lib/dates'
import { formatCurrency } from '@/lib/format'

export interface DailyChartProps {
  expenses: Expense[]
}

interface DayData {
  day: number
  total: number // centavos
}

export function DailyChart({ expenses }: DailyChartProps) {
  const currentMonth = new Date().getMonth() + 1
  const year = new Date().getFullYear()
  const daysInMo = daysInMonth(year, currentMonth)

  const byDay = new Map<number, number>()
  for (const exp of expenses) {
    const d = new Date(exp.date)
    if (isNaN(d.getTime())) continue
    const day = d.getDate()
    byDay.set(day, (byDay.get(day) ?? 0) + exp.amount)
  }

  const data: DayData[] = []
  for (let day = 1; day <= daysInMo; day++) {
    data.push({ day, total: byDay.get(day) ?? 0 })
  }

  const maxTotal = Math.max(0, ...data.map(d => d.total))
  const ticks = niceTicks(maxTotal)
  const maxTick = Math.max(ticks[ticks.length - 1], 1)

  // Larguras: barra máxima de 24px, espaçamento de 2px entre barras
  const barWidth = Math.min(24, 200)
  const gap = 2
  const slot = barWidth + gap
  const plotWidth = slot * daysInMo
  const height = 180
  const baseline = height - 24

  const yFor = (value: number) => baseline - (value / maxTick) * (baseline - 4)

  return (
    <div className="space-y-2">
      <h2 className="text-sm font-medium text-text-primary">Gastos por dia</h2>
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${plotWidth} ${height}`}
          className="w-full"
          role="img"
          aria-label="Gráfico de barras dos gastos por dia do mês"
        >
          {/* Linhas de grade */}
          {ticks.map((tick) => (
            <g key={tick}>
              <line
                x1={0}
                x2={plotWidth}
                y1={yFor(tick)}
                y2={yFor(tick)}
                stroke="var(--color-surface)"
                strokeWidth={1}
              />
              <text
                x={-4}
                y={yFor(tick) + 4}
                fontSize={11}
                fill="var(--color-text-muted)"
                textAnchor="end"
              >
                {formatCurrency(tick)}
              </text>
            </g>
          ))}

          {/* Barras de cada dia */}
          {data.map((d, i) => {
            if (d.total === 0) return null
            const x = i * slot
            const h = (d.total / maxTick) * (baseline - 4)
            const y = baseline - h
            return (
              <g key={d.day}>
                <title>{`Dia ${d.day}: ${formatCurrency(d.total)}`}</title>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={Math.max(h, 0)}
                  rx={4}
                  fill="var(--color-chart)"
                />
              </g>
            )
          })}

          {/* Rótulos do eixo x */}
          {[0, 4, 8, 12, 16, 20, 24, 28, 32].map(i => {
            if (i > daysInMo) return null
            return (
              <text
                key={i}
                x={i * slot + barWidth / 2}
                y={baseline + 14}
                fontSize={10}
                fill="var(--color-text-muted)"
                textAnchor="middle"
              >
                {i + 1}
              </text>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

function niceTicks(maxValue: number): number[] {
  if (maxValue <= 0) return [0]
  const rawMax = maxValue
  const pow = Math.pow(10, Math.floor(Math.log10(rawMax + 1e-10)))
  const base = rawMax / pow
  const nice = base <= 1 ? 1 : base <= 2 ? 2 : base <= 5 ? 5 : 10
  return [0, nice * pow, nice * pow * 2]
}
