import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function MilestonePillars(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {Array.from({ length: 3 }).map((_, i) => {
        const x = -0.7 + i * 0.7
        return (
          <group key={i} position={[x, 0, 0]}>
            <mesh position={[0, 0.55, 0]} material={mat.dark}>
              <cylinderGeometry args={[0.18, 0.22, 1.1, 16]} />
            </mesh>
            <mesh position={[0, 1.1, 0]} material={mat.accent}>
              <sphereGeometry args={[0.14, 16, 16]} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}
