import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function SmartphoneModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh material={mat.dark}>
        <boxGeometry args={[0.34, 0.68, 0.07]} />
      </mesh>
      <mesh position={[0, 0, 0.04]} material={mat.emissive}>
        <planeGeometry args={[0.28, 0.6]} />
      </mesh>
      <mesh position={[0, -0.3, 0.05]} material={mat.accent}>
        <planeGeometry args={[0.06, 0.02]} />
      </mesh>
    </group>
  )
}
