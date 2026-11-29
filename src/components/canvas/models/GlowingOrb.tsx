import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function GlowingOrb(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh material={mat.emissive}>
        <sphereGeometry args={[0.35, 24, 24]} />
      </mesh>
      <mesh scale={1.35} material={mat.glass}>
        <sphereGeometry args={[0.35, 24, 24]} />
      </mesh>
    </group>
  )
}
