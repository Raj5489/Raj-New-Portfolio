import type { ThreeElements } from '@react-three/fiber'
import { mat } from './materials'

export function MailboxModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh position={[0, 0.35, 0]} material={mat.accent}>
        <boxGeometry args={[0.7, 0.5, 0.45]} />
      </mesh>
      <mesh position={[0, 0.65, 0]} material={mat.dark}>
        <cylinderGeometry args={[0.36, 0.36, 0.12, 24]} />
      </mesh>
      <mesh position={[0, 0.15, 0.23]} material={mat.dark}>
        <boxGeometry args={[0.45, 0.05, 0.02]} />
      </mesh>
      <mesh position={[0, -0.2, 0]} material={mat.dark}>
        <cylinderGeometry args={[0.08, 0.1, 0.8, 12]} />
      </mesh>
    </group>
  )
}
