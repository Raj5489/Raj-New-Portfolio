import { create } from 'zustand'

export type QualityLevel = 'low' | 'medium' | 'high'

interface UIState {
  /** Currently active section id (drives nav highlight + dots). */
  activeSection: string
  setActiveSection: (id: string) => void

  /** Render quality. Defaults to 'medium'. */
  quality: QualityLevel
  setQuality: (q: QualityLevel) => void
  cycleQuality: () => void

  /** Whether decorative motion is enabled (user toggle + reduced-motion). */
  motionOn: boolean
  setMotionOn: (on: boolean) => void

  /** Set true once the contact form delivers successfully (triggers the 3D plane). */
  contactSent: boolean
  setContactSent: (v: boolean) => void
}

const QUALITY_ORDER: QualityLevel[] = ['low', 'medium', 'high']

export const useUIStore = create<UIState>((set, get) => ({
  activeSection: 'home',
  setActiveSection: (id) => set({ activeSection: id }),

  quality: 'medium',
  setQuality: (q) => set({ quality: q }),
  cycleQuality: () => {
    const i = QUALITY_ORDER.indexOf(get().quality)
    const next = QUALITY_ORDER[(i + 1) % QUALITY_ORDER.length]
    set({ quality: next })
  },

  motionOn: true,
  setMotionOn: (on) => set({ motionOn: on }),

  contactSent: false,
  setContactSent: (v) => set({ contactSent: v }),
}))
