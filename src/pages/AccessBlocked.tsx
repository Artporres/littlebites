import { LockKeyhole, LogOut, RefreshCw } from 'lucide-react'
import { useAuth } from '@/state/AuthProvider'
import { useI18n } from '@/i18n'
import { Button, Card } from '@/components/ui'

/** Shown when the account is signed in but has no profile in the family. */
export function AccessBlocked() {
  const { t, lang, setLang } = useI18n()
  const { profileError, signOut, refreshProfile } = useAuth()
  const closed = /family_closed/.test(profileError ?? '')

  return (
    <div className="mx-auto flex min-h-full max-w-sm flex-col justify-center gap-5 p-6">
      <div className="flex justify-end">
        <button
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          className="rounded-full bg-surface px-3 py-1 text-xs font-bold text-on-surface-variant ring-1 ring-outline-variant"
        >
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
      </div>

      <Card className="space-y-4 p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-variant text-on-surface-variant">
          <LockKeyhole size={22} />
        </div>
        <h1 className="font-display text-title text-on-surface">
          {closed ? t('blocked.closedTitle') : t('blocked.errorTitle')}
        </h1>
        <p className="text-sm text-on-surface-variant">
          {closed ? t('blocked.closedBody') : t('blocked.errorBody')}
        </p>

        <div className="flex flex-col gap-2">
          {!closed && (
            <Button onClick={() => void refreshProfile()}>
              <RefreshCw size={16} /> {t('common.retry')}
            </Button>
          )}
          <Button variant="secondary" onClick={() => void signOut()}>
            <LogOut size={16} /> {t('auth.signOut')}
          </Button>
        </div>
      </Card>
    </div>
  )
}
