import { useState } from 'react'
import { estimateDepth } from '../services/depthEstimator'
import { fileToDataURL } from '../services/imageProcessor'

export default function Home({ onGenerated }: { onGenerated: (img: string, dep: string) => void }) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFile = (f: File) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) { setError('Unsupported format'); return }
    if (f.size > 10 * 1024 * 1024) { setError('File too large'); return }
    setError(null); setFile(f)
    const r = new FileReader(); r.onload = () => setPreview(r.result as string); r.readAsDataURL(f)
  }

  const generate = async () => {
    if (!preview) return
    setProcessing(true)
    try {
      const dep = await estimateDepth(preview)
      onGenerated(preview, dep)
    } catch (e) { setError('Processing failed') }
    setProcessing(false)
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white p-6">
      <header className="max-w-4xl mx-auto text-center py-10">
        <h1 className="text-5xl font-black bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">GYROSPACE</h1>
        <p className="mt-3 text-lg text-gray-300">Your Photos. A New Dimension.</p>
      </header>
      <main className="max-w-2xl mx-auto bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
        <div
          onDragOver={e => e.preventDefault()}
          onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f) }}
          className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center"
        >
          <p>Drag & drop an image here</p>
          <input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f) }} className="mt-3" />
        </div>
        {preview && <img src={preview} alt="preview" className="mt-4 max-h-64 mx-auto rounded" />}
        {error && <p className="text-red-400 mt-2">{error}</p>}
        <button onClick={generate} disabled={!preview || processing} className="mt-4 w-full py-3 bg-gradient-to-r from-blue-600 to-violet-600 rounded-xl disabled:opacity-50">
          {processing ? 'Processing...' : 'Generate 3D Experience'}
        </button>
      </main>
    </div>
  )
}
