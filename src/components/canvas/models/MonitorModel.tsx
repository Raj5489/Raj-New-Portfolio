import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function MonitorModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh position={[0, 0.45, 0]} material={mat.dark}>
        <boxGeometry args={[1.3, 0.8, 0.08]} />
      </mesh>
      <mesh position={[0, 0.45, 0.045]} material={mat.emissive}>
        <planeGeometry args={[1.16, 0.66]} />
      </mesh>
      <mesh position={[0, -0.05, 0]} material={mat.metal}>
        <cylinderGeometry args={[0.06, 0.08, 0.25, 12]} />
      </mesh>
      <mesh position={[0, -0.22, 0]} material={mat.dark}>
        <boxGeometry args={[0.5, 0.08, 0.35]} />
      </mesh>
    </group>
  )
}
