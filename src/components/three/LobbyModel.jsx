import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

const MODEL_URL = '/models/platinum-soulmeister.glb'
const BASE_SCALE = 0.84
const START_YAW = -0.12
const DRAG_SENSITIVITY = 0.0072

const MATERIAL_GRADES = [
  ['Forged_Soullight', { metalness: 1, roughness: 0.26, envMapIntensity: 1.1 }],
  ['Mini14', { metalness: 0.72, roughness: 0.3, envMapIntensity: 0.9 }],
  ['Backpack', { metalness: 0.2, roughness: 0.5, envMapIntensity: 0.6 }],
  ['PS_1', { metalness: 0, roughness: 0.6, envMapIntensity: 0.35 }],
  ['PS_2', { metalness: 0, roughness: 0.7, envMapIntensity: 0.3 }],
  ['PS_3', { metalness: 0, roughness: 0.15, envMapIntensity: 0.5 }],
  ['PS_4', { metalness: 0, roughness: 0.5, envMapIntensity: 0.3 }],
  ['PS_5', { metalness: 0.22, roughness: 0.4, envMapIntensity: 0.6 }],
  ['PS_6', { metalness: 0, roughness: 0.72, envMapIntensity: 0.3 }],
  ['PS_7', { metalness: 0.05, roughness: 0.7, envMapIntensity: 0.3 }],
  ['PS_8', { metalness: 0.04, roughness: 0.78, envMapIntensity: 0.3 }],
]

export default function LobbyModel({ reducedMotion = false }) {
  const { scene } = useGLTF(MODEL_URL)
  const gl = useThree((state) => state.gl)
  const invalidate = useThree((state) => state.invalidate)
  const spin = useRef(null)
  const group = useRef(null)
  const intro = useRef(reducedMotion ? 1 : 0)
  const drag = useRef({
    current: START_YAW,
    target: START_YAW,
    velocity: 0,
    active: false,
    pointerId: null,
    lastX: 0,
    lastT: 0,
  })

  useMemo(() => {
    scene.traverse((object) => {
      if (!object.isMesh) return
      object.castShadow = true
      object.receiveShadow = true
      const materials = Array.isArray(object.material) ? object.material : [object.material]
      materials.forEach((material) => {
        if (!material) return
        if (material.userData.lobbyGrade) return
        material.userData.lobbyGrade = true
        const grade = MATERIAL_GRADES.find(([name]) => material.name.includes(name))?.[1]
        if (!grade) return
        material.metalness = grade.metalness
        material.roughness = grade.roughness
        material.envMapIntensity = grade.envMapIntensity
        material.needsUpdate = true
      })
    })
  }, [scene])

  useEffect(() => {
    const canvas = gl.domElement
    const state = drag.current

    const onPointerDown = (event) => {
      if (state.active) return
      if (event.pointerType === 'mouse' && event.button !== 0) return
      state.active = true
      state.pointerId = event.pointerId
      state.lastX = event.clientX
      state.lastT = Date.now()
      state.velocity = 0
      canvas.style.cursor = 'grabbing'
      invalidate()
    }

    const onPointerMove = (event) => {
      if (!state.active || event.pointerId !== state.pointerId) return
      const now = Date.now()
      const dx = event.clientX - state.lastX
      const dt = Math.max(8, now - state.lastT)
      state.lastX = event.clientX
      state.lastT = now
      const delta = dx * DRAG_SENSITIVITY
      state.target += delta
      const instant = delta / (dt / 1000)
      state.velocity = THREE.MathUtils.clamp(
        THREE.MathUtils.lerp(state.velocity, instant, 0.35),
        -6,
        6,
      )
      invalidate()
    }

    const endDrag = (event) => {
      if (!state.active) return
      if (event && event.pointerId !== undefined && event.pointerId !== state.pointerId) return
      state.active = false
      state.pointerId = null
      canvas.style.cursor = 'grab'
      invalidate()
    }

    canvas.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', endDrag)
    window.addEventListener('pointercancel', endDrag)
    window.addEventListener('blur', endDrag)
    canvas.style.cursor = 'grab'

    return () => {
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', endDrag)
      window.removeEventListener('pointercancel', endDrag)
      window.removeEventListener('blur', endDrag)
      canvas.style.cursor = ''
    }
  }, [gl, invalidate])

  useFrame((state, delta) => {
    if (!spin.current || !group.current) return
    const d = drag.current

    if (!reducedMotion && intro.current < 1) {
      intro.current = Math.min(1, intro.current + delta / 0.9)
      const eased = 1 - Math.pow(1 - intro.current, 3)
      group.current.scale.setScalar(BASE_SCALE * (0.94 + 0.06 * eased))
      group.current.position.y = -0.05 * (1 - eased)
      invalidate()
    }

    if (!d.active) {
      if (Math.abs(d.velocity) > 0.0005) {
        d.target += d.velocity * delta
        d.velocity *= Math.exp(-delta * 2.6)
      } else {
        d.velocity = 0
      }
    }

    const next = THREE.MathUtils.damp(d.current, d.target, 9, delta)
    const moving = Math.abs(next - d.current) > 0.0001 || Math.abs(d.target - next) > 0.0001
    d.current = next
    spin.current.rotation.y = d.current

    if (moving || d.active || Math.abs(d.velocity) > 0.0005) invalidate()
  })

  return (
    <group ref={spin} position={[0.05, 0.02, 0]} rotation={[0, START_YAW, 0]}>
      <group
        ref={group}
        scale={BASE_SCALE * (reducedMotion ? 1 : 0.94)}
        position={[0, reducedMotion ? 0 : -0.05, 0]}
      >
        <primitive object={scene} />
      </group>
    </group>
  )
}

useGLTF.preload(MODEL_URL)