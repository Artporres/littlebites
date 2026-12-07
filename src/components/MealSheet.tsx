import { useEffect, useState } from 'react'
import { Copy, MoveRight, Trash2 } from 'lucide-react'
import { useDeleteMeal, useMoveOrCopyMeal, useRecipes, useSaveMeal } from '@/data/hooks'
import type { Meal, MealType } from '@/lib/types'
import { MEAL_EMOJI, MEAL_TYPES } from '@/lib/constants'
import { useI18n } from '@/i18n'
import { Button, Chip, Field, Input, Select, Sheet, Textarea } from './ui'
import { FoodSelector } from './FoodPicker'
import type { PickedFood } from './FoodPicker'
import { PhotoInput } from './PhotoInput'
import { useToast } from './Toast'

export function MealSheet({
  open, onClose, meal, defaultDate, defaultType, defaultRecipeId,
}: {
  open: boolean
  onClose: () => void
  meal?: Meal | null
  defaultDate: string
  defaultType?: MealType
  defaultRecipeId?: string | null
}) {
  const { t } = useI18n()
  const toast = useToast()
  const { data: recipes = [] } = useRecipes()
  const saveMeal = useSaveMeal()
  const deleteMeal = useDeleteMeal()
  const moveCopy = useMoveOrCopyMeal()

  const [name, setName] = useState('')
  const [date, setDate] = useState(defaultDate)
  const [type, setType] = useState<MealType>(defaultType ?? 'lunch')
  const [recipeId, setRecipeId] = useState<string | null>(defaultRecipeId ?? null)
  const [foods, setFoods] = useState<PickedFood[]>([])
  const [notes, setNotes] = useState('')
  const [photo, setPhoto] = useState<string | null>(null)
  const [transfer, setTransfer] = useState<null | 'copy' | 'move'>(null)
  const [transferDate, setTransferDate] = useState(defaultDate)
  const [transferType, setTransferType] = useState<MealType>(defaultType ?? 'lunch')

  useEffect(() => {
    if (!open) return
    setTransfer(null)
    if (meal) {
      setName(meal.name)
      setDate(meal.date)
      setType(meal.meal_type)
      setRecipeId(meal.recipe_id)
      setNotes(meal.notes ?? '')
      setPhoto(meal.photo_url)
      setFoods(
        (meal.meal_items ?? [])
          .filter((i) => i.kind === 'planned')
          .map((i) => ({ food_id: i.food_id, quantity: i.quantity })),
      )
      setTransferDate(meal.date)
      setTransferType(meal.meal_type)
    } else {
      setDate(defaultDate)
      setType(defaultType ?? 'lunch')
      setNotes('')
      setPhoto(null)
      setTransferDate(defaultDate)
      setTransferType(defaultType ?? 'lunch')
      const r = defaultRecipeId ? recipes.find((x) => x.id === defaultRecipeId) : null
      if (r) {
        setRecipeId(r.id)
        setName(r.name)
        setFoods((r.recipe_ingredients ?? []).map((i) => ({ food_id: i.food_id, quantity: i.quantity })))
      } else {
        setRecipeId(null)
        setName('')
        setFoods([])
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, meal?.id, defaultDate, defaultType, defaultRecipeId])

  function applyRecipe(id: string) {
    setRecipeId(id || null)
    const r = recipes.find((x) => x.id === id)
    if (!r) return
    if (!name.trim()) setName(r.name)
    setFoods((r.recipe_ingredients ?? []).map((i) => ({ food_id: i.food_id, quantity: i.quantity })))
  }

  async function submit() {
    await saveMeal.mutateAsync({
      id: meal?.id,
      date,
      meal_type: type,
      name: name.trim() || t('meal.' + type),
      notes: notes.trim() || null,
      photo_url: photo,
      recipe_id: recipeId,
      foods,
    })
    onClose()
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={meal ? t('meal.editMeal') : t('meal.addMeal')}
      footer={
        <div className="flex gap-2">
          {meal && (
            <Button
              variant="danger"
              onClick={async () => {
                if (!confirm(t('common.confirmDelete'))) return
                await deleteMeal.mutateAsync(meal.id)
                onClose()
              }}
            >
              <Trash2 size={16} />
            </Button>
          )}
          <Button className="flex-1" onClick={() => void submit()} disabled={saveMeal.isPending}>
            {saveMeal.isPending ? t('common.saving') : t('common.save')}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Field label={t('meal.name')}>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t('meal.namePlaceholder')} />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label={t('common.date')}>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </Field>
          <Field label={t('meal.fromRecipe')}>
            <Select value={recipeId ?? ''} onChange={(e) => applyRecipe(e.target.value)}>
              <option value="">{t('meal.noRecipe')}</option>
              {recipes.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </Select>
          </Field>
        </div>

        <div>
          <span className="mb-1 block text-sm font-semibold text-on-surface-variant">{t('meal.type')}</span>
          <div className="flex flex-wrap gap-2">
            {MEAL_TYPES.map((m) => (
              <Chip key={m} active={type === m} onClick={() => setType(m)}>
                {MEAL_EMOJI[m]} {t('meal.' + m)}
              </Chip>
            ))}
          </div>
        </div>

        <FoodSelector value={foods} onChange={setFoods} />

        <Field label={t('meal.prepNotes')}>
          <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
        </Field>

        <div>
          <span className="mb-1 block text-sm font-semibold text-on-surface-variant">{t('common.photo')}</span>
          <PhotoInput value={photo} onChange={setPhoto} folder="meals" />
        </div>

        {meal && (
          <div className="rounded-2xl bg-surface p-3 ring-1 ring-outline-variant">
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" className="flex-1"
                onClick={() => setTransfer(transfer === 'copy' ? null : 'copy')}>
                <Copy size={15} /> {t('meal.copy')}
              </Button>
              <Button size="sm" variant="secondary" className="flex-1"
                onClick={() => setTransfer(transfer === 'move' ? null : 'move')}>
                <MoveRight size={15} /> {t('meal.move')}
              </Button>
            </div>
            {transfer && (
              <div className="mt-3 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Input type="date" value={transferDate} onChange={(e) => setTransferDate(e.target.value)} />
                  <Select value={transferType} onChange={(e) => setTransferType(e.target.value as MealType)}>
                    {MEAL_TYPES.map((m) => <option key={m} value={m}>{t('meal.' + m)}</option>)}
                  </Select>
                </div>
                <Button
                  size="sm"
                  className="w-full"
                  onClick={async () => {
                    await moveCopy.mutateAsync({
                      meal, date: transferDate, meal_type: transferType, mode: transfer,
                    })
                    toast.show(transfer === 'copy' ? t('meal.copiedOk') : t('meal.movedOk'))
                    onClose()
                  }}
                >
                  {transfer === 'copy' ? t('planner.copyTo') : t('planner.moveTo')}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </Sheet>
  )
}
