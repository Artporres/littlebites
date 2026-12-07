import { useEffect, useState } from 'react'
import { useCompleteMeal } from '@/data/hooks'
import type { Meal } from '@/lib/types'
import { PREPARATIONS, TEXTURES } from '@/lib/constants'
import { useI18n } from '@/i18n'
import { Button, Field, Select, Sheet, Textarea } from './ui'
import { FoodSelector } from './FoodPicker'
import type { PickedFood } from './FoodPicker'
import { PhotoInput } from './PhotoInput'

export function CompleteMealSheet({
  open, onClose, meal,
}: {
  open: boolean
  onClose: () => void
  meal: Meal | null
}) {
  const { t } = useI18n()
  const complete = useCompleteMeal()
  const [foods, setFoods] = useState<PickedFood[]>([])
  const [observations, setObservations] = useState('')
  const [photo, setPhoto] = useState<string | null>(null)
  const [texture, setTexture] = useState('')
  const [preparation, setPreparation] = useState('')

  useEffect(() => {
    if (!open || !meal) return
    const actual = (meal.meal_items ?? []).filter((i) => i.kind === 'actual')
    const planned = (meal.meal_items ?? []).filter((i) => i.kind === 'planned')
    const source = actual.length ? actual : planned
    setFoods(source.map((i) => ({ food_id: i.food_id, quantity: i.quantity })))
    setObservations(meal.observations ?? '')
    setPhoto(meal.photo_url)
    setTexture('')
    setPreparation('')
  }, [open, meal])

  if (!meal) return null

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={t('meal.complete.title')}
      footer={
        <Button
          className="w-full"
          disabled={complete.isPending}
          onClick={async () => {
            await complete.mutateAsync({
              meal,
              foods,
              observations: observations.trim() || null,
              photo_url: photo,
              texture: texture || null,
              preparation: preparation || null,
            })
            onClose()
          }}
        >
          {complete.isPending ? t('common.saving') : t('meal.complete.confirm')}
        </Button>
      }
    >
      <div className="space-y-4">
        <p className="rounded-xl bg-primary-container px-3 py-2 text-sm text-primary">
          {t('meal.complete.help')}
        </p>

        <FoodSelector value={foods} onChange={setFoods} label={t('meal.actualFoods')} />

        <div className="grid grid-cols-2 gap-3">
          <Field label={t('food.texture')}>
            <Select value={texture} onChange={(e) => setTexture(e.target.value)}>
              <option value="">—</option>
              {TEXTURES.map((x) => <option key={x} value={x}>{t('texture.' + x)}</option>)}
            </Select>
          </Field>
          <Field label={t('food.preparation')}>
            <Select value={preparation} onChange={(e) => setPreparation(e.target.value)}>
              <option value="">—</option>
              {PREPARATIONS.map((x) => <option key={x} value={x}>{t('prep.' + x)}</option>)}
            </Select>
          </Field>
        </div>

        <Field label={t('meal.observations')}>
          <Textarea value={observations} onChange={(e) => setObservations(e.target.value)} />
        </Field>

        <div>
          <span className="mb-1 block text-sm font-semibold text-on-surface-variant">{t('common.photo')}</span>
          <PhotoInput value={photo} onChange={setPhoto} folder="meals" />
        </div>
      </div>
    </Sheet>
  )
}
