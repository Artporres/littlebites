import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, LogOut, Smartphone } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/state/AuthProvider'
import { useBaby, useFamilyId, useFamilyMembers, useUpdateBaby, useUpdateProfile } from '@/data/hooks'
import { useI18n } from '@/i18n'
import type { Lang } from '@/i18n'
import { Button, Card, Chip, Field, Input, SectionTitle } from '@/components/ui'
import { Page } from '@/components/Layout'
import { useToast } from '@/components/Toast'

export function Profile() {
  const { t, lang, setLang } = useI18n()
  const navigate = useNavigate()
  const toast = useToast()
  const qc = useQueryClient()
  const { profile, signOut } = useAuth()
  const familyId = useFamilyId()
  const { data: members = [] } = useFamilyMembers()
  const { data: baby } = useBaby()
  const updateProfile = useUpdateProfile()
  const updateBaby = useUpdateBaby()

  const { data: family } = useQuery({
    queryKey: ['family', familyId],
    enabled: !!familyId,
    queryFn: async () => {
      const { data } = await supabase.from('families').select('*').eq('id', familyId!).single()
      return data as { id: string; name: string } | null
    },
  })

  const [name, setName] = useState('')
  const [familyName, setFamilyName] = useState('')
  const [babyName, setBabyName] = useState('')
  const [birthDate, setBirthDate] = useState('')

  useEffect(() => { setName(profile?.display_name ?? '') }, [profile])
  useEffect(() => { setFamilyName(family?.name ?? '') }, [family])
  useEffect(() => {
    setBabyName(baby?.name ?? '')
    setBirthDate(baby?.birth_date ?? '')
  }, [baby])

  async function saveAll() {
    if (profile) {
      await updateProfile.mutateAsync({ id: profile.id, display_name: name.trim(), locale: lang })
    }
    if (baby) {
      await updateBaby.mutateAsync({
        id: baby.id, name: babyName.trim() || 'Baby', birth_date: birthDate || null,
      })
    }
    if (family && familyName.trim() && familyName !== family.name) {
      await supabase.from('families').update({ name: familyName.trim() }).eq('id', family.id)
      qc.invalidateQueries({ queryKey: ['family'] })
    }
    toast.show(t('profile.saved'))
  }

  return (
    <Page
      title={t('profile.title')}
      right={
        <button onClick={() => navigate(-1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-on-surface-variant ring-1 ring-outline-variant">
          <ArrowLeft size={18} />
        </button>
      }
    >
      <Card className="space-y-4 p-4">
        <Field label={t('profile.displayName')}>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <div>
          <span className="mb-1 block text-sm font-semibold text-on-surface-variant">{t('profile.language')}</span>
          <div className="flex gap-2">
            {(['es', 'en'] as Lang[]).map((l) => (
              <Chip key={l} active={lang === l} onClick={() => setLang(l)}>
                {l === 'es' ? t('profile.spanish') : t('profile.english')}
              </Chip>
            ))}
          </div>
        </div>
        <p className="text-xs text-on-surface-variant">{profile?.email}</p>
      </Card>

      <section>
        <SectionTitle>{t('profile.baby')}</SectionTitle>
        <Card className="space-y-4 p-4">
          <Field label={t('profile.babyName')}>
            <Input value={babyName} onChange={(e) => setBabyName(e.target.value)} />
          </Field>
          <Field label={t('profile.birthDate')}>
            <Input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
          </Field>
        </Card>
      </section>

      <section>
        <SectionTitle>{t('profile.family')}</SectionTitle>
        <Card className="space-y-4 p-4">
          <Field label={t('profile.familyName')}>
            <Input value={familyName} onChange={(e) => setFamilyName(e.target.value)} />
          </Field>
          <div>
            <span className="mb-1.5 block text-sm font-semibold text-on-surface-variant">{t('profile.members')}</span>
            <ul className="space-y-1.5">
              {members.map((m) => (
                <li key={m.id} className="flex items-center gap-2.5 rounded-xl bg-surface-variant px-3 py-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-on-primary">
                    {(m.display_name || '?').charAt(0).toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-on-surface">{m.display_name}</span>
                    <span className="block truncate text-[11px] text-on-surface-variant">{m.email}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </section>

      <Button className="w-full" onClick={() => void saveAll()}>{t('common.save')}</Button>

      <Card className="flex gap-3 p-4">
        <Smartphone size={20} className="shrink-0 text-primary-container0" />
        <div>
          <p className="text-sm font-bold text-on-surface">{t('profile.installTitle')}</p>
          <p className="text-xs text-on-surface-variant">{t('profile.installBody')}</p>
        </div>
      </Card>

      <Button variant="danger" className="w-full" onClick={() => void signOut()}>
        <LogOut size={16} /> {t('auth.signOut')}
      </Button>
    </Page>
  )
}
