import { Select as BaseSelect } from '@base-ui/react/select'

export interface SelectItem {
  value: string
  label: string
}

export interface BaseSelectProps {
  items: SelectItem[]
  value: string
  onValueChange: (value: string) => void
  label?: string
}

export function Select({ items, value, onValueChange, label }: BaseSelectProps) {
  const selectedLabel = items.find(i => i.value === value)?.label ?? value

  return (
    <BaseSelect.Root
      items={items}
      value={value}
      onValueChange={(v) => {
        if (v !== null) onValueChange(v)
      }}
    >
      <BaseSelect.Label>{label}</BaseSelect.Label>
      <BaseSelect.Trigger className="w-full min-h-[44px] rounded-lg border border-text-secondary/30 bg-surface px-4 py-2 text-text-primary outline-none focus:ring-2 focus:ring-accent/50 transition-colors">
        <BaseSelect.Value>{selectedLabel}</BaseSelect.Value>
        <BaseSelect.Icon className="ml-2 inline-flex text-text-secondary">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m19 9-7 7-7-7" />
          </svg>
        </BaseSelect.Icon>
      </BaseSelect.Trigger>

      <BaseSelect.Portal>
        <BaseSelect.Backdrop className="fixed inset-0 bg-black/20 backdrop-blur-sm" />
        <BaseSelect.Positioner className="z-50">
          <BaseSelect.Popup className="rounded-lg border border-surface/50 bg-surface p-2 shadow-lg min-w-[200px]">
            <BaseSelect.Input
              className="w-full px-2 py-1.5 text-sm text-text-primary bg-surface outline-none"
              placeholder="Filtrar…"
              aria-label="Filtrar opções"
            />
            <BaseSelect.ScrollUpArrow />
            <BaseSelect.List className="max-h-48 overflow-y-auto">
              {items.map(item => (
                <BaseSelect.Item key={item.value} value={item.value}>
                  <BaseSelect.ItemText>{item.label}</BaseSelect.ItemText>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
            <BaseSelect.ScrollDownArrow />
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  )
}
