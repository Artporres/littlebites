import { useState } from 'react'
import { useAuth } from '@/state/AuthProvider'
import { useI18n } from '@/i18n'
import { Button, Card, Field, Input } from '@/components/ui'

export function Login() {
  const { t, lang, setLang } = useI18n()
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState<'in' | 'up'>('in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setInfo(null)
    setBusy(true)
    try {
      if (mode === 'in') {
        await signIn(email.trim(), password)
      } else {
        const { needsConfirm } = await signUp(email.trim(), password, name.trim())
        if (needsConfirm) {
          setInfo(t('auth.checkEmail'))
          setMode('in')
        }
      }
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-full max-w-sm flex-col justify-center gap-5 p-6">
      <div className="flex justify-end">
        <button
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          className="rounded-full bg-white px-3 py-1 text-xs font-bold text-stone-500 ring-1 ring-cream-200"
        >
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
      </div>

      <div className="text-center">
        <div className="mx-auto mb-3 h-16 w-16">
          <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" className="h-16 w-16" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-800">{t('app.name')}</h1>
        <p className="mt-1 text-sm text-stone-500">{t('app.tagline')}</p>
      </div>

      <Card className="p-5">
        <form onSubmit={submit} className="space-y-3">
          {mode === 'up' && (
            <Field label={t('auth.name')}>
              <Input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
            </Field>
          )}
          <Field label={t('auth.email')}>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              autoComplete="email" required />
          </Field>
          <Field label={t('auth.password')} hint={mode === 'up' ? t('auth.minPassword') : undefined}>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'in' ? 'current-password' : 'new-password'} required minLength={6} />
          </Field>

          {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
          {info && <p className="rounded-xl bg-brand-50 px-3 py-2 text-sm text-brand-700">{info}</p>}

          <Button type="submit" className="w-full" disabled={busy}>
            {mode === 'in' ? t('auth.signIn') : t('auth.signUp')}
          </Button>
        </form>

        <button
          onClick={() => { setMode(mode === 'in' ? 'up' : 'in'); setError(null) }}
          className="mt-3 w-full text-center text-sm font-semibold text-brand-600"
        >
          {mode === 'in' ? t('auth.noAccount') : t('auth.haveAccount')}
        </button>
      </Card>

      <p className="px-4 text-center text-xs text-stone-400">{t('auth.intro')}</p>
    </div>
  )
}
