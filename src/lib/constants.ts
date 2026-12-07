import type { FoodCategory, FoodStatus, MealType } from './types'

export const FOOD_CATEGORIES: FoodCategory[] = [
  'fruits', 'vegetables', 'grains', 'meat', 'fish', 'eggs', 'legumes', 'dairy', 'other',
]

export const CATEGORY_EMOJI: Record<FoodCategory, string> = {
  fruits: '🍎', vegetables: '🥕', grains: '🌾', meat: '🍗',
  fish: '🐟', eggs: '🥚', legumes: '🫘', dairy: '🧀', other: '🥄',
}

export const FOOD_STATUSES: FoodStatus[] = [
  'not_introduced', 'introduced', 'well_tolerated', 'needs_review',
]

export const STATUS_CLASS: Record<FoodStatus, string> = {
  not_introduced: 'bg-stone-100 text-stone-600 ring-stone-200',
  introduced: 'bg-sky-50 text-sky-700 ring-sky-200',
  well_tolerated: 'bg-green-50 text-green-700 ring-green-200',
  needs_review: 'bg-amber-50 text-amber-700 ring-amber-200',
}

export const STATUS_DOT: Record<FoodStatus, string> = {
  not_introduced: 'bg-stone-300',
  introduced: 'bg-sky-400',
  well_tolerated: 'bg-green-500',
  needs_review: 'bg-amber-400',
}

export const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'snack', 'dinner']

export const MEAL_EMOJI: Record<MealType, string> = {
  breakfast: '🌅', lunch: '🍽️', snack: '🍏', dinner: '🌙',
}

export const NUTRITION_TAGS = [
  'iron', 'protein', 'calcium', 'fiber', 'vitamin_c', 'vitamin_a',
  'omega3', 'healthy_fats', 'potassium', 'gluten', 'common_allergen', 'choking_risk',
]

export const RECIPE_CATEGORIES = [
  'breakfast', 'lunch', 'dinner', 'snack', 'puree', 'finger_food', 'other',
]

export const TEXTURES = ['puree', 'mashed', 'soft_pieces', 'finger_food', 'grated', 'liquid']

export const PREPARATIONS = ['steamed', 'boiled', 'roasted', 'baked', 'grilled', 'raw', 'blended']

export const SYMPTOMS = [
  'rash', 'hives', 'vomiting', 'diarrhea', 'gas', 'irritability',
  'swelling', 'cough', 'refusal', 'other',
]

export const SEVERITIES = ['mild', 'moderate', 'strong']
