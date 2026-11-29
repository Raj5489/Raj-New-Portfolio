import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function PlantModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {/* pot */}
      <mesh position={[0, 0.15, 0]} material={mat.warm}>
        <cylinderGeometry args={[0.22, 0.16, 0.3, 20]} />
      </mesh>
      {/* stem */}
      <mesh position={[0, 0.6, 0]} material={mat.green}>
        <cylinderGeometry args={[0.02, 0.03, 0.6, 8]} />
      </mesh>
      {/* leaves */}
      <mesh position={[0.12, 0.85, 0]} rotation={[0, 0, -0.5]} material={mat.green}>
        <sphereGeometry args={[0.14, 12, 12]} />
      </mesh>
      <mesh position={[-0.1, 0.95, 0]} rotation={[0, 0, 0.5]} material={mat.green}>
        <sphereGeometry args={[0.11, 12, 12]} />
      </mesh>
      <mesh position={[0.05, 1.1, 0]} material={mat.green}>
        <sphereGeometry args={[0.09, 12, 12]} />
      </mesh>
    </group>
  )
}
