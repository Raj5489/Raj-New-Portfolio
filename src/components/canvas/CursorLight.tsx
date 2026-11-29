import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { input } from '../../lib/input'

/**
 * A point light that follows the cursor through the world, so surfaces light
 * up as the mouse moves. Position is derived by unprojecting the NDC pointer
 * onto a plane a few units in front of the camera.
 */
export function CursorLight() {
  const ref = useRef<THREE.PointLight>(null)
  const target = useRef(new THREE.Vector3())

  useFrame(({ camera }) => {
    const light = ref.current
    if (!light) return

    target.current
      .set(input.smooth.x, input.smooth.y, 0.5)
      .unproject(camera)
      .sub(camera.position)
      .normalize()
      .multiplyScalar(9)
      .add(camera.position)

    light.position.lerp(target.current, 0.08)
  })

  return (
    <pointLight
      ref={ref}
      color="#7dd3fc"
      intensity={60}
      distance={22}
      decay={2}
    />
  )
}
