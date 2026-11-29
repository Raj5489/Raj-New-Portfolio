import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function GlobeModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {/* axis */}
      <mesh position={[0, 0.5, 0]} material={mat.metal}>
        <cylinderGeometry args={[0.015, 0.015, 1.1, 8]} />
      </mesh>
      {/* globe */}
      <mesh position={[0, 0.5, 0]} material={mat.glass}>
        <sphereGeometry args={[0.4, 24, 24]} />
      </mesh>
      {/* continents hint */}
      <mesh position={[0.12, 0.6, 0.2]} material={mat.green}>
        <sphereGeometry args={[0.12, 16, 16]} />
      </mesh>
      <mesh position={[-0.18, 0.42, -0.12]} material={mat.green}>
        <sphereGeometry args={[0.09, 16, 16]} />
      </mesh>
      {/* stand */}
      <mesh position={[0, -0.12, 0]} material={mat.dark}>
        <cylinderGeometry args={[0.18, 0.26, 0.1, 20]} />
      </mesh>
    </group>
  )
}
