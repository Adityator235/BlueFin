import { cn } from '@/lib/utils'
import { HTMLAttributes, ReactNode } from 'react'

interface SheetProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export function Sheet({ open, onClose, children, className, ...props }: SheetProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={cn(
          'fixed right-0 top-0 h-full w-3/4 max-w-sm bg-background shadow-lg p-6 overflow-y-auto',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  )
}