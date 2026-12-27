export async function removeBackground(file: File): Promise<string> {
  const base = import.meta.env.VITE_BACKGROUND_API_URL as string | undefined
  if (!base) throw new Error('Background removal service is not configured.')
  const form = new FormData()
  form.append('file', file)
  const res = await fetch(base, { method: 'POST', body: form })
  if (!res.ok) throw new Error('Background removal failed.')
  const blob = await res.blob()
  return URL.createObjectURL(blob)
}
