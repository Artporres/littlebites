import { useI18n } from '@/i18n'
import { Card } from '@/components/ui'

export function Setup() {
  const { t, lang, setLang } = useI18n()
  return (
    <div className="mx-auto flex min-h-full max-w-lg flex-col justify-center gap-4 p-6">
      <div className="flex justify-end">
        <button
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          className="rounded-full bg-surface px-3 py-1 text-xs font-bold text-on-surface-variant ring-1 ring-outline-variant"
        >
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
      </div>
      <Card className="space-y-3 p-5">
        <h1 className="font-display text-headline text-on-surface">{t('setup.title')}</h1>
        <p className="text-sm text-on-surface-variant">{t('setup.sql')}</p>
        <p className="text-sm text-on-surface-variant">{t('setup.body')}</p>
        <pre className="overflow-x-auto rounded-xl bg-on-surface p-3 text-xs text-background">
{`VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...`}
        </pre>
      </Card>
    </div>
  )
}
