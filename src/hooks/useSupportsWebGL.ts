import { useEffect, useState } from 'react'

/**
 * Detects whether WebGL (webgl2 or webgl1) is available. Lets the site drop
 * the 3D background to a static gradient when it isn't.
 */
export function useSupportsWebGL(): boolean {
  const [ok, setOk] = useState(true)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl =
        canvas.getContext('webgl2') || canvas.getContext('webgl')
      setOk(!!gl)
    } catch {
      setOk(false)
    }
  }, [])

  return ok
}
