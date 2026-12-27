import { Canvas } from '@react-three/fiber'
import { OrbitControls, useTexture } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Plane({ image, depth, intensity, offset }: { image: string; depth: string; intensity: number; offset: { x: number; y: number } }) {
  const [colorMap, depthMap] = useTexture([image, depth])
  const mesh = useRef<THREE.Mesh>(null)
  return (
    <mesh ref={mesh} position={[offset.x * 0.5, offset.y * 0.5, 0]} rotation={[offset.y * 0.15, -offset.x * 0.15, 0]}>
      <planeGeometry args={[4, 4, 128, 128]} />
      <meshStandardMaterial map={colorMap} displacementMap={depthMap} displacementScale={intensity} />
    </mesh>
  )
}

export default function DepthViewer({ image, depth, intensity, offset }: { image: string; depth: string; intensity: number; offset: { x: number; y: number } }) {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 2, 2]} intensity={0.6} />
        <Plane image={image} depth={depth} intensity={intensity} offset={offset} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  )
}
