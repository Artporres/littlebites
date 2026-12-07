import { useEffect, useState } from 'react'
import { useSaveRecipe } from '@/data/hooks'
import type { Recipe } from '@/lib/types'
import { RECIPE_CATEGORIES } from '@/lib/constants'
import { useI18n } from '@/i18n'
import { Button, Field, Input, Select, Sheet, Textarea } from './ui'
import { FoodSelector } from './FoodPicker'
import type { PickedFood } from './FoodPicker'
import { PhotoInput } from './PhotoInput'

export function RecipeSheet({
  open, onClose, recipe, onSaved,
}: {
  open: boolean
  onClose: () => void
  recipe?: Recipe | null
  onSaved?: (id: string) => void
}) {
  const { t } = useI18n()
  const save = useSaveRecipe()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [instructions, setInstructions] = useState('')
  const [prep, setPrep] = useState('')
  const [category, setCategory] = useState('other')
  const [notes, setNotes] = useState('')
  const [photo, setPhoto] = useState<string | null>(null)
  const [ingredients, setIngredients] = useState<PickedFood[]>([])

  useEffect(() => {
    if (!open) return
    setName(recipe?.name ?? '')
    setDescription(recipe?.description ?? '')
    setInstructions(recipe?.instructions ?? '')
    setPrep(recipe?.prep_minutes ? String(recipe.prep_minutes) : '')
    setCategory(recipe?.category ?? 'other')
    setNotes(recipe?.notes ?? '')
    setPhoto(recipe?.photo_url ?? null)
    setIngredients(
      (recipe?.recipe_ingredients ?? [])
        .slice()
        .sort((a, b) => a.position - b.position)
        .map((i) => ({ food_id: i.food_id, quantity: i.quantity })),
    )
  }, [open, recipe])

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={recipe ? t('recipe.edit') : t('recipe.add')}
      footer={
        <Button
          className="w-full"
          disabled={save.isPending || !name.trim()}
          onClick={async () => {
            const id = await save.mutateAsync({
              id: recipe?.id,
              name: name.trim(),
              description: description.trim() || null,
              instructions: instructions.trim() || null,
              prep_minutes: prep ? Number(prep) : null,
              category,
              notes: notes.trim() || null,
              photo_url: photo,
              ingredients,
            })
            onSaved?.(id)
            onClose()
          }}
        >
          {save.isPending ? t('common.saving') : t('common.save')}
        </Button>
      }
    >
      <div className="space-y-4">
        <Field label={t('recipe.name')}>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>

        <div>
          <span className="mb-1 block text-sm font-semibold text-on-surface-variant">{t('common.photo')}</span>
          <PhotoInput value={photo} onChange={setPhoto} folder="recipes" />
        </div>

        <Field label={t('recipe.description')}>
          <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label={t('recipe.category')}>
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
              {RECIPE_CATEGORIES.map((c) => <option key={c} value={c}>{t('rcat.' + c)}</option>)}
            </Select>
          </Field>
          <Field label={t('recipe.prepTime')}>
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              value={prep}
              onChange={(e) => setPrep(e.target.value)}
              placeholder={t('recipe.minutes')}
            />
          </Field>
        </div>

        <FoodSelector value={ingredients} onChange={setIngredients} label={t('recipe.ingredients')} />

        <Field label={t('recipe.instructions')}>
          <Textarea value={instructions} onChange={(e) => setInstructions(e.target.value)} rows={5} />
        </Field>

        <Field label={t('recipe.notes')}>
          <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} />
        </Field>
      </div>
    </Sheet>
  )
}
