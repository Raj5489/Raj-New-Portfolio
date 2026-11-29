import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function PlanetModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh material={mat.metal}>
        <sphereGeometry args={[1, 32, 32]} />
      </mesh>
      {/* ring */}
      <mesh rotation={[1.2, 0.2, 0]} material={mat.glass}>
        <torusGeometry args={[1.5, 0.08, 20, 64]} />
      </mesh>
      <mesh position={[0.2, 0.4, 0.3]} material={mat.accent}>
        <sphereGeometry args={[0.12, 16, 16]} />
      </mesh>
    </group>
  )
}
