import { useState, useRef } from 'react'
import { useDeviceOrientation } from '../hooks/useDeviceOrientation'
import { useMouseParallax } from '../hooks/useMouseParallax'
import DepthViewer from '../components/DepthViewer'

export default function Viewer({ image, depth, onReset }: { image: string; depth: string; onReset: () => void }) {
  const { orientation, requestPermission, permission, supported } = useDeviceOrientation()
  const [motion, setMotion] = useState(false)
  const [sensitivity, setSensitivity] = useState(1)
  const [intensity, setIntensity] = useState(0.6)
  const [mouseEnabled, setMouseEnabled] = useState(true)
  const [showOriginal, setShowOriginal] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const mouse = useMouseParallax(mouseEnabled && !motion)

  const beta = motion ? (orientation.beta - 45) / 45 : 0
  const gamma = motion ? orientation.gamma / 45 : 0
  const x = motion ? Math.max(-1, Math.min(1, gamma * sensitivity)) : mouse.x * sensitivity
  const y = motion ? Math.max(-1, Math.min(1, beta * sensitivity)) : -mouse.y * sensitivity

  const enableMotion = async () => {
    const ok = await requestPermission()
    setMotion(ok)
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) ref.current?.requestFullscreen?.()
    else document.exitFullscreen?.()
  }

  return (
    <div className="min-h-screen bg-[#05070f] px-4 py-5">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button onClick={onReset} className="text-sm text-[#8b98ad] transition hover:text-white">← Back</button>
          <div className="flex items-center gap-2 text-xs text-[#8b98ad]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> depth map ready
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleFullscreen} className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 hover:border-white/30">Fullscreen</button>
            <button onClick={() => setShowOriginal(true)} className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 hover:border-white/30">Original</button>
          </div>
        </div>

        <div ref={ref} className="mt-4 h-[60vh] overflow-hidden rounded-2xl border border-white/10">
          <DepthViewer image={image} depth={depth} intensity={intensity} offset={{ x, y }} />
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1.4fr_1fr]">
          <div className="glass rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button onClick={enableMotion} disabled={!supported} className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#05070f] disabled:opacity-50">
                  {motion ? 'Motion enabled' : 'Enable motion'}
                </button>
                <button onClick={() => setMotion(false)} className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 hover:border-white/30">Reset view</button>
              </div>
              <span className="text-xs text-[#8b98ad]">
                {motion ? 'Tilt your phone' : permission === 'denied' ? 'Permission denied — use mouse or touch' : 'Mouse or touch controls'}
              </span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block text-xs text-[#8b98ad]">Sensitivity
                <input type="range" min="0.2" max="2" step="0.1" value={sensitivity} onChange={e => setSensitivity(+e.target.value)} className="mt-2 w-full accent-[#4f8cff]" />
              </label>
              <label className="block text-xs text-[#8b98ad]">Depth intensity
                <input type="range" min="0" max="2" step="0.1" value={intensity} onChange={e => setIntensity(+e.target.value)} className="mt-2 w-full accent-[#4f8cff]" />
              </label>
            </div>
            <label className="mt-4 flex items-center gap-2 text-xs text-[#8b98ad]">
              <input type="checkbox" checked={mouseEnabled} onChange={e => setMouseEnabled(e.target.checked)} /> Enable mouse / touch controls
            </label>
          </div>
          <div className="glass rounded-2xl p-5">
            <p className="label">Controls</p>
            <ul className="mt-3 space-y-2 text-sm text-[#8b98ad]">
              <li>Tilt left/right to pan horizontally</li>
              <li>Tilt forward/back to pan vertically</li>
              <li>Return to neutral for the original view</li>
            </ul>
          </div>
        </div>
      </div>

      {showOriginal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur" onClick={() => setShowOriginal(false)}>
          <img src={image} alt="Original upload" className="max-h-[85vh] max-w-full rounded-lg" />
        </div>
      )}
    </div>
  )
}
