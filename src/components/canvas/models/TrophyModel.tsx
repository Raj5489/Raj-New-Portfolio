import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function TrophyModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {/* handles */}
      <mesh position={[0.32, 0.55, 0]} rotation={[0, 0, 0.3]} material={mat.gold}>
        <torusGeometry args={[0.16, 0.04, 10, 20]} />
      </mesh>
      <mesh position={[-0.32, 0.55, 0]} rotation={[0, 0, -0.3]} material={mat.gold}>
        <torusGeometry args={[0.16, 0.04, 10, 20]} />
      </mesh>
      {/* cup */}
      <mesh position={[0, 0.6, 0]} rotation={[0, 0, 0]} material={mat.gold}>
        <cylinderGeometry args={[0.28, 0.18, 0.4, 20]} />
      </mesh>
      {/* stem */}
      <mesh position={[0, 0.28, 0]} material={mat.gold}>
        <cylinderGeometry args={[0.05, 0.06, 0.28, 12]} />
      </mesh>
      {/* base */}
      <mesh position={[0, 0.08, 0]} material={mat.gold}>
        <cylinderGeometry args={[0.24, 0.3, 0.08, 20]} />
      </mesh>
    </group>
  )
}
