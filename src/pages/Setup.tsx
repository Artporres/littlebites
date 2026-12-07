import { useI18n } from '@/i18n'
import { Card } from '@/components/ui'

export function Setup() {
  const { t, lang, setLang } = useI18n()
  return (
    <div className="mx-auto flex min-h-full max-w-lg flex-col justify-center gap-4 p-6">
      <div className="flex justify-end">
        <button
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          className="rounded-full bg-white px-3 py-1 text-xs font-bold text-stone-500 ring-1 ring-cream-200"
        >
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
      </div>
      <Card className="space-y-3 p-5">
        <h1 className="text-xl font-extrabold text-stone-800">{t('setup.title')}</h1>
        <p className="text-sm text-stone-600">{t('setup.sql')}</p>
        <p className="text-sm text-stone-600">{t('setup.body')}</p>
        <pre className="overflow-x-auto rounded-xl bg-stone-800 p-3 text-xs text-stone-100">
{`VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...`}
        </pre>
      </Card>
    </div>
  )
}
