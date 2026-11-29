import { useEffect } from 'react'
import { initLenis, destroyLenis } from '../lib/lenis'
import { useReducedMotion } from './useReducedMotion'

/**
 * Boot smooth scrolling with Lenis, unless the user prefers reduced motion.
 * Pass `enabled={false}` to force-native scrolling (e.g. inside modals).
 */
export function useSmoothScroll(enabled = true): void {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!enabled || reduced) return
    initLenis()
    return () => destroyLenis()
  }, [enabled, reduced])
}
