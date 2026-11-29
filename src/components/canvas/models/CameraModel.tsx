import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function CameraModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {/* body */}
      <mesh position={[0, 0.2, 0]} material={mat.dark}>
        <boxGeometry args={[0.7, 0.4, 0.42]} />
      </mesh>
      {/* lens */}
      <mesh position={[0, 0.22, 0.28]} material={mat.metal}>
        <cylinderGeometry args={[0.14, 0.14, 0.16, 20]} />
      </mesh>
      <mesh position={[0, 0.22, 0.4]} material={mat.glass}>
        <cylinderGeometry args={[0.12, 0.12, 0.06, 20]} />
      </mesh>
      {/* viewfinder bump */}
      <mesh position={[0, 0.42, -0.1]} material={mat.panel}>
        <boxGeometry args={[0.26, 0.1, 0.2]} />
      </mesh>
      {/* indicator */}
      <mesh position={[0.24, 0.34, 0.21]} material={mat.emissive}>
        <boxGeometry args={[0.06, 0.04, 0.02]} />
      </mesh>
    </group>
  )
}
