import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { colorStops } from '../../data/sections.config'
import { input } from '../../lib/input'

const fogColors = colorStops.map((s) => new THREE.Color(s.fog))
const accentColors = colorStops.map((s) => new THREE.Color(s.accent))
const LAST = colorStops.length - 1

/**
 * Paints fog + an accent point light, blending between per-section color
 * stops as the user scrolls.
 */
export function Environment() {
  const scene = useThree((s) => s.scene)
  const accent = useRef<THREE.PointLight>(null)

  const targetFog = useRef(new THREE.Color())
  const targetAccent = useRef(new THREE.Color())
  const tmp = useRef(new THREE.Color())

  useFrame((_, delta) => {
    const t = input.scroll

    // Find the active segment.
    let i = 0
    while (i < LAST && t > colorStops[i + 1].at) i++

    const a = colorStops[i]
    const b = colorStops[Math.min(i + 1, LAST)]
    const u = (t - a.at) / Math.max(1e-4, b.at - a.at)
    const k = 1 - Math.exp(-3 * delta)

    // Fog
    tmp.current.copy(fogColors[i]).lerp(fogColors[Math.min(i + 1, LAST)], u)
    targetFog.current.lerp(tmp.current, k)
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(targetFog.current)
    }

    // Accent light
    if (accent.current) {
      tmp.current.copy(accentColors[i]).lerp(
        accentColors[Math.min(i + 1, LAST)],
        u,
      )
      targetAccent.current.lerp(tmp.current, k)
      accent.current.color.copy(targetAccent.current)
    }
  })

  return (
    <pointLight
      ref={accent}
      position={[-4, 3, 5]}
      intensity={40}
      distance={26}
      decay={2}
      color={accentColors[0]}
    />
  )
}
