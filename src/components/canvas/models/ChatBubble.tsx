import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function ChatBubble(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh material={mat.panel}>
        <sphereGeometry args={[0.5, 24, 24]} />
      </mesh>
      <mesh position={[0.28, -0.35, 0]} rotation={[0, 0, 0.4]} material={mat.panel}>
        <coneGeometry args={[0.2, 0.3, 4]} />
      </mesh>
      {/* dots */}
      <mesh position={[-0.1, 0.08, 0.42]} material={mat.accent}>
        <sphereGeometry args={[0.06, 12, 12]} />
      </mesh>
      <mesh position={[0.08, 0.08, 0.42]} material={mat.accent}>
        <sphereGeometry args={[0.06, 12, 12]} />
      </mesh>
      <mesh position={[0.26, 0.08, 0.42]} material={mat.accent}>
        <sphereGeometry args={[0.06, 12, 12]} />
      </mesh>
    </group>
  )
}
