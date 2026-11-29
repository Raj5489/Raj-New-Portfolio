import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function MagnifierModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh position={[0.15, 0.15, 0]} rotation={[0, 0, Math.PI / 4]} material={mat.metal}>
        <cylinderGeometry args={[0.04, 0.04, 0.9, 12]} />
      </mesh>
      <mesh position={[0.5, -0.3, 0]} rotation={[0, 0, Math.PI / 4]} material={mat.dark}>
        <cylinderGeometry args={[0.07, 0.1, 0.18, 12]} />
      </mesh>
      <mesh material={mat.glass}>
        <torusGeometry args={[0.42, 0.05, 16, 40]} />
      </mesh>
      <mesh position={[0, 0, -0.05]} material={mat.glass}>
        <circleGeometry args={[0.4, 32]} />
      </mesh>
    </group>
  )
}
