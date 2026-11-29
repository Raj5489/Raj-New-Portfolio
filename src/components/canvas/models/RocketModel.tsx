import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function RocketModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {/* hull */}
      <mesh position={[0, 0.3, 0]} material={mat.metal}>
        <cylinderGeometry args={[0.3, 0.42, 1.6, 24]} />
      </mesh>
      {/* nose */}
      <mesh position={[0, 1.25, 0]} material={mat.warm}>
        <coneGeometry args={[0.3, 0.6, 24]} />
      </mesh>
      {/* porthole */}
      <mesh position={[0, 0.45, 0.3]} material={mat.glass}>
        <circleGeometry args={[0.12, 24]} />
      </mesh>
      {/* fins */}
      <mesh position={[0.4, -0.35, 0]} rotation={[0, 0, -0.4]} material={mat.dark}>
        <boxGeometry args={[0.12, 0.7, 0.06]} />
      </mesh>
      <mesh position={[-0.4, -0.35, 0]} rotation={[0, 0, 0.4]} material={mat.dark}>
        <boxGeometry args={[0.12, 0.7, 0.06]} />
      </mesh>
      {/* flame */}
      <mesh position={[0, -1.15, 0]} material={mat.warmEmissive}>
        <coneGeometry args={[0.2, 0.6, 16]} />
      </mesh>
    </group>
  )
}
