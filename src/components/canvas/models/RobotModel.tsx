import type { ThreeElements } from '@react-three/fiber'

/**
 * Procedural robot placeholder. Replaced by a real rigged GLB (e.g. an
 * astronaut/robot) in Phase 3 — the LivingModel wrapper stays the same.
 */
export function RobotModel(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {/* Body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.7, 0.8, 0.5]} />
        <meshStandardMaterial color="#223052" metalness={0.6} roughness={0.35} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.28, 0]}>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshStandardMaterial color="#25d3ee" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Eyes */}
      <mesh position={[0.1, 1.32, 0.24]}>
        <boxGeometry args={[0.08, 0.06, 0.02]} />
        <meshStandardMaterial
          color="#05070f"
          emissive="#ffffff"
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[-0.1, 1.32, 0.24]}>
        <boxGeometry args={[0.08, 0.06, 0.02]} />
        <meshStandardMaterial
          color="#05070f"
          emissive="#ffffff"
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>

      {/* Antenna */}
      <mesh position={[0, 1.58, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.24, 8]} />
        <meshStandardMaterial color="#92a1c0" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.72, 0]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial
          color="#fb7185"
          emissive="#fb7185"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Arms */}
      <mesh position={[0.48, 0.7, 0]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.12, 0.6, 0.14]} />
        <meshStandardMaterial color="#1a2440" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[-0.48, 0.7, 0]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[0.12, 0.6, 0.14]} />
        <meshStandardMaterial color="#1a2440" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Legs */}
      <mesh position={[0.16, 0.05, 0]}>
        <boxGeometry args={[0.18, 0.45, 0.2]} />
        <meshStandardMaterial color="#1a2440" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[-0.16, 0.05, 0]}>
        <boxGeometry args={[0.18, 0.45, 0.2]} />
        <meshStandardMaterial color="#1a2440" metalness={0.4} roughness={0.5} />
      </mesh>
    </group>
  )
}
