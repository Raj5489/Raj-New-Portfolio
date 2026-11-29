import { MathUtils } from 'three'

/**
 * Global input store — a plain mutable object, deliberately NOT React state.
 * The canvas tree reads/writes this every frame; React state would re-render
 * 60x/s and destroy performance.
 */

export interface Point2D {
  x: number
  y: number
}

export const input = {
  /** Raw pointer in NDC (-1..1), from window pointer/touch events. */
  pointer: { x: 0, y: 0 } as Point2D,
  /** Damped copy of pointer, smoothed in stepInput(). */
  smooth: { x: 0, y: 0 } as Point2D,
  /** Whole-page scroll progress 0..1. */
  scroll: 0,
  /** Damped, signed scroll velocity (normalized per second). */
  scrollVel: 0,
  isTouch: false,
  /** Device orientation (mobile tilt), normalized-ish. */
  tilt: { x: 0, y: 0 } as Point2D,
}

let lastScroll = 0
let bound = false

function onPointerMove(e: PointerEvent) {
  input.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
  input.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
}

function onTouchMove(e: TouchEvent) {
  input.isTouch = true
  const t = e.touches[0]
  if (t) {
    input.pointer.x = (t.clientX / window.innerWidth) * 2 - 1
    input.pointer.y = -((t.clientY / window.innerHeight) * 2 - 1)
  }
}

function onScroll() {
  const max = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight,
  )
  input.scroll = Math.min(1, Math.max(0, window.scrollY / max))
}

function onOrientation(e: DeviceOrientationEvent) {
  if (e.gamma == null || e.beta == null) return
  // Normalize to roughly -1..1.
  input.tilt.x = Math.max(-1, Math.min(1, e.gamma / 45))
  input.tilt.y = Math.max(-1, Math.min(1, (e.beta - 45) / 45))
}

/**
 * Call once per frame (from CameraRig). Smoothes pointer, derives scroll
 * velocity, applies the chosen pointer source (mouse vs tilt).
 */
export function stepInput(delta: number): void {
  const source = input.isTouch && Math.abs(input.tilt.x) > 0.02 ? input.tilt : input.pointer

  const damp = (cur: number, target: number, lambda: number) =>
    MathUtils.damp(cur, target, lambda, delta)

  input.smooth.x = damp(input.smooth.x, source.x, 7)
  input.smooth.y = damp(input.smooth.y, source.y, 7)

  const rawVel = (input.scroll - lastScroll) / Math.max(delta, 1e-4)
  input.scrollVel = damp(input.scrollVel, rawVel, 8)
  lastScroll = input.scroll
}

/** Attach global listeners. Safe to call multiple times. */
export function initInput(): () => void {
  if (bound) return () => undefined
  bound = true

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('touchmove', onTouchMove, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('deviceorientation', onOrientation)

  // Sync initial scroll immediately.
  onScroll()

  return () => destroyInput()
}

export function destroyInput(): void {
  if (!bound) return
  bound = false
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('touchmove', onTouchMove)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('deviceorientation', onOrientation)
}
