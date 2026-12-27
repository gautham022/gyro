import { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ImageUploader from '../components/ImageUploader'
import { estimateDepth } from '../services/depthEstimator'
import { removeBackgroundLocal } from '../services/modnet'

type Source = { dataUrl: string; file: File }

export default function Home({ onGenerated }: { onGenerated: (img: string, dep: string) => void }) {
  const [source, setSource] = useState<Source | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const wait = (ms: number) => new Promise(r => setTimeout(r, ms))

  const processImage = async (dataUrl: string) => {
    setStatus('Building depth map…')
    await wait(200)
    const depth = await estimateDepth(dataUrl)
    setStatus('Preparing 3D surface…')
    await wait(200)
    onGenerated(dataUrl, depth)
  }

  const handleFile = (dataUrl: string, file: File) => {
    setError(null)
    setSource({ dataUrl, file })
    setStatus(null)
  }

  const generate = async () => {
    if (!source) return
    setBusy(true); setError(null)
    try { await processImage(source.dataUrl) }
    catch { setError('Could not process this image. Try another file.') }
    finally { setBusy(false); setStatus(null) }
  }

  const stripBackground = async () => {
    if (!source) return
    setBusy(true); setError(null); setStatus('Removing background…')
    try {
      const { removeBackgroundLocal } = await import('../services/modnet')
      const removed = await removeBackgroundLocal(source.dataUrl)
      await wait(200)
      await processImage(removed)
    } catch {
      setError('Background removal needs WebGPU and a compatible browser.')
      setBusy(false); setStatus(null)
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      <section id="experience" className="mx-auto max-w-7xl px-5 pb-20">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b0f1a]/70 backdrop-blur">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-8 sm:p-12">
              <p className="label">Workspace</p>
              <h2 className="mt-3 font-display text-3xl font-semibold">Upload your image</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#8b98ad]">
                Add a photo, optionally remove its background, then generate the 3D experience. Your file stays in this browser.
              </p>
              <div className="mt-6 space-y-2 text-sm text-[#8b98ad]">
                <p className="flex gap-2"><span className="text-[#a1a7b0]">01</span> Choose JPG, PNG or WebP (max 10 MB).</p>
                <p className="flex gap-2"><span className="text-[#a1a7b0]">02</span> Optionally remove the background locally with MODNet (WebGPU).</p>
                <p className="flex gap-2"><span className="text-[#a1a7b0]">03</span> Generate and explore with gyroscope or mouse.</p>
              </div>
            </div>
            <div className="border-t border-white/10 p-8 sm:p-12 lg:border-l lg:border-t-0">
              <ImageUploader onFile={handleFile} />
              {source && (
                <div className="mt-3 flex flex-col gap-2">
                  <button onClick={generate} disabled={busy} className="btn-primary w-full disabled:opacity-50">
                    {busy ? 'Processing…' : 'Generate 3D Experience'}
                  </button>
                  <button onClick={stripBackground} disabled={busy} className="btn-ghost w-full disabled:opacity-50">
                    Remove background first
                  </button>
                </div>
              )}
              {busy && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-[#8b98ad]"><span>{status}</span></div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full w-1/3 animate-pulse-soft rounded-full bg-[#a1a7b0]" /></div>
                </div>
              )}
              {error && <p className="mt-3 text-xs text-[#ff7a7a]">{error}</p>}
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="border-y border-white/10 bg-[#070a12]">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <p className="label">How it works</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold">Depth, not just a flat image.</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              ['01', 'Estimate depth', 'A grayscale depth map is produced from the image, assigning relative distance to each region.'],
              ['02', 'Build the surface', 'The map displaces a 3D plane so near and far areas sit at different depths.'],
              ['03', 'Explore it', 'Gyroscope or mouse parallax moves the camera; reset returns to the neutral view.'],
            ].map(([n, t, d]) => (
              <div key={n} className="rounded-2xl border border-white/10 p-6">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#a1a7b0]">{n}</span>
                <h3 className="mt-4 font-display text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8b98ad]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="privacy" className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold">Privacy by design</h2>
            <p className="mt-2 max-w-xl text-sm text-[#8b98ad]">By default, images are processed locally in your browser and never leave your device. No account is required.</p>
          </div>
          <button onClick={() => document.getElementById('experience')?.scrollIntoView()} className="btn-primary">Start now</button>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-xs text-[#8b98ad]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <span>© {new Date().getFullYear()} GYROSPACE</span>
          <span>Your photos. A new dimension.</span>
        </div>
      </footer>
    </div>
  )
}
