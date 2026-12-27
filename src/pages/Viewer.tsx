import { useState } from 'react'
import { useDeviceOrientation } from '../hooks/useDeviceOrientation'
import { useMouseParallax } from '../hooks/useMouseParallax'
import DepthViewer from '../components/DepthViewer'

export default function Viewer({ image, depth, onReset }: { image: string; depth: string; onReset: () => void }) {
  const { orientation, requestPermission, permission, supported } = useDeviceOrientation()
  const [motionEnabled, setMotionEnabled] = useState(false)
  const [sensitivity, setSensitivity] = useState(1)
  const [intensity, setIntensity] = useState(0.6)
  const [mouseEnabled, setMouseEnabled] = useState(true)
  const mouse = useMouseParallax(mouseEnabled && !motionEnabled)

  const beta = motionEnabled ? (orientation.beta - 45) / 45 : 0
  const gamma = motionEnabled ? orientation.gamma / 45 : 0
  const ox = motionEnabled ? Math.max(-1, Math.min(1, gamma * sensitivity)) : mouse.x * sensitivity
  const oy = motionEnabled ? Math.max(-1, Math.min(1, beta * sensitivity)) : -mouse.y * sensitivity

  const enableMotion = async () => {
    const ok = await requestPermission()
    if (ok) setMotionEnabled(true)
  }

  return (
    <div className="min-h-screen bg-[#050816] p-4">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">GYROSPACE</h1>
        <button onClick={onReset} className="px-3 py-1 bg-violet-600 rounded">Back</button>
      </div>
      <div className="h-[60vh] rounded-xl overflow-hidden border border-white/10">
        <DepthViewer image={image} depth={depth} intensity={intensity} offset={{ x: ox, y: oy }} />
      </div>
      <div className="mt-4 grid gap-3 max-w-md">
        <button onClick={enableMotion} className="px-4 py-2 bg-blue-600 rounded disabled:opacity-50" disabled={!supported}>
          {motionEnabled ? 'Motion Enabled' : 'Enable Motion'}
        </button>
        <button onClick={() => setMotionEnabled(false)} className="px-4 py-2 bg-gray-700 rounded">Reset View</button>
        <label className="text-sm">Sensitivity
          <input type="range" min="0.1" max="2" step="0.1" value={sensitivity} onChange={e => setSensitivity(+e.target.value)} className="w-full" />
        </label>
        <label className="text-sm">Depth Intensity
          <input type="range" min="0" max="2" step="0.1" value={intensity} onChange={e => setIntensity(+e.target.value)} className="w-full" />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={mouseEnabled} onChange={e => setMouseEnabled(e.target.checked)} /> Mouse controls
        </label>
        {permission === 'denied' && <p className="text-red-400 text-sm">Motion permission denied.</p>}
      </div>
    </div>
  )
}
