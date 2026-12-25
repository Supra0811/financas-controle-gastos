import * as React from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { Button } from './button'

export interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  closeLabel?: string
  children: React.ReactNode
  action?: React.ReactNode
}

export function DialogComponent({
  open,
  onOpenChange,
  title,
  closeLabel = 'Fechar',
  children,
  action,
}: DialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Popup className="rounded-xl border bg-surface p-6 shadow-lg min-w-[320px] max-w-[480px]">
          <div className="flex flex-col gap-4">
            {title && <h2 className="text-xl font-semibold">{title}</h2>}
            <div className="overflow-y-auto max-h-[60vh]">{children}</div>
            <div className="mt-6 flex items-center justify-end gap-2">
              <Button variant="secondary" onClick={() => onOpenChange(false)}>
                {closeLabel}
              </Button>
              {action && <>{action}</>}
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
