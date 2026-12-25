import { Button } from '../ui/button'

export interface EmptyStateProps {
  title?: string
  description?: string
  primaryBtnLabel?: string
  primaryBtnOnClick?: () => void
  secondaryBtnLabel?: string
  secondaryBtnOnClick?: () => void
}

export function EmptyState({
  title,
  description,
  primaryBtnLabel,
  primaryBtnOnClick,
  secondaryBtnLabel,
  secondaryBtnOnClick,
}: EmptyStateProps) {
  const titleText = title ?? 'Nada por aqui ainda'
  const descText =
    description ?? 'Comece adicionando seu primeiro gasto para acompanhar suas finanças.'

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-20 h-20 rounded-full bg-surface/50 flex items-center justify-center mb-6">
        <svg
          className="w-10 h-10 text-text-secondary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2v-6a2 2 0 002-2h2a2 2 0 002 2v6zM9 5V1a2 2 0 012-2h4a2 2 0 012 2v4M9 14l-3 3m0 0l-3-3m3 3V5a2 2 0 012-2h4a2 2 0 012 2v4"
          />
        </svg>
      </div>

      <div>
        <h2 className="text-xl font-medium text-text-primary mb-2">{titleText}</h2>
        <p className="text-text-secondary">{descText}</p>
      </div>

      {(primaryBtnLabel || secondaryBtnLabel) && (
        <div className="mt-6 flex gap-2">
          {primaryBtnLabel && primaryBtnOnClick && (
            <Button variant="primary" onClick={primaryBtnOnClick}>
              {primaryBtnLabel}
            </Button>
          )}
          {secondaryBtnLabel && secondaryBtnOnClick && (
            <Button variant="secondary" onClick={secondaryBtnOnClick}>
              {secondaryBtnLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
