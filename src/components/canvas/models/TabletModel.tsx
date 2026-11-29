import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function TabletModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh material={mat.dark}>
        <boxGeometry args={[0.85, 1.15, 0.06]} />
      </mesh>
      <mesh position={[0, 0, 0.035]} material={mat.emissive}>
        <planeGeometry args={[0.75, 1.05]} />
      </mesh>
    </group>
  )
}
