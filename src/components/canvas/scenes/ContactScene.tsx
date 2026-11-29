import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import {
  contactBubbleKf,
  contactMailboxKf,
  contactOrbKf,
  contactPlaneKf,
} from '../../../data/sections.config'
import { useUIStore } from '../../../store/useUIStore'
import { LivingModel } from '../LivingModel'
import { ChatBubble } from '../models/ChatBubble'
import { GlowingOrb } from '../models/GlowingOrb'
import { MailboxModel } from '../models/MailboxModel'
import { PaperPlaneModel } from '../models/PaperPlaneModel'

/** Paper plane that flies away when the contact form delivers. */
function ContactPlane() {
  const sent = useUIStore((s) => s.contactSent)
  const inner = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    const g = inner.current
    if (!g || !sent) return
    g.position.z += delta * 5
    g.position.y += delta * 0.5
    g.rotation.x += delta * 1.6
    g.rotation.y += delta * 0.8
  })

  return (
    <LivingModel keyframes={contactPlaneKf} depth={0.25}>
      <group ref={inner}>
        <PaperPlaneModel />
      </group>
    </LivingModel>
  )
}

export function ContactScene() {
  return (
    <group>
      <LivingModel keyframes={contactMailboxKf} depth={0.3}>
        <MailboxModel />
      </LivingModel>
      <LivingModel keyframes={contactOrbKf} depth={0.2}>
        <GlowingOrb />
      </LivingModel>
      <LivingModel keyframes={contactBubbleKf} depth={0.25}>
        <ChatBubble />
      </LivingModel>
      <ContactPlane />
    </group>
  )
}
