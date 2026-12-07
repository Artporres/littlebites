import { useEffect } from 'react'
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode,
  SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { X } from 'lucide-react'

export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ')
}

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'

const variants: Record<Variant, string> = {
  primary: 'bg-brand-400 text-white hover:bg-brand-500 active:bg-brand-500 shadow-sm',
  secondary: 'bg-white text-stone-700 ring-1 ring-cream-200 hover:bg-cream-100',
  ghost: 'text-stone-600 hover:bg-cream-100',
  danger: 'bg-white text-red-600 ring-1 ring-red-200 hover:bg-red-50',
}

export function Button({
  variant = 'primary', className, size = 'md', ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: 'sm' | 'md' }) {
  return (
    <button
      {...props}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition',
        'disabled:opacity-50 disabled:pointer-events-none',
        size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2.5 text-[15px]',
        variants[variant],
        className,
      )}
    />
  )
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn('rounded-2xl bg-white ring-1 ring-cream-200 shadow-[0_1px_2px_rgba(0,0,0,.04)]', className)}>
      {children}
    </div>
  )
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-2 flex items-end justify-between gap-3 px-1">
      <h2 className="text-[13px] font-bold uppercase tracking-wide text-stone-500">{children}</h2>
      {action}
    </div>
  )
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-stone-600">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-stone-400">{hint}</span>}
    </label>
  )
}

const inputBase =
  'w-full rounded-xl border-0 bg-cream-100 px-3 py-2.5 text-[15px] text-stone-800 ' +
  'ring-1 ring-cream-200 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-300'

export function Input({ className, ...p }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...p} className={cn(inputBase, className)} />
}

export function Textarea({ className, ...p }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...p} rows={p.rows ?? 3} className={cn(inputBase, 'resize-y', className)} />
}

export function Select({ className, ...p }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...p} className={cn(inputBase, 'appearance-none pr-8', className)} />
}

export function Chip({
  active, onClick, children, className,
}: { active?: boolean; onClick?: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'shrink-0 rounded-full px-3 py-1.5 text-[13px] font-semibold ring-1 transition',
        active
          ? 'bg-brand-400 text-white ring-brand-400'
          : 'bg-white text-stone-600 ring-cream-200 hover:bg-cream-100',
        className,
      )}
    >
      {children}
    </button>
  )
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ring-1', className)}>
      {children}
    </span>
  )
}

export function Sheet({
  open, onClose, title, children, footer,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div className="animate-fade absolute inset-0 bg-stone-900/35" onClick={onClose} />
      <div className="animate-sheet relative flex max-h-[92vh] w-full flex-col rounded-t-3xl bg-cream-50 sm:max-w-lg sm:rounded-3xl">
        <div className="flex items-center justify-between gap-3 border-b border-cream-200 px-4 py-3">
          <h3 className="text-base font-bold text-stone-800">{title}</h3>
          <button onClick={onClose} className="rounded-full p-1.5 text-stone-500 hover:bg-cream-100" aria-label="close">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4">{children}</div>
        {footer && <div className="safe-bottom border-t border-cream-200 bg-white px-4 py-3">{footer}</div>}
      </div>
    </div>
  )
}

export function EmptyState({ icon, title, action }: { icon?: ReactNode; title: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl bg-white/60 px-6 py-10 text-center ring-1 ring-cream-200">
      {icon && <div className="text-stone-300">{icon}</div>}
      <p className="text-sm text-stone-500">{title}</p>
      {action}
    </div>
  )
}

export function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn('flex justify-center py-10', className)}>
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-cream-200 border-t-brand-400" />
    </div>
  )
}

export function Toast({ message }: { message: string | null }) {
  if (!message) return null
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4">
      <div className="animate-fade rounded-full bg-stone-800 px-4 py-2 text-sm font-semibold text-white shadow-lg">
        {message}
      </div>
    </div>
  )
}
