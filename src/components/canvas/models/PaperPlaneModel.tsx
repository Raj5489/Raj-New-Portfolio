import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function PaperPlaneModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh rotation={[0, 0, 0.5]} material={mat.panel}>
        <coneGeometry args={[0.14, 0.8, 4]} />
      </mesh>
      <mesh position={[0.12, 0, 0]} rotation={[0, 0, 0.8]} material={mat.metal}>
        <boxGeometry args={[0.6, 0.04, 0.3]} />
      </mesh>
      <mesh position={[-0.12, 0, 0]} rotation={[0, 0, 0.2]} material={mat.metal}>
        <boxGeometry args={[0.6, 0.04, 0.3]} />
      </mesh>
    </group>
  )
}
