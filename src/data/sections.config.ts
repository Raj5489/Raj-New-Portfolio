/**
 * sections.config.ts — shared navigation & (later) 3D keyframes config.
 * The list below drives the Navbar, section dots and scroll progress.
 */

export interface SectionDef {
  id: string
  label: string
  short: string
}

/** Ordered navigation sections. `id` doubles as the anchor id (e.g. #home). */
export const navbarSections: SectionDef[] = [
  { id: 'home', label: 'Home', short: 'Home' },
  { id: 'about', label: 'About', short: 'About' },
  { id: 'qa', label: 'QA Mindset', short: 'QA' },
  { id: 'skills', label: 'Skills', short: 'Skills' },
  { id: 'experience', label: 'Experience', short: 'Experience' },
  { id: 'projects', label: 'Projects', short: 'Projects' },
  { id: 'toolbox', label: 'Toolbox', short: 'Toolbox' },
  { id: 'credentials', label: 'Credentials', short: 'Credentials' },
  { id: 'contact', label: 'Contact', short: 'Contact' },
]

/** Top-level sections that appear in the nav bar. */
export const navLinks = navbarSections.filter((s) =>
  ['home', 'about', 'skills', 'experience', 'projects', 'contact'].includes(
    s.id,
  ),
)

/* ------------------------------------------------------------------ *
 * 3D world configuration (Phase 2)
 * ------------------------------------------------------------------ */

export type Vec3Kf = [number, number, number]

/** A single interpolation keyframe for a living model, at scroll progress `at`. */
export interface ModelKeyframe {
  at: number
  pos: Vec3Kf
  rot: Vec3Kf
  scale: number
}

/** Camera path control points (one per section). z = distance from origin. */
export const cameraPath: Vec3Kf[] = [
  [0, 0.7, 9], // home
  [0, 1.6, 12], // about
  [-2.2, 1.7, 14.5], // qa
  [2.1, 1.6, 15], // skills
  [0, 1.3, 16], // experience
  [-2.5, 1.6, 15.5], // projects
  [2.3, 1.7, 14], // toolbox
  [0, 1.9, 13.5], // credentials
  [0, 1.4, 11], // contact
  [0, 0.9, 14], // footer
]

/** Fog + accent light color stops, blended while scrolling. */
export interface ColorStop {
  at: number
  fog: string
  accent: string
}

export const colorStops: ColorStop[] = [
  { at: 0, fog: '#05070f', accent: '#25d3ee' }, // cyan
  { at: 0.22, fog: '#070b18', accent: '#38dc9f' }, // pass green
  { at: 0.42, fog: '#0a0a16', accent: '#a78bfa' }, // violet
  { at: 0.62, fog: '#090d1a', accent: '#fb7185' }, // warm red
  { at: 0.82, fog: '#070b18', accent: '#ffb020' }, // warning orange
  { at: 1, fog: '#05070f', accent: '#25d3ee' }, // back to cyan
]

/* Hero models — keyframes across the first portion of the page. */
export const heroRobotKeyframes: ModelKeyframe[] = [
  { at: 0, pos: [1.25, -0.4, 0.6], rot: [0, -0.5, 0], scale: 1 },
  { at: 0.06, pos: [1.3, -0.35, 0.7], rot: [0, -0.55, 0], scale: 1.06 },
  { at: 0.2, pos: [4.6, 0.3, 1.6], rot: [0, -1.3, 0], scale: 0.82 },
  { at: 0.34, pos: [7, 1.2, 3], rot: [0, -2.2, 0.2], scale: 0.6 },
]

export const heroLaptopKeyframes: ModelKeyframe[] = [
  { at: 0, pos: [-1.7, -1.1, 1.2], rot: [0, 0.45, 0], scale: 0.9 },
  { at: 0.08, pos: [-2.1, -1.0, 1.4], rot: [0, 0.5, 0], scale: 0.9 },
  { at: 0.24, pos: [-5.5, -0.2, 2.4], rot: [0, 1.4, 0.15], scale: 0.6 },
]

/* About — desk objects drift in */
export const aboutMugKf: ModelKeyframe[] = [
  { at: 0.03, pos: [-8, -1, 7], rot: [0, 0, 0], scale: 0.7 },
  { at: 0.11, pos: [-2.6, -1.5, 1.6], rot: [0, 0.3, 0], scale: 0.9 },
  { at: 0.22, pos: [-6.5, 0.4, 3.5], rot: [0, 0.4, 0], scale: 1.1 },
]

export const aboutHeadphonesKf: ModelKeyframe[] = [
  { at: 0.04, pos: [9, -1, 7], rot: [0, 0, 0], scale: 0.7 },
  { at: 0.12, pos: [2.5, -1.2, 1.8], rot: [0, -0.2, 0], scale: 0.85 },
  { at: 0.23, pos: [6.5, 0.2, 3.6], rot: [0, -0.4, 0], scale: 1.05 },
]

