import { useState } from 'react'
import { Check, Plus, Trash2 } from 'lucide-react'
import { useShoppingList, useShoppingMutations } from '@/data/hooks'
import { useI18n } from '@/i18n'
import { Button, Input, Sheet, cn } from './ui'

export function ShoppingSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n()
  const { data: items = [] } = useShoppingList()
  const { add, toggle, remove, clearChecked } = useShoppingMutations()
  const [label, setLabel] = useState('')

  const pending = items.filter((i) => !i.checked).length

  async function submit() {
    const value = label.trim()
    if (!value) return
    setLabel('')
    await add.mutateAsync([{ label: value }])
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={t('shopping.title')}
      footer={
        <div className="flex gap-2">
          <Input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') void submit() }}
            placeholder={t('shopping.placeholder')}
          />
          <Button onClick={() => void submit()}><Plus size={17} /></Button>
        </div>
      }
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-stone-500">
          {t('shopping.pending', { n: pending })}
        </span>
        {items.some((i) => i.checked) && (
          <Button size="sm" variant="ghost" onClick={() => void clearChecked.mutateAsync()}>
            {t('shopping.clearChecked')}
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="py-10 text-center text-sm text-stone-400">{t('shopping.empty')}</p>
      ) : (
        <ul className="space-y-1.5">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 ring-1 ring-cream-200">
              <button
                onClick={() => void toggle.mutateAsync({ id: item.id, checked: !item.checked })}
                className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-md ring-1 transition',
                  item.checked ? 'bg-brand-400 text-white ring-brand-400' : 'bg-white text-transparent ring-cream-200',
                )}
              >
                <Check size={15} strokeWidth={3} />
              </button>
              <span className={cn('min-w-0 flex-1 truncate text-[15px]',
                item.checked ? 'text-stone-400 line-through' : 'text-stone-800')}>
                {item.label}
                {item.quantity && <span className="ml-1 text-xs text-stone-400">{item.quantity}</span>}
              </span>
              <button
                onClick={() => void remove.mutateAsync(item.id)}
                className="rounded-full p-1 text-stone-300 hover:bg-cream-100 hover:text-red-500"
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Sheet>
  )
}
