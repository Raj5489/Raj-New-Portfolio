import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function CoffeeMugModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh position={[0, 0.22, 0]} material={mat.warm}>
        <cylinderGeometry args={[0.28, 0.24, 0.44, 20]} />
      </mesh>
      <mesh position={[0, 0.02, 0]} material={mat.dark}>
        <cylinderGeometry args={[0.24, 0.2, 0.06, 20]} />
      </mesh>
      <mesh position={[0.32, 0.2, 0]} rotation={[0, 0, -0.4]} material={mat.metal}>
        <torusGeometry args={[0.13, 0.04, 10, 20]} />
      </mesh>
    </group>
  )
}
