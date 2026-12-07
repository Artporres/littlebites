import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addDays, startOfWeek } from 'date-fns'
import { Apple, CalendarPlus, ChefHat, Plus, ShoppingBasket, UserRound, Utensils } from 'lucide-react'
import { useBaby, useFoods, useMeals } from '@/data/hooks'
import { useAuth } from '@/state/AuthProvider'
import { useI18n } from '@/i18n'
import { fmtDayLabel, toISODate } from '@/lib/format'
import { MEAL_EMOJI, MEAL_TYPES } from '@/lib/constants'
import type { Meal, MealType } from '@/lib/types'
import { Button, Card, SectionTitle, Spinner, cn } from '@/components/ui'
import { Page } from '@/components/Layout'
import { MealCard } from '@/components/MealCard'
import { MealSheet } from '@/components/MealSheet'
import { CompleteMealSheet } from '@/components/CompleteMealSheet'
import { ShoppingSheet } from '@/components/ShoppingSheet'

function Stat({ value, label, tone = 'default' }: { value: number; label: string; tone?: 'default' | 'brand' | 'peach' }) {
  return (
    <Card className={cn('p-3',
      tone === 'brand' && 'bg-brand-50 ring-brand-200',
      tone === 'peach' && 'bg-peach-100 ring-peach-300')}>
      <div className="text-2xl font-extrabold tabular-nums text-stone-800">{value}</div>
      <div className="mt-0.5 text-[11px] font-semibold leading-tight text-stone-500">{label}</div>
    </Card>
  )
}

export function Home() {
  const { t, lang } = useI18n()
  const navigate = useNavigate()
  const { profile } = useAuth()
  const { data: baby } = useBaby()
  const { data: foods = [], isLoading: foodsLoading } = useFoods()

  const today = toISODate(new Date())
  const weekStart = toISODate(startOfWeek(new Date(), { weekStartsOn: 1 }))
  const horizon = toISODate(addDays(new Date(), 7))
  const { data: meals = [], isLoading } = useMeals(weekStart, horizon)

  const [sheet, setSheet] = useState<null | { meal?: Meal; type?: MealType }>(null)
  const [completing, setCompleting] = useState<Meal | null>(null)
  const [shopping, setShopping] = useState(false)

  const todays = useMemo(
    () => meals.filter((m) => m.date === today),
    [meals, today],
  )

  const upcoming = useMemo(
    () => meals.filter((m) => m.date > today && m.status === 'planned').slice(0, 5),
    [meals, today],
  )

  const stats = useMemo(() => {
    const introduced = foods.filter((f) => f.status !== 'not_introduced').length
    return {
      introduced,
      pending: foods.length - introduced,
      tolerated: foods.filter((f) => f.status === 'well_tolerated').length,
      mealsWeek: meals.filter((m) => m.status === 'completed' && m.date >= weekStart && m.date <= today).length,
      newFoods: foods.filter((f) => f.first_introduced_at && f.first_introduced_at >= weekStart).length,
    }
  }, [foods, meals, weekStart, today])

  const actions = [
    { icon: Utensils, label: t('home.logMeal'), onClick: () => setSheet({ type: 'lunch' }) },
    { icon: Apple, label: t('home.newFood'), onClick: () => navigate('/foods?new=1') },
    { icon: ChefHat, label: t('home.newRecipe'), onClick: () => navigate('/recipes?new=1') },
    { icon: ShoppingBasket, label: t('home.shoppingList'), onClick: () => setShopping(true) },
    { icon: CalendarPlus, label: t('home.planMeal'), onClick: () => navigate('/planner') },
  ]

  return (
    <Page
      title={t('home.hello', { name: profile?.display_name || '' })}
      subtitle={baby?.name ? `${baby.name} · ${fmtDayLabel(today, lang, t)}` : fmtDayLabel(today, lang, t)}
      right={
        <button
          onClick={() => navigate('/profile')}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-stone-500 ring-1 ring-cream-200"
        >
          <UserRound size={19} />
        </button>
      }
    >
      <section>
        <SectionTitle>{t('home.todaysMeals')}</SectionTitle>
        {isLoading ? (
          <Spinner />
        ) : (
          <div className="space-y-2.5">
            {MEAL_TYPES.map((type) => {
              const forType = todays.filter((m) => m.meal_type === type)
              if (forType.length === 0) {
                return (
                  <button
                    key={type}
                    onClick={() => setSheet({ type })}
                    className="flex w-full items-center gap-3 rounded-2xl border-2 border-dashed border-cream-200 bg-white/50 px-3 py-3 text-left"
                  >
                    <span className="text-lg">{MEAL_EMOJI[type]}</span>
                    <span className="flex-1 text-sm font-semibold text-stone-400">{t('meal.' + type)}</span>
                    <Plus size={18} className="text-stone-300" />
                  </button>
                )
              }
              return forType.map((m) => (
                <MealCard
                  key={m.id}
                  meal={m}
                  onComplete={setCompleting}
                  onEdit={(meal) => setSheet({ meal })}
                />
              ))
            })}
          </div>
        )}
      </section>

      <section>
        <SectionTitle>{t('home.overview')}</SectionTitle>
        {foodsLoading ? <Spinner /> : (
          <div className="grid grid-cols-3 gap-2">
            <Stat value={stats.introduced} label={t('home.foodsIntroduced')} tone="brand" />
            <Stat value={stats.pending} label={t('home.foodsPending')} />
            <Stat value={stats.tolerated} label={t('home.wellTolerated')} tone="brand" />
            <Stat value={stats.mealsWeek} label={t('home.mealsThisWeek')} tone="peach" />
            <Stat value={stats.newFoods} label={t('home.newFoodsThisWeek')} tone="peach" />
            <Card className="flex items-center justify-center p-3">
              <button onClick={() => navigate('/foods')} className="text-xs font-bold text-brand-600">
                {t('common.viewAll')}
              </button>
            </Card>
          </div>
        )}
      </section>

      <section>
        <SectionTitle>{t('home.upcoming')}</SectionTitle>
        {upcoming.length === 0 ? (
          <Card className="px-4 py-5 text-center text-sm text-stone-400">{t('home.noUpcoming')}</Card>
        ) : (
          <div className="space-y-2.5">
            {upcoming.map((m) => (
              <MealCard
                key={m.id}
                meal={m}
                showDate={fmtDayLabel(m.date, lang, t)}
                onEdit={(meal) => setSheet({ meal })}
              />
            ))}
          </div>
        )}
      </section>

      <section>
        <SectionTitle>{t('home.quickActions')}</SectionTitle>
        <div className="grid grid-cols-2 gap-2">
          {actions.map(({ icon: Icon, label, onClick }) => (
            <Button key={label} variant="secondary" className="justify-start" onClick={onClick}>
              <Icon size={17} className="text-brand-500" />
              <span className="truncate">{label}</span>
            </Button>
          ))}
        </div>
      </section>

      <MealSheet
        open={!!sheet}
        onClose={() => setSheet(null)}
        meal={sheet?.meal}
        defaultDate={sheet?.meal?.date ?? today}
        defaultType={sheet?.type}
      />
      <CompleteMealSheet open={!!completing} onClose={() => setCompleting(null)} meal={completing} />
      <ShoppingSheet open={shopping} onClose={() => setShopping(false)} />
    </Page>
  )
}
