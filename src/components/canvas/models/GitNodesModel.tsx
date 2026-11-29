import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function GitNodesModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh position={[-0.35, 0.2, 0]} material={mat.accent}>
        <sphereGeometry args={[0.14, 16, 16]} />
      </mesh>
      <mesh position={[0.25, -0.25, 0]} material={mat.green}>
        <sphereGeometry args={[0.12, 16, 16]} />
      </mesh>
      <mesh position={[0.4, 0.3, 0]} material={mat.warm}>
        <sphereGeometry args={[0.1, 16, 16]} />
      </mesh>
      <mesh position={[0, 0.45, 0]} material={mat.metal}>
        <sphereGeometry args={[0.08, 16, 16]} />
      </mesh>
      <mesh position={[0.1, -0.5, 0]} material={mat.metal}>
        <sphereGeometry args={[0.07, 16, 16]} />
      </mesh>
    </group>
  )
}
