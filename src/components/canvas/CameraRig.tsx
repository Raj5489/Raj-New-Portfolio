import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { cameraPath } from '../../data/sections.config'
import { input, stepInput } from '../../lib/input'
import { tuning } from '../../lib/tuning'

const curve = new THREE.CatmullRomCurve3(
  cameraPath.map((p) => new THREE.Vector3(...p)),
)

/**
 * Drives the camera along a spline tied to scroll progress, adds a subtle
 * cursor look-around offset, and banks slightly with scroll velocity.
 * Also owns `stepInput()` so input smoothing runs exactly once per frame.
 */
export function CameraRig() {
  const camera = useThree((s) => s.camera)
  const target = useRef(new THREE.Vector3(0, 0.7, 9))
  const look = useRef(new THREE.Vector3())
  const roll = useRef(0)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 20)
    stepInput(dt)

    curve.getPoint(input.scroll, target.current)

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      target.current.x,
      tuning.cameraLerp,
      dt,
    )
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      target.current.y,
      tuning.cameraLerp,
      dt,
    )
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      target.current.z,
      tuning.cameraLerp,
      dt,
    )

    curve.getPoint(Math.min(1, input.scroll + 0.05), look.current)
    look.current.x += input.smooth.x * tuning.cursorLook
    look.current.y += input.smooth.y * tuning.cursorLook
    camera.lookAt(look.current)

    roll.current = THREE.MathUtils.damp(
      roll.current,
      input.scrollVel * tuning.scrollRoll,
      3,
      dt,
    )
    camera.rotation.z += roll.current
  })

  return null
}
