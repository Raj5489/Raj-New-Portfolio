import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function GradCapModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {/* board */}
      <mesh rotation={[0.2, 0, 0]} material={mat.dark}>
        <boxGeometry args={[0.85, 0.06, 0.85]} />
      </mesh>
      {/* skullcap */}
      <mesh position={[0, -0.08, -0.05]} material={mat.dark}>
        <cylinderGeometry args={[0.28, 0.28, 0.16, 20]} />
      </mesh>
      <mesh position={[0, -0.16, -0.05]} material={mat.panel}>
        <cylinderGeometry args={[0.24, 0.26, 0.06, 20]} />
      </mesh>
      {/* tassel */}
      <mesh position={[0.4, 0.05, 0.1]} material={mat.gold}>
        <cylinderGeometry args={[0.015, 0.015, 0.4, 8]} />
      </mesh>
      <mesh position={[0.4, -0.18, 0.1]} material={mat.gold}>
        <sphereGeometry args={[0.05, 10, 10]} />
      </mesh>
    </group>
  )
}