export const aboutPlantKf: ModelKeyframe[] = [
  { at: 0.05, pos: [-9, 0, 6], rot: [0, 0, 0], scale: 0.7 },
  { at: 0.13, pos: [1.6, -1.6, 1.4], rot: [0, -0.1, 0], scale: 0.9 },
  { at: 0.24, pos: [5.8, 0.6, 3.2], rot: [0, -0.3, 0], scale: 1.15 },
]

/* QA mindset — bug, magnifier, checklist, shield */
export const qaBugKf: ModelKeyframe[] = [
  { at: 0.18, pos: [10, 0, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.27, pos: [-2.4, -0.8, 1.4], rot: [0, 0.2, 0], scale: 1 },
  { at: 0.4, pos: [-6, 0.6, 3], rot: [0, 1.2, 0], scale: 1.2 },
]

export const qaMagnifierKf: ModelKeyframe[] = [
  { at: 0.19, pos: [-10, 0, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.28, pos: [2.2, -0.6, 1.6], rot: [0, -0.3, 0], scale: 0.95 },
  { at: 0.41, pos: [5.5, 0.5, 3.2], rot: [0, -0.5, 0], scale: 1.1 },
]

export const qaChecklistKf: ModelKeyframe[] = [
  { at: 0.2, pos: [9, 1, 5], rot: [0, 0.2, 0], scale: 0.6 },
  { at: 0.29, pos: [-3.2, -0.7, 1.2], rot: [0, 0.1, 0], scale: 0.95 },
  { at: 0.42, pos: [-7, 0.4, 2.8], rot: [0, -0.2, 0], scale: 1.1 },
]

export const qaShieldKf: ModelKeyframe[] = [
  { at: 0.21, pos: [-9, 1, 5], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.3, pos: [3.2, -0.8, 1.3], rot: [0, -0.2, 0], scale: 0.95 },
  { at: 0.43, pos: [7, 0.3, 2.9], rot: [0, -0.4, 0], scale: 1.1 },
]

/* Skills — gear, phone, server rack, git nodes */
export const skillsGearKf: ModelKeyframe[] = [
  { at: 0.36, pos: [-9, 1, 6], rot: [0, 0, 0], scale: 0.7 },
  { at: 0.45, pos: [-2.8, -0.4, 1.3], rot: [0, 0.2, 0], scale: 1 },
  { at: 0.58, pos: [-6.5, 0.5, 3], rot: [0, 0.6, 0], scale: 1.15 },
]

export const skillsPhoneKf: ModelKeyframe[] = [
  { at: 0.37, pos: [10, 1, 6], rot: [0, 0, 0], scale: 0.7 },
  { at: 0.46, pos: [3, -0.2, 1.2], rot: [0, -0.2, 0], scale: 0.95 },
  { at: 0.59, pos: [7, 0.5, 2.8], rot: [0, -0.5, 0], scale: 1.1 },
]

export const skillsServerKf: ModelKeyframe[] = [
  { at: 0.38, pos: [-10, -1, 6], rot: [0, 0, 0], scale: 0.7 },
  { at: 0.47, pos: [-1.8, -1.4, 1.2], rot: [0, 0.1, 0], scale: 0.9 },
  { at: 0.6, pos: [-6.8, 0.2, 2.6], rot: [0, 0.3, 0], scale: 1.05 },
]

export const skillsGitKf: ModelKeyframe[] = [
  { at: 0.39, pos: [9, -1, 6], rot: [0, 0, 0], scale: 0.7 },
  { at: 0.48, pos: [1.4, -1.3, 1.5], rot: [0, -0.1, 0], scale: 0.85 },
  { at: 0.61, pos: [6.2, 0.4, 3], rot: [0, -0.4, 0], scale: 1 },
]

/* Experience — rocket flies the timeline, milestone pillars light up */
export const expRocketKf: ModelKeyframe[] = [
  { at: 0.56, pos: [-8, -1, 6], rot: [0, 0.2, 0], scale: 0.7 },
  { at: 0.65, pos: [0.4, -1.6, 1.4], rot: [0, 0, 0], scale: 0.95 },
  { at: 0.76, pos: [0.4, -3.6, 2.4], rot: [0, 0, 0.3], scale: 1.1 },
]

export const expPillarKf: ModelKeyframe[] = [
  { at: 0.57, pos: [9, 0, 6], rot: [0, 0, 0], scale: 0.7 },
  { at: 0.66, pos: [3.4, -1.5, 1.2], rot: [0, -0.2, 0], scale: 0.95 },
  { at: 0.77, pos: [7.4, 0.2, 2.5], rot: [0, -0.5, 0], scale: 1.1 },
]

/* Projects — monitor, phone, tablet frames */
export const projMonitorKf: ModelKeyframe[] = [
  { at: 0.68, pos: [-9, 0, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.77, pos: [-2.2, -0.6, 1.4], rot: [0, 0.1, 0], scale: 0.9 },
  { at: 0.87, pos: [-6, 0.4, 3], rot: [0, 0.4, 0], scale: 1.05 },
]

export const projPhoneKf: ModelKeyframe[] = [
  { at: 0.69, pos: [10, 0, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.78, pos: [2.6, -0.6, 1.3], rot: [0, -0.1, 0], scale: 0.85 },
  { at: 0.88, pos: [6.6, 0.3, 2.8], rot: [0, -0.4, 0], scale: 1 },
]

export const projTabletKf: ModelKeyframe[] = [
  { at: 0.7, pos: [-10, 1, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.79, pos: [0.3, -1.5, 1.5], rot: [0, 0, 0], scale: 0.85 },
  { at: 0.89, pos: [4.8, 0.7, 3.4], rot: [0, -0.3, 0], scale: 1.05 },
]

/* Toolbox — paper plane + database cylinder */
export const toolPaperKf: ModelKeyframe[] = [
  { at: 0.82, pos: [9, 1, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.9, pos: [2.8, -0.4, 1.4], rot: [0, -0.3, 0], scale: 0.95 },
  { at: 0.97, pos: [6.5, 0.4, 3.2], rot: [0, -0.8, 0], scale: 1.1 },
]

export const toolDbKf: ModelKeyframe[] = [
  { at: 0.83, pos: [-9, -1, 6], rot: [0, 0, 0], scale: 0.7 },
  { at: 0.91, pos: [-2.6, -1.2, 1.3], rot: [0, 0.1, 0], scale: 0.9 },
  { at: 0.98, pos: [-6.8, 0.2, 2.8], rot: [0, 0.3, 0], scale: 1.05 },
]

/* Credentials — trophy, grad cap, globe, camera */
export const credTrophyKf: ModelKeyframe[] = [
  { at: 0.86, pos: [-10, 0, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.935, pos: [-2.4, -0.6, 1.4], rot: [0, 0.2, 0], scale: 0.9 },
  { at: 0.985, pos: [-6.2, 0.5, 3], rot: [0, 0.5, 0], scale: 1.05 },
]

export const credGradKf: ModelKeyframe[] = [
  { at: 0.87, pos: [10, 0, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.945, pos: [2.4, -0.6, 1.3], rot: [0, -0.2, 0], scale: 0.9 },
  { at: 0.99, pos: [6.2, 0.4, 2.9], rot: [0, -0.5, 0], scale: 1.05 },
]

export const credGlobeKf: ModelKeyframe[] = [
  { at: 0.88, pos: [-11, 1, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.955, pos: [-1.2, -1.4, 1.2], rot: [0, 0.1, 0], scale: 0.9 },
  { at: 1, pos: [-5.4, 0.7, 3.2], rot: [0, 0.4, 0], scale: 1.05 },
]

export const credCameraKf: ModelKeyframe[] = [
  { at: 0.89, pos: [11, -1, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.965, pos: [1.4, -1.5, 1.4], rot: [0, -0.1, 0], scale: 0.85 },
  { at: 1, pos: [5.6, 0.6, 3.1], rot: [0, -0.3, 0], scale: 1 },
]

/* Contact — mailbox, glowing orb, chat bubble */
export const contactMailboxKf: ModelKeyframe[] = [
  { at: 0.92, pos: [-10, 0, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.975, pos: [-3, -0.8, 1.4], rot: [0, 0.2, 0], scale: 0.95 },
  { at: 1, pos: [-6.6, 0.3, 2.8], rot: [0, 0.5, 0], scale: 1.1 },
]

export const contactOrbKf: ModelKeyframe[] = [
  { at: 0.93, pos: [10, 0, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.98, pos: [2.6, -0.4, 1.5], rot: [0, -0.2, 0], scale: 0.9 },
  { at: 1, pos: [6.4, 0.5, 3.1], rot: [0, -0.6, 0], scale: 1.1 },
]

export const contactBubbleKf: ModelKeyframe[] = [
  { at: 0.94, pos: [-11, 1, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.985, pos: [0.6, -1.6, 1.3], rot: [0, 0, 0], scale: 0.85 },
  { at: 1, pos: [4.6, 0.8, 3.3], rot: [0, -0.3, 0], scale: 1.05 },
]

/* Footer — planet */
export const footerPlanetKf: ModelKeyframe[] = [
  { at: 0.96, pos: [-12, 0, 8], rot: [0, 0, 0], scale: 0.8 },
  { at: 1, pos: [-5.5, 0.2, 4], rot: [0, 1.2, 0], scale: 1.3 },
]

export const aboutCameraKf: ModelKeyframe[] = [
  { at: 0.02, pos: [11, -1, 7], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.12, pos: [3.6, -1.3, 1.5], rot: [0, -0.2, 0], scale: 0.9 },
  { at: 0.23, pos: [7.6, 0.3, 3.4], rot: [0, -0.4, 0], scale: 1.05 },
]

/* Contact — paper plane orbits the form, then flies away on successful submit */
export const contactPlaneKf: ModelKeyframe[] = [
  { at: 0.92, pos: [-9, 0, 6], rot: [0, 0, 0], scale: 0.6 },
  { at: 0.97, pos: [-2.4, -0.5, 1.4], rot: [0, 0.2, 0], scale: 0.8 },
  { at: 1, pos: [3.4, 0.6, 3.4], rot: [0, -0.5, 0], scale: 1 },
]
