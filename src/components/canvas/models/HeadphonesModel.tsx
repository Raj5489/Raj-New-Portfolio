import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function HeadphonesModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh position={[0, 0.35, 0]} rotation={[0, 0, 0]} material={mat.metal}>
        <torusGeometry args={[0.42, 0.05, 12, 32]} />
      </mesh>
      <mesh position={[0.42, -0.05, 0]} material={mat.dark}>
        <cylinderGeometry args={[0.18, 0.18, 0.28, 20]} />
      </mesh>
      <mesh position={[-0.42, -0.05, 0]} material={mat.dark}>
        <cylinderGeometry args={[0.18, 0.18, 0.28, 20]} />
      </mesh>
      <mesh position={[0.42, -0.05, 0]} material={mat.green}>
        <torusGeometry args={[0.18, 0.05, 10, 20]} />
      </mesh>
      <mesh position={[-0.42, -0.05, 0]} material={mat.green}>
        <torusGeometry args={[0.18, 0.05, 10, 20]} />
      </mesh>
    </group>
  )
}
