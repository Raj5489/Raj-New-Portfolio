import Lenis from 'lenis'

/**
 * Singleton smooth-scroll (Lenis) wrapper.
 * Kept outside React so the rAF loop and any component can access it.
 */

let lenisInstance: Lenis | null = null
let rafId = 0

export interface LenisOptions {
  lerp?: number
  smoothWheel?: boolean
  wheelMultiplier?: number
}

export function initLenis(options: LenisOptions = {}): Lenis {
  if (lenisInstance) return lenisInstance

  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 1,
    ...options,
  })
  lenisInstance = lenis

  const raf = (time: number) => {
    lenis.raf(time)
    rafId = requestAnimationFrame(raf)
  }
  rafId = requestAnimationFrame(raf)

  return lenis
}

export function destroyLenis(): void {
  if (rafId) cancelAnimationFrame(rafId)
  rafId = 0
  lenisInstance?.destroy()
  lenisInstance = null
}

export function getLenis(): Lenis | null {
  return lenisInstance
}

/** Smooth-scroll to a section by id (falls back to native scroll). */
export function scrollToId(id: string, offset = -72): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(`#${id}`, { offset, duration: 1.2 })
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
