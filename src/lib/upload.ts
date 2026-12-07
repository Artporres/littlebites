import { supabase } from './supabase'

/** Downscales an image in the browser before upload so photos stay small. */
async function shrink(file: File, max = 1280, quality = 0.82): Promise<Blob> {
  if (!file.type.startsWith('image/')) return file
  const bitmap = await createImageBitmap(file).catch(() => null)
  if (!bitmap) return file
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height))
  const w = Math.round(bitmap.width * scale)
  const h = Math.round(bitmap.height * scale)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return file
  ctx.drawImage(bitmap, 0, 0, w, h)
  const blob = await new Promise<Blob | null>((res) =>
    canvas.toBlob(res, 'image/jpeg', quality),
  )
  return blob ?? file
}

export async function uploadImage(file: File, folder: string): Promise<string> {
  const blob = await shrink(file)
  const name = `${folder}/${crypto.randomUUID()}.jpg`
  const { error } = await supabase.storage
    .from('media')
    .upload(name, blob, { contentType: 'image/jpeg', upsert: false })
  if (error) throw error
  const { data } = supabase.storage.from('media').getPublicUrl(name)
  return data.publicUrl
}
