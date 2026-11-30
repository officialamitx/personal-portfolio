import { Component, Suspense, useEffect, useMemo } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import LobbyModel from './three/LobbyModel'

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    console.warn('[Scene3D] WebGL scene could not start:', error)
  }
  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

function StaticFallback({ onReady }) {
  useEffect(() => {
    onReady?.()
  }, [onReady])
  return null
}

function ActiveInvalidator({ active }) {
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    if (active) invalidate()
  }, [active, invalidate])
  return null
}

function SceneReady({ onReady }) {
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    onReady?.()
    invalidate()
    const timers = [300, 900, 1800].map((ms) => setTimeout(() => invalidate(), ms))
    return () => timers.forEach(clearTimeout)
  }, [invalidate, onReady])
  return null
}

function Lighting({ quality }) {
  return (
    <>
      <ambientLight intensity={0.5} color="#e9e4d8" />
      <hemisphereLight args={['#e6eef5', '#2a2a20', 0.6]} />
      <directionalLight
        position={[3.2, 4.6, 5.2]}
        intensity={2.5}
        color="#fff2df"
        castShadow={quality === 'high'}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-3.5}
        shadow-camera-right={3.5}
        shadow-camera-top={4}
        shadow-camera-bottom={-1}
        shadow-camera-near={0.5}
        shadow-camera-far={18}
        shadow-bias={-0.0006}
        shadow-normalBias={0.018}
      />
      <directionalLight position={[-4.4, 2.4, 3.4]} intensity={0.55} color="#a9c7e6" />
      <directionalLight position={[-2.6, 3.6, -4.8]} intensity={0.85} color="#dce9ff" />
    </>
  )
}

function CameraRig({ quality }) {
  const camera = useThree((s) => s.camera)
  const size = useThree((s) => s.size)
  const invalidate = useThree((s) => s.invalidate)
  const base = quality === 'high' ? 4.55 : 5.5
  const portrait = size.height > size.width
  const aspect = size.width / Math.max(size.height, 1)
  const narrow = portrait && aspect < 0.62
  const fitDistance = 1.4 / (Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * Math.max(aspect, 0.3))
  const distance = portrait
    ? (narrow ? Math.max(base + 1.65, fitDistance) : base + 1.15)
    : base
  const lookX = portrait ? 0.02 : 0
  const lookY = portrait ? (narrow ? 0.28 : 0.38) : 1.12

  useEffect(() => {
    camera.position.set(0, 1.5, distance)
    camera.lookAt(lookX, lookY, 0)
    invalidate()
  }, [camera, distance, invalidate, lookX, lookY])

  return null
}

function BlobShadow() {
  const texture = useMemo(() => {
    const size = 256
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const ctx = canvas.getContext('2d')
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    gradient.addColorStop(0, 'rgba(0,0,0,0.78)')
    gradient.addColorStop(0.45, 'rgba(0,0,0,0.36)')
    gradient.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]} scale={[4.0, 2.2, 1]} renderOrder={1}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} transparent opacity={0.52} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

export default function Scene3D({
  onReady,
  quality = 'high',
  reducedMotion = false,
  active = true,
}) {
  const isHigh = quality === 'high'

  return (
    <SceneErrorBoundary fallback={<StaticFallback onReady={onReady} />}>
      <Canvas
        className="!absolute !inset-0"
        dpr={isHigh ? [1, 1.25] : [1, 1]}
        shadows={isHigh}
        frameloop={!active ? 'never' : 'demand'}
        camera={{ position: [0, 1.5, isHigh ? 4.55 : 5.5], fov: isHigh ? 38 : 44, near: 0.1, far: 70 }}
        gl={{
          antialias: isHigh,
          alpha: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: false,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.02
          gl.outputColorSpace = THREE.SRGBColorSpace
        }}
        style={{ touchAction: 'pan-y' }}
      >
        <CameraRig quality={quality} />
        <ActiveInvalidator active={active} />
        <Suspense fallback={null}>
          <Lighting quality={quality} />
          <Environment resolution={64} frames={1}>
            <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 5, -7]} scale={[12, 6, 1]} />
            <Lightformer form="rect" intensity={1.6} color="#fff8ee" position={[0, 4.5, 7]} rotation-y={Math.PI} scale={[8, 3, 1]} />
            <Lightformer form="rect" intensity={1.1} color="#e9f1ff" position={[-7, 2.4, -1]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
            <Lightformer form="rect" intensity={0.9} color="#ffe6c4" position={[7, 2, 1]} rotation-y={-Math.PI / 2} scale={[7, 4, 1]} />
            <Lightformer form="rect" intensity={0.6} color="#ffffff" position={[0, 1.4, 6]} rotation-y={Math.PI} scale={[7, 4, 1]} />
            <mesh scale={28}>
              <sphereGeometry args={[1, 20, 20]} />
              <meshBasicMaterial color="#171a16" side={THREE.BackSide} />
            </mesh>
          </Environment>
          <BlobShadow />
          <LobbyModel reducedMotion={reducedMotion} />
          <SceneReady onReady={onReady} />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  )
}