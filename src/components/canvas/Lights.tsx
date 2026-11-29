/**
 * Base lighting rig. Soft, cinematic, and cheap — no shadow maps so the
 * site stays fast on phones. The accent light + fog color are blended by
 * <Environment/> as the user scrolls.
 */
export function Lights() {
  return (
    <>
      <hemisphereLight args={['#334166', '#05070f', 0.55]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 8, 6]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-4, -2, -6]} intensity={0.35} color="#25d3ee" />
    </>
  )
}
