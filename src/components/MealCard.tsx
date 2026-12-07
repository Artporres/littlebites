import { Check, Pencil } from 'lucide-react'
import type { Meal } from '@/lib/types'
import { MEAL_EMOJI } from '@/lib/constants'
import { foodName, useI18n } from '@/i18n'
import { useFamilyMembers } from '@/data/hooks'
import { Badge, Button, Card, cn } from './ui'
import { StatusDot } from './FoodPicker'

export function MealCard({
  meal, onComplete, onEdit, showDate,
}: {
  meal: Meal
  onComplete?: (meal: Meal) => void
  onEdit?: (meal: Meal) => void
  showDate?: string
}) {
  const { t, lang } = useI18n()
  const { data: members = [] } = useFamilyMembers()
  const done = meal.status === 'completed'
  const items = (meal.meal_items ?? []).filter((i) => i.kind === (done ? 'actual' : 'planned'))
  const author = members.find((m) => m.id === (done ? meal.completed_by : meal.created_by))

  return (
    <Card className="overflow-hidden">
      {meal.photo_url && (
        <img src={meal.photo_url} alt="" className="h-36 w-full object-cover" />
      )}
      <div className="p-3">
        <div className="flex items-start gap-2">
          <span className="text-lg leading-6">{MEAL_EMOJI[meal.meal_type]}</span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wide text-stone-400">
                {t('meal.' + meal.meal_type)}
                {showDate && <span className="ml-1 normal-case text-stone-400">· {showDate}</span>}
              </span>
              <Badge className={done
                ? 'bg-brand-50 text-brand-600 ring-brand-200'
                : 'bg-peach-100 text-peach-600 ring-peach-300'}>
                {done ? t('meal.completed') : t('meal.planned')}
              </Badge>
            </div>
            <h3 className="truncate text-[15px] font-bold text-stone-800">
              {meal.name || t('meal.' + meal.meal_type)}
            </h3>
          </div>
          {onEdit && (
            <button onClick={() => onEdit(meal)} className="rounded-full p-1.5 text-stone-400 hover:bg-cream-100">
              <Pencil size={16} />
            </button>
          )}
        </div>

        {items.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {items.map((i) => (
              <span key={i.id} className="inline-flex items-center gap-1 rounded-full bg-cream-100 px-2 py-0.5 text-xs text-stone-600">
                {i.foods && <StatusDot status={i.foods.status} />}
                {foodName(i.foods, lang)}
                {i.quantity && <span className="text-stone-400">· {i.quantity}</span>}
              </span>
            ))}
          </div>
        )}

        {meal.observations && (
          <p className="mt-2 text-sm text-stone-500">{meal.observations}</p>
        )}

        <div className={cn('mt-2.5 flex items-center justify-between gap-2',
          !author && !onComplete && 'hidden')}>
          <span className="truncate text-[11px] text-stone-400">
            {author && t(done ? 'meal.completedBy' : 'meal.recordedBy', { name: author.display_name })}
          </span>
          {!done && onComplete && (
            <Button size="sm" onClick={() => onComplete(meal)}>
              <Check size={15} /> {t('meal.markCompleted')}
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
