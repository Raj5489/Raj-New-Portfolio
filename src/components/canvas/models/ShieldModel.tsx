import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function ShieldModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh material={mat.metal}>
        <cylinderGeometry args={[0.55, 0.55, 0.75, 32]} />
      </mesh>
      <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]} material={mat.accent}>
        <cylinderGeometry args={[0.55, 0.55, 0.06, 32]} />
      </mesh>
      <mesh position={[0, 0.15, 0.58]} material={mat.warmEmissive}>
        <boxGeometry args={[0.18, 0.28, 0.03]} />
      </mesh>
    </group>
  )
}
