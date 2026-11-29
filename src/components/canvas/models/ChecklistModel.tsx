import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function ChecklistModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh rotation={[0.1, 0, 0]} material={mat.panel}>
        <boxGeometry args={[0.8, 1.05, 0.05]} />
      </mesh>
      {/* lines + ticks */}
      {Array.from({ length: 3 }).map((_, i) => (
        <group key={i} position={[0, 0.3 - i * 0.3, 0.035]}>
          <mesh material={mat.dark}>
            <boxGeometry args={[0.55, 0.06, 0.01]} />
          </mesh>
          <mesh position={[0.32, 0, 0.005]} material={mat.green}>
            <boxGeometry args={[0.08, 0.08, 0.01]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, -0.55, 0]} material={mat.dark}>
        <boxGeometry args={[0.8, 0.05, 0.06]} />
      </mesh>
    </group>
  )
}
