import { useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import type { ModelKeyframe } from '../../data/sections.config'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { input } from '../../lib/input'
import { tuning } from '../../lib/tuning'

export type LivingModelExtras = (
  group: THREE.Group,
  elapsed: number,
  delta: number,
) => void

interface LivingModelProps {
  keyframes: ModelKeyframe[]
  /** -1 (far) .. 1 (near); amplifies parallax-ish response. */
  depth?: number
  parallax?: number
  idleSpin?: number
  scrollSpin?: number
  stretch?: number
  floatAmp?: number
  children: ReactNode
  /** Optional per-model custom behavior, run after the base transforms. */
  extras?: LivingModelExtras
}

function sampleKeyframes(
  keyframes: ModelKeyframe[],
  t: number,
): ModelKeyframe {
  if (keyframes.length === 0) {
    return { at: 0, pos: [0, 0, 0], rot: [0, 0, 0], scale: 1 }
  }
  const last = keyframes[keyframes.length - 1]
  if (keyframes.length === 1 || t <= keyframes[0].at) return keyframes[0]
  if (t >= last.at) return last

  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i]
    const b = keyframes[i + 1]
    if (t >= a.at && t <= b.at) {
      const u = (t - a.at) / Math.max(1e-4, b.at - a.at)
      const inv = 1 - u
      return {
        at: t,
        pos: [
          a.pos[0] * inv + b.pos[0] * u,
          a.pos[1] * inv + b.pos[1] * u,
          a.pos[2] * inv + b.pos[2] * u,
        ],
        rot: [
          a.rot[0] * inv + b.rot[0] * u,
          a.rot[1] * inv + b.rot[1] * u,
          a.rot[2] * inv + b.rot[2] * u,
        ],
        scale: a.scale * inv + b.scale * u,
      }
    }
  }
  return last
}

/**
 * The shared "living" wrapper. Every model on the site goes through this.
 * Behavior layers combined per-frame:
 *   1. scroll keyframes (damped, so it has weight)
 *   2. idle float / gentle spin
 *   3. scroll-velocity reaction (spin + squash/stretch)
 *   4. cursor parallax (scaled by depth)
 */
export function LivingModel({
  keyframes,
  depth = 0.5,
  parallax = tuning.parallax,
  idleSpin = 0.3,
  scrollSpin = 0.02,
  stretch = 0.18,
  floatAmp = tuning.floatAmp,
  extras,
  children,
}: LivingModelProps) {
  const group = useRef<THREE.Group>(null)
  const reduced = useReducedMotion()

  const cur = useRef({
    pos: new THREE.Vector3(),
    rot: new THREE.Euler(),
    scale: 1,
  })
  const target = useRef(new THREE.Vector3())

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return

    const s = sampleKeyframes(keyframes, input.scroll)
    const k = 1 - Math.exp(-tuning.keyframeLerp * delta)

    target.current.set(s.pos[0], s.pos[1], s.pos[2])
    cur.current.pos.lerp(target.current, k)
    cur.current.rot.x += (s.rot[0] - cur.current.rot.x) * k
    cur.current.rot.y += (s.rot[1] - cur.current.rot.y) * k
    cur.current.rot.z += (s.rot[2] - cur.current.rot.z) * k
    cur.current.scale += (s.scale - cur.current.scale) * k

    g.position.copy(cur.current.pos)
    g.rotation.copy(cur.current.rot)
    g.scale.setScalar(cur.current.scale)

    if (!reduced) {
      const tNow = state.clock.elapsedTime

      // Idle life — always keeps the world feeling alive.
      g.position.y += Math.sin(tNow * 1.2) * floatAmp
      g.rotation.y += Math.sin(tNow * 0.6) * idleSpin * 0.05

      // Scroll-velocity reaction.
      if (tuning.scrollReact) {
        const v = input.scrollVel
        g.rotation.y += v * scrollSpin
        const squash = 1 + Math.min(Math.abs(v) * stretch, 0.15)
        g.scale.x = cur.current.scale * (2 - squash)
        g.scale.y = cur.current.scale * squash
        g.scale.z = cur.current.scale * (2 - squash)
      }

      // Cursor parallax.
      const amp = parallax * (depth >= 0 ? 1 : -1)
      const strength = 0.4 + Math.abs(depth) * 0.6
      g.position.x -= input.smooth.x * amp * strength
      g.position.y += input.smooth.y * amp * strength

      if (extras) extras(g, tNow, delta)
    }
  })

  return <group ref={group}>{children}</group>
}
