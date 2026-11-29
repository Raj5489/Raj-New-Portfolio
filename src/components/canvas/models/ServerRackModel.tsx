import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function ServerRackModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh material={mat.dark}>
        <boxGeometry args={[0.7, 1.4, 0.6]} />
      </mesh>
      {Array.from({ length: 4 }).map((_, i) => (
        <mesh
          key={i}
          position={[0, -0.45 + i * 0.3, 0.31]}
          material={mat.panel}
        >
          <boxGeometry args={[0.58, 0.2, 0.04]} />
        </mesh>
      ))}
      <mesh position={[0, 0.45, 0.33]} material={mat.emissive}>
        <boxGeometry args={[0.12, 0.06, 0.02]} />
      </mesh>
    </group>
  )
}
