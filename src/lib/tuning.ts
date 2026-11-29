/**
 * Central tuning knobs for the living world. Mutable plain object so the
 * dev-only Leva panel can tweak them live without React re-renders in the
 * frame loop.
 */
export const tuning = {
  cameraLerp: 2.4,
  cursorLook: 0.4,
  scrollRoll: 0.04,
  keyframeLerp: 3.2,
  parallax: 0.55,
  scrollReact: true,
  floatAmp: 0.06,
  starCount: 1600,
}
