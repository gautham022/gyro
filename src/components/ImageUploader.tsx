import { useState } from 'react'

const accepts = 'image/jpeg,image/png,image/webp'
const maxSize = 10 * 1024 * 1024

export default function ImageUploader({ onFile }: { onFile: (dataUrl: string, file: File) => void }) {
  const [dragging, setDragging] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [name, setName] = useState<string | null>(null)

  const handle = (file: File) => {
    if (!accepts.split(',').includes(file.type)) { setError('Unsupported file type. Use JPG, PNG, or WebP.'); return }
    if (file.size > maxSize) { setError('File too large. Max 10 MB.'); return }
    setError(null); setName(file.name)
    const r = new FileReader()
    r.onload = () => { const d = r.result as string; setPreview(d); onFile(d, file) }
    r.readAsDataURL(file)
  }

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files?.[0]; if (f) handle(f) }}
      role="button"
      tabIndex={0}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.getElementById('gyro-input')?.click() } }}
      onClick={() => document.getElementById('gyro-input')?.click()}
      className={`group relative flex flex-col items-center justify-center rounded-2xl border px-6 py-12 text-center transition ${dragging ? 'border-primary/60 bg-primary/5' : 'border-white/15 hover:border-white/25'}`}
    >
      <input id="gyro-input" type="file" accept={accepts} className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) handle(f) }} />
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-primary">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 16V4m0 0L8 8m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" /></svg>
      </div>
      <p className="text-sm font-medium text-white/90">{dragging ? 'Drop to load your image' : 'Drag & drop an image here'}</p>
      <p className="mt-1 text-xs text-[#8b98ad]">or click to browse — JPG, PNG, WebP up to 10 MB</p>
      {preview && <img src={preview} alt="Upload preview" className="mt-4 max-h-40 rounded-lg object-contain" />}
      {name && <p className="mt-2 truncate text-xs text-white/60">{name}</p>}
      {error && <p className="mt-2 text-xs text-[#ff7a7a]">{error}</p>}
    </div>
  )
}
