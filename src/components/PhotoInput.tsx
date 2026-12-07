import { useRef, useState } from 'react'
import { Camera, Trash2 } from 'lucide-react'
import { uploadImage } from '@/lib/upload'
import { useI18n } from '@/i18n'
import { Button } from './ui'

export function PhotoInput({
  value, onChange, folder, className,
}: {
  value: string | null | undefined
  onChange: (url: string | null) => void
  folder: string
  className?: string
}) {
  const { t } = useI18n()
  const ref = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function pick(file?: File) {
    if (!file) return
    setBusy(true)
    setError(null)
    try {
      onChange(await uploadImage(file, folder))
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={className}>
      <input
        ref={ref}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => void pick(e.target.files?.[0])}
      />
      {value ? (
        <div className="relative overflow-hidden rounded-2xl ring-1 ring-outline-variant">
          <img src={value} alt="" className="h-44 w-full object-cover" />
          <div className="absolute bottom-2 right-2 flex gap-2">
            <Button size="sm" variant="secondary" type="button" onClick={() => ref.current?.click()}>
              {t('common.changePhoto')}
            </Button>
            <Button size="sm" variant="danger" type="button" onClick={() => onChange(null)}>
              <Trash2 size={15} />
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => ref.current?.click()}
          disabled={busy}
          className="flex h-28 w-full flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-outline-variant bg-surface/60 text-sm font-semibold text-on-surface-variant"
        >
          <Camera size={22} />
          {busy ? t('common.uploading') : t('common.addPhoto')}
        </button>
      )}
      {error && <p className="mt-1 text-xs text-error">{error}</p>}
    </div>
  )
}
