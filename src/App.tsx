import { useState } from 'react'
import Home from './pages/Home'
import Viewer from './pages/Viewer'

export default function App() {
  const [image, setImage] = useState<string | null>(null)
  const [depth, setDepth] = useState<string | null>(null)
  return image && depth ? (
    <Viewer image={image} depth={depth} onReset={() => { setImage(null); setDepth(null) }} />
  ) : (
    <Home onGenerated={(img, dep) => { setImage(img); setDepth(dep) }} />
  )
}
