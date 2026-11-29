import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function BugModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {/* body */}
      <mesh scale={[1, 0.8, 1.4]} material={mat.bugBody}>
        <sphereGeometry args={[0.35, 20, 20]} />
      </mesh>
      {/* shell highlight */}
      <mesh position={[0, 0.22, 0]} rotation={[0.3, 0, 0]} material={mat.warmEmissive}>
        <sphereGeometry args={[0.3, 16, 16]} />
      </mesh>
      {/* eyes */}
      <mesh position={[0.14, 0.18, 0.34]} material={mat.green}>
        <sphereGeometry args={[0.07, 12, 12]} />
      </mesh>
      <mesh position={[-0.14, 0.18, 0.34]} material={mat.green}>
        <sphereGeometry args={[0.07, 12, 12]} />
      </mesh>
      {/* legs */}
      {Array.from({ length: 3 }).map((_, i) => {
        const z = -0.4 + i * 0.4
        return (
          <group key={i}>
            <mesh position={[0.34, -0.05, z]} rotation={[0, 0, 0.5]} material={mat.dark}>
              <boxGeometry args={[0.16, 0.04, 0.04]} />
            </mesh>
            <mesh position={[-0.34, -0.05, z]} rotation={[0, 0, -0.5]} material={mat.dark}>
              <boxGeometry args={[0.16, 0.04, 0.04]} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}
