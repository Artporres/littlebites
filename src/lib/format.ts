import { differenceInMonths, format, parseISO, isToday, isTomorrow, isYesterday } from 'date-fns'
import { es, enUS } from 'date-fns/locale'

export const locales = { es, en: enUS }

export function toISODate(d: Date): string {
  return format(d, 'yyyy-MM-dd')
}

export function fromISODate(s: string): Date {
  return parseISO(s + 'T00:00:00')
}

export function fmtDate(s: string, lang: string, pattern = 'd MMM yyyy'): string {
  if (!s) return ''
  const d = s.length === 10 ? fromISODate(s) : parseISO(s)
  return format(d, pattern, { locale: lang === 'es' ? es : enUS })
}

export function fmtDayLabel(
  s: string,
  lang: string,
  t: (k: string) => string,
): string {
  const d = fromISODate(s)
  if (isToday(d)) return t('common.today')
  if (isTomorrow(d)) return t('common.tomorrow')
  if (isYesterday(d)) return t('common.yesterday')
  return format(d, 'EEEE d MMM', { locale: lang === 'es' ? es : enUS })
}

/** Whole months since a birth date, or null when it has not been filled in. */
export function ageInMonths(birthDate: string | null | undefined): number | null {
  if (!birthDate) return null
  const months = differenceInMonths(new Date(), fromISODate(birthDate))
  return months >= 0 ? months : null
}
