import * as THREE from 'three'

/**
 * Shared material palette for procedural models. Reusing material instances
 * keeps GPU state small and looks consistent across the world.
 */
export const mat = {
  metal: new THREE.MeshStandardMaterial({
    color: '#223052',
    metalness: 0.7,
    roughness: 0.35,
  }),
  dark: new THREE.MeshStandardMaterial({
    color: '#10172c',
    metalness: 0.4,
    roughness: 0.6,
  }),
  panel: new THREE.MeshStandardMaterial({
    color: '#0b1020',
    metalness: 0.6,
    roughness: 0.4,
  }),
  accent: new THREE.MeshStandardMaterial({
    color: '#25d3ee',
    metalness: 0.5,
    roughness: 0.3,
  }),
  green: new THREE.MeshStandardMaterial({
    color: '#38dc9f',
    metalness: 0.5,
    roughness: 0.3,
  }),
  warm: new THREE.MeshStandardMaterial({
    color: '#ffb020',
    metalness: 0.4,
    roughness: 0.5,
  }),
  glass: new THREE.MeshStandardMaterial({
    color: '#7dd3fc',
    transparent: true,
    opacity: 0.35,
    roughness: 0.15,
    metalness: 0.1,
  }),
  emissive: new THREE.MeshStandardMaterial({
    color: '#05070f',
    emissive: '#25d3ee',
    emissiveIntensity: 0.6,
    toneMapped: false,
  }),
  warmEmissive: new THREE.MeshStandardMaterial({
    color: '#05070f',
    emissive: '#ffb020',
    emissiveIntensity: 0.6,
    toneMapped: false,
  }),
  bugBody: new THREE.MeshStandardMaterial({
    color: '#c026d3',
    roughness: 0.3,
    metalness: 0.2,
  }),
  gold: new THREE.MeshStandardMaterial({
    color: '#eab308',
    metalness: 0.9,
    roughness: 0.2,
  }),
}
