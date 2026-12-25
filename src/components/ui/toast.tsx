import * as React from 'react'
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react'
import { cn } from './cn'
import { Button } from './button'

export type ToastVariant = 'default' | 'success' | 'warning' | 'destructive'

export interface ToastAction {
  label: string
  onClick: () => void
}

export interface Toast {
  id: string
  title: string
  description?: string
  variant?: ToastVariant
  duration?: number
  action?: ToastAction
}

interface ToastContextValue {
  toasts: Toast[]
  toast: (t: Omit<Toast, 'id'>) => string
  dismiss: (id: string) => void
}

const ToastContext = React.createContext<ToastContextValue | undefined>(undefined)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([])

  const dismiss = React.useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const toast = React.useCallback((t: Omit<Toast, 'id'>) => {
    const id = crypto.randomUUID()
    // Ações reversíveis ficam mais tempo na tela (regra: Desfazer por 5–10s)
    const duration = t.duration ?? (t.action ? 8000 : 5000)
    setToasts(prev => [...prev, { ...t, id, duration }])
    if (duration > 0) {
      setTimeout(() => setToasts(prev => prev.filter(x => x.id !== id)), duration)
    }
    return id
  }, [])

  const value = React.useMemo(() => ({ toasts, toast, dismiss }), [toasts, toast, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = React.useContext(ToastContext)
  if (!ctx) throw new Error('useToast deve ser usado dentro de <ToastProvider>')
  return ctx
}

function ToastViewport() {
  const { toasts, dismiss } = useToast()
  return (
    <div
      aria-live="polite"
      role="status"
      className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2"
    >
      {toasts.map(t => (
        <ToastCard key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
      ))}
    </div>
  )
}

const variantMeta: Record<
  ToastVariant,
  { icon: React.ComponentType<{ className?: string }>; iconClass: string; borderClass: string }
> = {
  default: { icon: Info, iconClass: 'text-info', borderClass: 'border-info/40' },
  success: { icon: CheckCircle2, iconClass: 'text-success', borderClass: 'border-success/40' },
  warning: { icon: AlertTriangle, iconClass: 'text-warning', borderClass: 'border-warning/40' },
  destructive: { icon: XCircle, iconClass: 'text-error', borderClass: 'border-error/40' },
}

function ToastCard({ toast, onDismiss }: { toast: Toast; onDismiss: () => void }) {
  const variant = toast.variant ?? 'default'
  const meta = variantMeta[variant]
  const Icon = meta.icon

  return (
    <div
      className={cn(
        'pointer-events-auto flex items-start gap-3 rounded-xl border bg-surface p-4 shadow-lg',
        meta.borderClass,
      )}
    >
      <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', meta.iconClass)} aria-hidden="true" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-text-primary">{toast.title}</p>
        {toast.description && (
          <p className="mt-0.5 text-sm text-text-secondary">{toast.description}</p>
        )}
        {toast.action && (
          <Button
            variant="outline"
            size="sm"
            className="mt-2"
            onClick={() => {
              toast.action?.onClick()
              onDismiss()
            }}
          >
            {toast.action.label}
          </Button>
        )}
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Fechar aviso"
        className="rounded-md p-1 text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}
