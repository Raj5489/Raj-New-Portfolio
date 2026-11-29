import type { ThreeElements } from '@react-three/fiber'

/**
 * Procedural laptop placeholder (base + glowing screen). Phase 3 swaps in a
 * textured GLB and adds scrolling test-case rows on the screen.
 */
export function LaptopModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {/* Base / keyboard tray */}
      <mesh position={[0, 0.05, 0]} rotation={[-0.35, 0, 0]}>
        <boxGeometry args={[1.6, 0.06, 1.05]} />
        <meshStandardMaterial color="#0b1020" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Screen body (open) */}
      <mesh position={[0, 0.62, -0.42]} rotation={[0.25, 0, 0]}>
        <boxGeometry args={[1.55, 0.95, 0.05]} />
        <meshStandardMaterial color="#10172c" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Glowing screen surface */}
      <mesh position={[0.02, 0.62, -0.395]} rotation={[0.25, 0, 0]}>
        <planeGeometry args={[1.35, 0.75]} />
        <meshStandardMaterial
          color="#05070f"
          emissive="#25d3ee"
          emissiveIntensity={0.35}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}
