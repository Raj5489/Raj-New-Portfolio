import { Leva, useControls } from 'leva'
import { tuning } from '../../lib/tuning'

/**
 * Live tuning panel (dev only) — lets you adjust the living-world feel
 * without rebuilding. Writes straight into the `tuning` mutable object.
 */
export function TuningPanel() {
  useControls({
    'Camera lerp': {
      value: tuning.cameraLerp,
      min: 0.5,
      max: 8,
      step: 0.1,
      onChange: (v: number) => {
        tuning.cameraLerp = v
      },
    },
    'Cursor look': {
      value: tuning.cursorLook,
      min: 0,
      max: 2,
      step: 0.05,
      onChange: (v: number) => {
        tuning.cursorLook = v
      },
    },
    Parallax: {
      value: tuning.parallax,
      min: 0,
      max: 2,
      step: 0.05,
      onChange: (v: number) => {
        tuning.parallax = v
      },
    },
    'Scroll roll': {
      value: tuning.scrollRoll,
      min: 0,
      max: 0.2,
      step: 0.005,
      onChange: (v: number) => {
        tuning.scrollRoll = v
      },
    },
    'Star count': {
      value: tuning.starCount,
      min: 200,
      max: 6000,
      step: 100,
      onChange: (v: number) => {
        tuning.starCount = v
      },
    },
    'Scroll react': {
      value: tuning.scrollReact,
      onChange: (v: boolean) => {
        tuning.scrollReact = v
      },
    },
  })

  return <Leva />
}
