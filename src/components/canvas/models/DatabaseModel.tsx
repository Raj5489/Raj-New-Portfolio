import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function DatabaseModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh position={[0, 0.4, 0]} material={mat.accent}>
        <cylinderGeometry args={[0.45, 0.45, 0.22, 24]} />
      </mesh>
      <mesh position={[0, 0, 0]} material={mat.dark}>
        <cylinderGeometry args={[0.45, 0.45, 0.22, 24]} />
      </mesh>
      <mesh position={[0, -0.4, 0]} material={mat.dark}>
        <cylinderGeometry args={[0.45, 0.45, 0.22, 24]} />
      </mesh>
      <mesh position={[0, 0.4, 0]} material={mat.green}>
        <torusGeometry args={[0.45, 0.05, 12, 24]} />
      </mesh>
    </group>
  )
}
