import { NavLink, useLocation } from 'react-router-dom'
import { CalendarDays, ChefHat, Clock3, Home, Apple } from 'lucide-react'
import { useI18n } from '@/i18n'
import { cn } from './ui'

const tabs = [
  { to: '/', icon: Home, key: 'nav.home', end: true },
  { to: '/foods', icon: Apple, key: 'nav.foods' },
  { to: '/planner', icon: CalendarDays, key: 'nav.planner' },
  { to: '/recipes', icon: ChefHat, key: 'nav.recipes' },
  { to: '/history', icon: Clock3, key: 'nav.history' },
]

export function BottomNav() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-cream-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-lg">
        {tabs.map(({ to, icon: Icon, key, end }) => {
          const active = end ? pathname === to : pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              className={cn(
                'flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-bold transition',
                active ? 'text-brand-500' : 'text-stone-400',
              )}
            >
              <Icon size={21} strokeWidth={active ? 2.4 : 1.9} />
              {t(key)}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}

export function Page({
  title, right, children, subtitle,
}: {
  title: string
  subtitle?: string
  right?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto min-h-full max-w-lg pb-24">
      <header className="safe-top sticky top-0 z-30 bg-cream-50/90 px-4 pb-2 pt-4 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-extrabold tracking-tight text-stone-800">{title}</h1>
            {subtitle && <p className="truncate text-sm text-stone-500">{subtitle}</p>}
          </div>
          {right}
        </div>
      </header>
      <main className="space-y-6 px-4 pt-2">{children}</main>
    </div>
  )
}
