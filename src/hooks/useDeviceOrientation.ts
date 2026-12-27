import { useEffect, useState } from 'react'

export function useDeviceOrientation() {
  const [orientation, setOrientation] = useState({ beta: 0, gamma: 0 })
  const [permission, setPermission] = useState<'unknown' | 'granted' | 'denied'>('unknown')
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    if (typeof DeviceOrientationEvent === 'undefined') { setSupported(false); return }
    const handler = (e: DeviceOrientationEvent) => {
      setOrientation({ beta: e.beta ?? 0, gamma: e.gamma ?? 0 })
    }
    window.addEventListener('deviceorientation', handler)
    return () => window.removeEventListener('deviceorientation', handler)
  }, [])

  const requestPermission = async () => {
    const anyEvent = DeviceOrientationEvent as any
    if (typeof anyEvent.requestPermission === 'function') {
      try {
        const res = await anyEvent.requestPermission()
        setPermission(res === 'granted' ? 'granted' : 'denied')
        return res === 'granted'
      } catch { setPermission('denied'); return false }
    }
    setPermission('granted'); return true
  }

  return { orientation, permission, supported, requestPermission }
}
