import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function PhoneModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh material={mat.dark}>
        <boxGeometry args={[0.36, 0.72, 0.07]} />
      </mesh>
      <mesh position={[0, 0, 0.04]} material={mat.emissive}>
        <planeGeometry args={[0.3, 0.64]} />
      </mesh>
    </group>
  )
}
