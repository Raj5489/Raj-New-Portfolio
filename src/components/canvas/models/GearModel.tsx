import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function GearModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh material={mat.metal}>
        <cylinderGeometry args={[0.6, 0.6, 0.14, 12]} />
      </mesh>
      <mesh material={mat.dark}>
        <cylinderGeometry args={[0.24, 0.24, 0.18, 16]} />
      </mesh>
      {/* teeth */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0]}
            rotation={[0, 0, a]}
            material={mat.metal}
          >
            <boxGeometry args={[0.18, 0.14, 0.12]} />
          </mesh>
        )
      })}
    </group>
  )
}
