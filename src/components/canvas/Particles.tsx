import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { input } from '../../lib/input'

interface ParticlesProps {
  count?: number
}

/**
 * A star/dust field in a large flattened volume behind the scene.
 * Drifts subtly with the cursor and rotates slowly with scroll.
 */
export function Particles({ count = 1600 }: ParticlesProps) {
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 90
      arr[i * 3 + 1] = (Math.random() - 0.5) * 46
      arr[i * 3 + 2] = (Math.random() - 0.5) * 70 - 22
    }
    return arr
  }, [count])

  useFrame(() => {
    const p = ref.current
    if (!p) return
    p.position.x = THREE.MathUtils.lerp(p.position.x, input.smooth.x * 1.4, 0.04)
    p.position.y = THREE.MathUtils.lerp(p.position.y, -input.smooth.y * 1.2, 0.04)
    p.rotation.y = input.scroll * 0.25
    p.rotation.z = input.scroll * 0.08
  })

  return (
    <points ref={ref} position={[0, 0, -26]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.09}
        color="#5a6c92"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}
